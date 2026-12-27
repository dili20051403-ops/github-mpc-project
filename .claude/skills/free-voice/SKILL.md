---
name: free-voice
description: Free offline replacement for ElevenLabs - natural voiceover in Russian and 30 other languages with 10 voices, plus voice cloning from a short sample. No credits or API keys. Use for any voiceover, narration, character voice, text to speech or voice cloning unless the user asks for ElevenLabs.
---

# Free voice

Run from the project root. `uv` installs what is needed on first run.

**Voiceover (default, fast):** 5 female voices F1-F5, 5 male voices M1-M5.

```bash
uv run .claude/skills/free-voice/scripts/speak.py "Привет! Это бесплатный голос." --voice F1 -o voice.wav
```

Give each character its own voice. `--speed 0.7-2.0`, `--lang ru|en|uk|...`, `--steps 16` for a cleaner final take.

**Voice cloning (slow on CPU: about 35 s to load and about 10 s per second of speech):**

```bash
uv run .claude/skills/free-voice/scripts/clone.py "Текст" --sample my-voice.wav -o voice.wav
```

- Clone only the user's own voice or one whose owner agreed. Ask if that is not clear. Never clone a public figure.
- One or two sentences per run; join them with ffmpeg. It sometimes slurs a word: transcribe the result and regenerate if it differs. The output carries an inaudible AI watermark.

**Always:** measure the length with `ffprobe` before timing captions. You cannot hear the result: tell the user, and send samples of 2-3 voices when the choice matters. Spell out numbers and abbreviations in words; if a word is stressed wrongly, rephrase it.

**Licenses:** Supertonic code MIT, model OpenRAIL-M: free, but anything published must clearly say the voice is AI-generated (remind the user to put it in the description), and impersonation without consent is forbidden. Chatterbox MIT. Both projects are archived by their authors, so versions are pinned.
