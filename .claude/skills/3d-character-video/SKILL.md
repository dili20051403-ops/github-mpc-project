---
name: 3d-character-video
description: Make a 3D animated video with characters, Russian voices and music for free, with no credits (Three.js + HyperFrames, Piper voices, optional Blender). Use for any request for a 3D cartoon, 3D animation or a video with 3D characters.
---

# Free 3D character video

Start from the working example in `3d-robots/` (copy it to a new folder). Use only local, free tools: never Kling, Runway, ElevenLabs, Meshy or HeyGen generation unless the user asks to spend credits.

- `src/main.js`: the scene. `ROB` lists each character's clips (`act`), position (`x`), turn (`rot`) and face (`face`). `draw(t)` must depend only on `t`; no `Math.random()` or `Date.now()`.
- `index.html`: length, captions and audio, each with `data-start` and `data-duration`. Keep them in step with `ROB`.
- Rebuild after editing `src/`: `cd src && npm install && npx esbuild main.js --bundle --minify --format=iife --loader:.glb=binary --outfile=../assets/scene.js`
- Review stills, then render: `hyperframes snapshot --at 1,3,5`, `hyperframes check`, `hyperframes render --output out.mp4`

**Robot clips:** Dance, Death, Idle, Jump, No, Punch, Running, Sitting, Standing, ThumbsUp, Walking, WalkJump, Wave, Yes. **Faces:** Angry, Surprised, Sad. It has no mouth, so there is no lip-sync.

**Other characters:** any rigged `.glb` with animation clips. Check its license; CC0 packs are at quaternius.com and kenney.nl.

**Voices:** use the `free-voice` skill (10 natural voices, one per character). Simpler fallback: `echo "Текст" | piper -m ~/piper-voices/ru_RU-dmitri-medium.onnx -f raw.wav` (CC0 voice). Change character with ffmpeg: `asetrate=22050*1.3,aresample=48000,atempo=0.85` (high) or `22050*0.88` with `atempo=1.1` (low). If Piper is missing: `pip install piper-tts` and download the voice from huggingface.co/rhasspy/piper-voices.

**Blender** (`pip install bpy`, needs Python 3.13): for making or editing models and for single high-quality shots. Cycles on 4 CPU cores takes about 4-6 s per simple 720p frame, so do not use it for whole videos here; EEVEE is slower still without a GPU.
