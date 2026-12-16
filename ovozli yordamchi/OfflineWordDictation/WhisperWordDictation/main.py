import json
import queue
import threading
from pathlib import Path
from tkinter import Button, Frame, Label, StringVar, Tk, messagebox
from tkinter.scrolledtext import ScrolledText

import numpy as np
import sounddevice as sd
import win32com.client
from faster_whisper import WhisperModel


ROOT = Path(__file__).resolve().parent
CONFIG_PATH = ROOT / "config.json"


def read_config() -> dict:
    config = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    required = {
        "model_size",
        "model_dir",
        "language",
        "device",
        "compute_type",
        "sample_rate",
        "chunk_seconds",
        "beam_size",
    }
    missing = required.difference(config)
    if missing:
        raise ValueError(f"Missing settings in config.json: {', '.join(sorted(missing))}")
    if config["sample_rate"] <= 0 or config["chunk_seconds"] <= 0:
        raise ValueError("sample_rate and chunk_seconds must be positive.")
    return config


class DictationApp:
    def __init__(self, root: Tk) -> None:
        self.root = root
        self.root.title("Offline Uzbek Word Dictation")
        self.root.geometry("560x430")
        self.root.minsize(460, 340)

        self.status = StringVar(value="Tayyor")
        self.status_label = Label(root, textvariable=self.status, anchor="w")
        self.status_label.pack(fill="x", padx=14, pady=(14, 8))

        self.transcript = ScrolledText(root, wrap="word", height=14, state="disabled")
        self.transcript.pack(fill="both", expand=True, padx=14, pady=6)

        controls = Frame(root)
        controls.pack(fill="x", padx=14, pady=(6, 14))
        self.start_button = Button(controls, text="Boshlash", command=self.start)
        self.start_button.pack(side="left")
        self.stop_button = Button(
            controls, text="To‘xtatish", command=self.stop, state="disabled"
        )
        self.stop_button.pack(side="left", padx=(8, 0))

        self.config = read_config()
        self.model_dir = (ROOT / self.config["model_dir"]).resolve()
        self.audio_queue: queue.Queue[bytes] = queue.Queue(maxsize=40)
        self.ui_queue: queue.Queue[tuple[str, str]] = queue.Queue()
        self.stop_event = threading.Event()
        self.worker: threading.Thread | None = None
        self.word_selection = None
        self.root.protocol("WM_DELETE_WINDOW", self.close)
        self.root.after(100, self.process_ui_queue)

    def start(self) -> None:
        if self.worker and self.worker.is_alive():
            return
        if not self.model_dir.is_dir():
            messagebox.showerror(
                "Model topilmadi",
                "Avval internet bor paytda modelni yuklab oling:\n"
                "python download_model.py",
            )
            return

        try:
            word = win32com.client.GetActiveObject("Word.Application")
            if word.Documents.Count == 0:
                raise RuntimeError("Word ochiq, lekin unda hujjat yo‘q.")
            self.word_selection = word.Selection
        except Exception as exc:
            messagebox.showerror(
                "Word bilan ulanish xatosi",
                f"Microsoft Word va hujjatni ochib, qayta urinib ko‘ring.\n\n{exc}",
            )
            return

        self.stop_event.clear()
        self.audio_queue = queue.Queue(maxsize=40)
        self.start_button.config(state="disabled")
        self.stop_button.config(state="normal")
        self.status.set("Lokal model yuklanmoqda...")
        self.worker = threading.Thread(target=self.recognize, daemon=True)
        self.worker.start()

    def stop(self) -> None:
        if self.worker and self.worker.is_alive():
            self.stop_event.set()
            self.status.set("To‘xtatilmoqda...")
            self.stop_button.config(state="disabled")

    def recognize(self) -> None:
        try:
            model = WhisperModel(
                str(self.model_dir),
                device=self.config["device"],
                compute_type=self.config["compute_type"],
                local_files_only=True,
            )
            self.ui_queue.put(("status", "Tinglayapti..."))
            chunk_size = int(self.config["sample_rate"] * self.config["chunk_seconds"])
            audio_parts: list[bytes] = []
            buffered_samples = 0

            def audio_callback(indata, frames, callback_time, status) -> None:
                if status:
                    self.ui_queue.put(("status", f"Mikrofon holati: {status}"))
                try:
                    self.audio_queue.put_nowait(bytes(indata))
                except queue.Full:
                    self.ui_queue.put(
                        ("error", "Audio navbati to‘lib ketdi. Dictantni to‘xtatib qayta boshlang.")
                    )
                    self.stop_event.set()

            with sd.RawInputStream(
                samplerate=self.config["sample_rate"],
                blocksize=8000,
                dtype="int16",
                channels=1,
                callback=audio_callback,
            ):
                while not self.stop_event.is_set() or not self.audio_queue.empty():
                    try:
                        chunk = self.audio_queue.get(timeout=0.2)
                    except queue.Empty:
                        continue

                    audio_parts.append(chunk)
                    buffered_samples += len(chunk) // 2
                    if buffered_samples >= chunk_size:
                        self.transcribe_audio(model, b"".join(audio_parts))
                        audio_parts.clear()
                        buffered_samples = 0

            if audio_parts:
                self.transcribe_audio(model, b"".join(audio_parts))
        except Exception as exc:
            self.ui_queue.put(("error", str(exc)))
        finally:
            self.ui_queue.put(("finished", "Tayyor"))

    def transcribe_audio(self, model: WhisperModel, pcm_data: bytes) -> None:
        audio = np.frombuffer(pcm_data, dtype=np.int16).astype(np.float32) / 32768.0
        segments, _ = model.transcribe(
            audio,
            language=self.config["language"],
            beam_size=self.config["beam_size"],
            vad_filter=True,
            condition_on_previous_text=False,
        )
        text = " ".join(segment.text.strip() for segment in segments).strip()
        if text:
            self.ui_queue.put(("transcript", text))

    def process_ui_queue(self) -> None:
        try:
            while True:
                kind, value = self.ui_queue.get_nowait()
                if kind == "status":
                    self.status.set(value)
                elif kind == "transcript":
                    self.append_transcript(value)
                    if self.word_selection is not None:
                        try:
                            self.word_selection.TypeText(value + " ")
                        except Exception as exc:
                            self.stop_event.set()
                            self.word_selection = None
                            self.status.set("Wordga yozishda xatolik")
                            messagebox.showerror(
                                "Wordga yozishda xatolik",
                                f"Microsoft Word hujjatiga matn kiritilmadi.\n\n{exc}",
                            )
                elif kind == "error":
                    self.status.set("Xatolik")
                    messagebox.showerror("Diktant xatosi", value)
                elif kind == "finished":
                    self.status.set(value)
                    self.start_button.config(state="normal")
                    self.stop_button.config(state="disabled")
        except queue.Empty:
            pass
        self.root.after(100, self.process_ui_queue)

    def append_transcript(self, text: str) -> None:
        self.transcript.config(state="normal")
        self.transcript.insert("end", text + "\n")
        self.transcript.see("end")
        self.transcript.config(state="disabled")

    def close(self) -> None:
        self.stop_event.set()
        if self.worker and self.worker.is_alive():
            self.worker.join(timeout=2)
        self.root.destroy()


def main() -> None:
    root = Tk()
    try:
        DictationApp(root)
    except Exception as exc:
        messagebox.showerror("Ishga tushirish xatosi", str(exc))
        root.destroy()
        raise
    root.mainloop()


if __name__ == "__main__":
    main()
