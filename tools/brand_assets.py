"""Brand raster assets from the logo: favicons, apple-touch-icon, social share image (og:image)."""
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

SRC, IMG = sys.argv[1], sys.argv[2]
UP = 6
INK = (242, 240, 235)
BG = (11, 11, 12)

im = Image.open(SRC).convert("L")
im = im.crop(im.point(lambda v: 255 if v > 40 else 0).getbbox())
W, H = im.size
big = np.asarray(im.resize((W * UP, H * UP), Image.BICUBIC).filter(ImageFilter.GaussianBlur(UP * 0.35)), dtype=np.float32)
alpha = np.clip((big - 100) / 36, 0, 1)  # smooth anti-aliased edge around the same threshold as the SVG


def layer(a):
    """white logo layer with given alpha array -> RGBA image"""
    rgba = np.zeros(a.shape + (4,), np.uint8)
    rgba[..., :3] = INK
    rgba[..., 3] = (a * 255).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


full = layer(alpha)
mark = layer(alpha[: 71 * UP]).crop(layer(alpha[: 71 * UP]).getbbox())


def icon(size, pad, radius):
    c = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(c).rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=BG + (255,))
    w = size - 2 * pad
    m = mark.resize((w, round(mark.height * w / mark.width)), Image.LANCZOS)
    c.alpha_composite(m, (pad, (size - m.height) // 2))
    return c


icon(32, 2, 7).save(f"{IMG}/favicon-32.png", optimize=True)
icon(180, 22, 0).convert("RGB").save(f"{IMG}/apple-touch-icon.png", optimize=True)
icon(512, 60, 96).save(f"{IMG}/icon-512.png", optimize=True)

# social share image 1200x630: darkened "after" photo + centred logo lockup
bg = Image.open(f"{IMG}/hero-after.jpg").convert("RGB")
r = max(1200 / bg.width, 630 / bg.height)
bg = bg.resize((round(bg.width * r), round(bg.height * r)), Image.LANCZOS)
bg = bg.crop(((bg.width - 1200) // 2, (bg.height - 630) // 2, (bg.width - 1200) // 2 + 1200, (bg.height - 630) // 2 + 630))
y, x = np.mgrid[0:630, 0:1200]
vig = np.clip(1 - (((x - 600) / 700) ** 2 + ((y - 315) / 420) ** 2) * 0.55, 0, 1)
arr = np.asarray(bg, np.float32) * (0.32 * vig)[..., None]
og = Image.fromarray(arr.astype(np.uint8)).convert("RGBA")
w = 700
lg = full.resize((w, round(full.height * w / full.width)), Image.LANCZOS)
og.alpha_composite(lg, ((1200 - w) // 2, (630 - lg.height) // 2))
og.convert("RGB").save(f"{IMG}/og-image.jpg", quality=88, optimize=True)
print("ok", mark.size, full.size)
