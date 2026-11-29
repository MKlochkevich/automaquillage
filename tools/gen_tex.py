"""Seamless (tileable) grayscale material textures, 512x512, light = colour shows through when multiplied."""
import sys
import numpy as np
from PIL import Image

OUT = sys.argv[1]
N = 512
rng = np.random.default_rng(5)
ky = np.fft.fftfreq(N)[:, None]
kx = np.fft.fftfreq(N)[None, :]


def pblur(a, sy, sx=None):
    """Periodic gaussian blur via FFT — keeps the tile seamless."""
    sx = sy if sx is None else sx
    g = np.exp(-2 * np.pi ** 2 * ((sy * ky) ** 2 + (sx * kx) ** 2))
    return np.real(np.fft.ifft2(np.fft.fft2(a) * g))


def norm(a):
    return (a - a.mean()) / (a.std() + 1e-9)


def white():
    return rng.random((N, N))


def save(name, a, lo, hi):
    a = norm(a)
    a = np.clip((a + 3) / 6, 0, 1)
    Image.fromarray(((lo + (hi - lo) * a) * 255).astype(np.uint8)).save(f"{OUT}/tex-{name}.jpg", quality=86, optimize=True)


# Alcantara: dense microfibre + slight directional nap + soft clouds
alc = 1.0 * norm(pblur(white(), 0.6)) + 0.6 * norm(pblur(white(), 0.6, 4)) + 0.7 * norm(pblur(white(), 18))
save("alcantara", alc, 0.74, 1.0)

# Nappa leather: pebbled grain cells + faint creases + clouds
cells = np.tanh(1.5 * norm(pblur(white(), 1.3) - pblur(white(), 3.2)))
crease = norm(pblur(white(), 0.5, 9)) * 0.25
leather = cells + crease + 0.5 * norm(pblur(white(), 24))
save("leather", leather, 0.8, 1.0)

# Faux leather: finer, more regular grain
faux = np.tanh(1.2 * norm(pblur(white(), 0.8) - pblur(white(), 1.8))) + 0.3 * norm(pblur(white(), 30))
save("faux", faux, 0.86, 1.0)
print("ok")
