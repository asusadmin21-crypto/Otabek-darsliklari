import json
from pathlib import Path

from faster_whisper import WhisperModel
from huggingface_hub import snapshot_download


ROOT = Path(__file__).resolve().parent
CONFIG_PATH = ROOT / "config.json"


def main() -> None:
    config = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    model_dir = ROOT / config["model_dir"]
    model_dir.mkdir(parents=True, exist_ok=True)

    model_repo = f"Systran/faster-whisper-{config['model_size']}"
    print(f"Downloading Whisper '{config['model_size']}' into {model_dir}")
    print("This step needs internet. Later transcription runs locally from this folder.")
    snapshot_download(repo_id=model_repo, local_dir=str(model_dir))
    WhisperModel(
        str(model_dir),
        device=config["device"],
        compute_type=config["compute_type"],
        local_files_only=True,
    )
    print("Model is ready for offline use.")


if __name__ == "__main__":
    main()
