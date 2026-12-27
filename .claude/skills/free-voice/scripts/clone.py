# /// script
# requires-python = ">=3.11,<3.12"
# dependencies = ["chatterbox-tts==0.1.7", "setuptools<81", "soundfile", "torch", "torchaudio"]
#
# [[tool.uv.index]]
# name = "pytorch-cpu"
# url = "https://download.pytorch.org/whl/cpu"
# explicit = true
#
# [tool.uv.sources]
# torch = { index = "pytorch-cpu" }
# torchaudio = { index = "pytorch-cpu" }
# ///
"""Free offline voice cloning (Chatterbox Multilingual), on CPU. Only for a voice you have permission to use."""
import argparse
import soundfile as sf
import torch

p = argparse.ArgumentParser(description=__doc__)
p.add_argument("text", help="one or two sentences per run")
p.add_argument("--sample", required=True, help="clean 6-15 s recording of the voice")
p.add_argument("-o", "--out", required=True, help="output .wav")
p.add_argument("--lang", default="ru")
p.add_argument("--emotion", type=float, default=0.5, help="0.3 calm, 0.5 normal, 0.8 expressive")
a = p.parse_args()

load = torch.load  # the published weights are saved for CUDA
torch.load = lambda *x, **k: load(*x, **{**k, "map_location": "cpu"})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS  # noqa: E402

m = ChatterboxMultilingualTTS.from_pretrained(torch.device("cpu"))
wav = m.generate(a.text, language_id=a.lang, audio_prompt_path=a.sample, exaggeration=a.emotion)
sf.write(a.out, wav.squeeze(0).numpy(), m.sr)
print(a.out)
