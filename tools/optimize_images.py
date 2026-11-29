"""Responsive WebP variants for the site photos: images/<name>-<width>.webp
Usage: python3 tools/optimize_images.py images
Re-run after replacing any photo. The original .jpg stays as fallback.
"""
import sys
from PIL import Image

IMG = sys.argv[1]
# photo -> widths to generate (largest first); chosen from how big each photo is displayed
PHOTOS = {
    "hero-before": (1280, 720), "hero-after": (1280, 720),
    "close-1": (1280, 720), "pillar": (1200, 720), "car": (1200, 720),
    "headliner-car": (1000, 640),
    "ba-headliner": (960, 540), "ba-seats": (960, 540), "ba-seat": (960, 540), "ba-moto": (960, 540),
    "workshop": (900, 480), "parts": (900, 480), "atelier-poster": (960, 640),
}

total_jpg = total_webp = 0
for name, widths in PHOTOS.items():
    src = Image.open(f"{IMG}/{name}.jpg").convert("RGB")
    total_jpg += __import__("os").path.getsize(f"{IMG}/{name}.jpg")
    for w in widths:
        im = src if src.width <= w else src.resize((w, round(src.height * w / src.width)), Image.LANCZOS)
        out = f"{IMG}/{name}-{w}.webp"
        im.save(out, "WEBP", quality=72, method=6)
        size = __import__("os").path.getsize(out)
        if w == widths[0]:
            total_webp += size
        print(f"{name}-{w}.webp {im.width}x{im.height} {size // 1024} KB")
print(f"largest variants: {total_jpg // 1024} KB jpg -> {total_webp // 1024} KB webp")
