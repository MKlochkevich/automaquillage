"""Trace the raster logo (white on black) into clean SVGs: full lockup, car mark, wordmark, tagline."""
import sys
import numpy as np
import potrace
from PIL import Image, ImageFilter

SRC, OUT = sys.argv[1], sys.argv[2]
UP = 6  # upscale before thresholding -> smoother curves

im = Image.open(SRC).convert("L")
bbox = im.point(lambda v: 255 if v > 40 else 0).getbbox()
im = im.crop(bbox)
W, H = im.size
big = im.resize((W * UP, H * UP), Image.BICUBIC).filter(ImageFilter.GaussianBlur(UP * 0.35))
bits = np.asarray(big) > 118

# horizontal bands (in source px): car mark / wordmark / tagline, found from empty rows
rows = (np.asarray(im) > 60).any(axis=1)
gaps, inside = [], False
for y, r in enumerate(rows):
    if r and not inside:
        start, inside = y, True
    elif not r and inside:
        gaps.append((start, y))
        inside = False
if inside:
    gaps.append((start, len(rows)))
print("bands", gaps)


def trace(mask):
    bmp = potrace.Bitmap(~mask)  # potracer traces the False pixels
    return bmp.trace(turdsize=6 * UP, alphamax=1.0, opticurve=True, opttolerance=0.25)


def path_d(plist, s=1 / UP, dy=0.0):
    out = []
    for curve in plist:
        st = curve.start_point
        d = [f"M{st.x * s:.2f},{st.y * s - dy:.2f}"]
        for seg in curve.segments:
            if seg.is_corner:
                d.append(f"L{seg.c.x * s:.2f},{seg.c.y * s - dy:.2f}L{seg.end_point.x * s:.2f},{seg.end_point.y * s - dy:.2f}")
            else:
                d.append(f"C{seg.c1.x * s:.2f},{seg.c1.y * s - dy:.2f} {seg.c2.x * s:.2f},{seg.c2.y * s - dy:.2f} {seg.end_point.x * s:.2f},{seg.end_point.y * s - dy:.2f}")
        d.append("Z")
        out.append("".join(d))
    return "".join(out)


def svg(name, y0, y1, pad=2):
    """y0..y1 in source px; crop width to content too."""
    m = np.zeros_like(bits)
    m[int(y0 * UP):int(y1 * UP)] = bits[int(y0 * UP):int(y1 * UP)]
    cols = m.any(axis=0)
    x0, x1 = np.argmax(cols) / UP, (len(cols) - np.argmax(cols[::-1])) / UP
    d = path_d(trace(m))
    vb = f"{x0 - pad:.2f} {y0 - pad:.2f} {x1 - x0 + 2 * pad:.2f} {y1 - y0 + 2 * pad:.2f}"
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" fill="currentColor"><path fill-rule="evenodd" d="{d}"/></svg>'
    open(f"{OUT}/{name}.svg", "w").write(s)
    print(name, vb, len(s) // 1024, "KB")


# car = first band; wordmark = bands until the tagline; tagline = last band(s) (incl. ornaments)
car = gaps[0]
tag = gaps[-1]
svg("logo-full", 0, H)
svg("logo-mark", car[0], car[1] + 0.5)
svg("logo-word", gaps[1][0], gaps[-2][1] + 0.5)
svg("logo-tagline", tag[0], tag[1] + 0.5)
