# Offline Word Dictation (Uzbek)

Windows desktop app that transcribes speech locally with Whisper and types the
recognized Uzbek text into the active Microsoft Word document.

## Requirements

- Windows 10/11
- Microsoft Word desktop, open with a document
- Python 3.10 or newer
- Internet for initial dependency/model setup; transcription itself is local

## Setup

Open PowerShell in this folder:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python download_model.py
```

The default `small` multilingual model takes several hundred MB and may need a
few GB of RAM while running. The model is stored under `models/` and is not
included in source control. The first setup needs internet; after the model is
present, the app loads it locally (`local_files_only=True`).

## Run

1. Open a Word document and put the cursor where dictated text should go.
2. In this folder, run `python main.py`.
3. Click **Boshlash**, speak Uzbek, then click **To‘xtatish**.
4. Recognized chunks are shown in the app and inserted into Word.

The app attaches only to an already-running Word instance; it does not create,
save, or close Word documents.

In VS Code, open this folder as the workspace and run either **Download local
Whisper model** (once, while online) or **Run offline Word dictation** from the
Tasks menu. The virtual environment must be created and the requirements
installed first.

## Settings

Edit `config.json` to select another multilingual model size or adjust the
language, compute type, chunk duration, and beam size. `language` defaults to
`uz`. Larger models may improve recognition but require more disk space, memory,
and processing time. Accuracy depends on the model, microphone, and speech.

All recognition happens on the local computer after setup. This project does
not send audio to a cloud transcription service.
