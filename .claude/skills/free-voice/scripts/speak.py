# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["supertonic==1.3.1", "soundfile"]
# ///
"""Free offline speech (Supertonic 3). Voices F1-F5, M1-M5; 31 languages."""
import argparse
import supertonic

p = argparse.ArgumentParser(description=__doc__)
p.add_argument("text")
p.add_argument("-o", "--out", required=True, help="output .wav")
p.add_argument("--voice", default="F1", choices=[f"{g}{i}" for g in "FM" for i in range(1, 6)])
p.add_argument("--lang", default="ru")
p.add_argument("--speed", type=float, default=1.0, help="0.7-2.0")
p.add_argument("--steps", type=int, default=10, help="more is cleaner and slower")
a = p.parse_args()
tts = supertonic.TTS()
wav = tts.synthesize(a.text, voice_style=tts.get_voice_style(a.voice), lang=a.lang,
                     total_steps=a.steps, speed=a.speed)[0]
tts.save_audio(wav, a.out)
print(a.out)
