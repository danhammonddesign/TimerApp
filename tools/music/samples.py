"""Finds, reads and tunes the recordings of real instruments that render.py plays."""

import functools
import subprocess
from pathlib import Path

import numpy as np

RATE = 44100
HOME = Path(__file__).resolve().parents[3] / "sgossner"
VCSL = HOME / "vcsl"
VSCO = HOME / "vsco-2-ce"


@functools.cache
def read(path):
    """A recording as stereo floats, from just before it starts to sound."""
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "2", "-ar", str(RATE), "-"],
        capture_output=True,
        check=True,
    ).stdout
    wave = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    size = np.abs(wave).max(axis=1)
    start = max(0, int(np.argmax(size > size.max() * 0.02)) - 220)
    wave = wave[start:].copy()
    wave[:200] *= np.linspace(0, 1, 200)[:, None]
    return wave


def cents_off(wave, midi):
    """How far a recording is from the note it should be, by looking for the note and its overtones."""
    part = wave[2000 : 2000 + RATE].mean(axis=1)
    part = part * np.hanning(len(part))
    size = 1 << 19
    spectrum = np.abs(np.fft.rfft(part, size))
    hz = 440 * 2 ** ((midi - 69) / 12)
    best = (0, 0)
    for cents in range(-70, 71, 2):
        f = hz * 2 ** (cents / 1200)
        score = sum(spectrum[int(round(f * h * size / RATE))] for h in (1, 2, 3) if f * h < 12000)
        best = max(best, (score, cents))
    return best[1]
