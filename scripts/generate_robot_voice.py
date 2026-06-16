"""
Generate a short robotic "blip" sound for the AI chat typing effect.
Pure standard-library Python (no pip installs). Outputs a small WAV file.

Run:  python scripts/generate_robot_voice.py
Output: public/robot-blip.wav
"""

import math
import os
import struct
import wave

SAMPLE_RATE = 44100          # CD quality
DURATION = 0.09              # seconds — short blip
BASE_FREQ = 380.0            # Hz — soft mid tone (not harsh)
VOLUME = 0.32                # 0..1 master volume

OUT_PATH = os.path.join("public", "robot-blip.wav")


def triangle(phase: float) -> float:
    """Triangle wave for a rounder, softer tone than square."""
    # phase in [0,1) -> value in [-1,1]
    return 2.0 * abs(2.0 * (phase - math.floor(phase + 0.5))) - 1.0


def envelope(t: float, dur: float) -> float:
    """Smooth attack + exponential decay so each blip doesn't click."""
    attack = 0.012
    if t < attack:
        return t / attack
    # exponential decay over the remaining time
    return math.exp(-(t - attack) * (5.0 / dur))


def main() -> None:
    n_samples = int(SAMPLE_RATE * DURATION)
    frames = bytearray()

    for i in range(n_samples):
        t = i / SAMPLE_RATE
        phase = BASE_FREQ * t
        # blend triangle + a quiet higher harmonic for a subtle "robot" timbre
        sample = triangle(phase) * 0.8 + triangle(phase * 2.0) * 0.2
        sample *= envelope(t, DURATION) * VOLUME
        # clamp and convert to 16-bit signed PCM
        sample = max(-1.0, min(1.0, sample))
        frames += struct.pack("<h", int(sample * 32767))

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with wave.open(OUT_PATH, "w") as wf:
        wf.setnchannels(1)       # mono
        wf.setsampwidth(2)       # 16-bit
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(bytes(frames))

    print(f"Wrote {OUT_PATH} ({len(frames)} bytes, {DURATION*1000:.0f} ms)")


if __name__ == "__main__":
    main()
