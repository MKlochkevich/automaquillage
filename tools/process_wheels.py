"""Cut out every steering wheel from images/volane/*.png, sort by brand and build the recolour passes
for the wheel configurator.

Usage:  python3 tools/process_wheels.py images/volane images/wheels
Needs:  opencv-python, numpy, Pillow

For each wheel (all normalised to the same geometry: 600x600, centre 300,300, outer rim radius 282):
  <id>.webp        cut-out wheel, transparent background
  <id>-thumb.webp  160 px thumbnail for the picker
  <id>-rim.webp    alpha mask of the rim (where the chosen colours go)
  <id>-shade.webp   multiply pass: rim shadows (white = untouched), alpha = rim
  <id>-hi.webp      screen pass: rim highlights (black = none), alpha = rim
and wheels.json with brand, source image, inner rim radius and the original look (for the presets).
"""
import json
import os
import sys

import cv2
import numpy as np
from PIL import Image

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
SIZE, C, R_OUT = 600, 300, 282

# brand from the file name (Russian names from the source files) / Audi images are the unnamed ones
def brand_of(name):
    n = name.lower()
    if "bmw" in n:
        return "bmw"
    if "amg" in n or "mercedes" in n:
        return "amg"
    return "audi"


def wheel_boxes(img):
    """3 wheels per image: background is a light studio grey -> threshold the difference, keep 3 biggest blobs."""
    bg = np.median(np.concatenate([img[:20].reshape(-1, 3), img[-20:].reshape(-1, 3)]), axis=0)
    diff = np.abs(img.astype(np.int16) - bg.astype(np.int16)).max(axis=2).astype(np.uint8)
    m = (diff > 22).astype(np.uint8) * 255
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m)
    comps = sorted(range(1, n), key=lambda k: stats[k, cv2.CC_STAT_AREA], reverse=True)[:3]
    boxes = [stats[k, :4] for k in comps]
    return sorted(boxes, key=lambda b: b[0]), bg


def cutout(img, box, bg):
    x, y, w, h = box
    pad = int(max(w, h) * 0.08)
    x0, y0 = max(0, x - pad), max(0, y - pad)
    x1, y1 = min(img.shape[1], x + w + pad), min(img.shape[0], y + h + pad)
    crop = img[y0:y1, x0:x1].copy()
    # outer rim circle: the blob is as wide as the wheel (the ground shadow only adds height below),
    # so width -> radius, top edge -> centre; then refine with a Hough circle search around that guess
    diff = np.abs(crop.astype(np.int16) - bg.astype(np.int16)).max(axis=2)
    r = w / 2
    cx, cy = x - x0 + w / 2, y - y0 + w / 2
    gray = cv2.GaussianBlur(cv2.cvtColor(crop, cv2.COLOR_RGB2GRAY), (0, 0), 2)
    hc = cv2.HoughCircles(gray, cv2.HOUGH_GRADIENT, dp=1, minDist=w, param1=60, param2=30,
                          minRadius=int(r * 0.94), maxRadius=int(r * 1.04))
    if hc is not None:
        hx, hy, hr = hc[0][0]
        if np.hypot(hx - cx, hy - cy) < 0.05 * r:
            cx, cy, r = float(hx), float(hy), float(hr)
    # GrabCut with a geometric prior: rim annulus + hub = surely wheel, outside the circle = surely background
    yy, xx = np.mgrid[0:crop.shape[0], 0:crop.shape[1]]
    rr = np.hypot(xx - cx, yy - cy)
    gc = np.full(crop.shape[:2], cv2.GC_PR_BGD, np.uint8)
    gc[diff > 30] = cv2.GC_PR_FGD
    gc[(rr > 0.86 * r) & (rr < 0.97 * r)] = cv2.GC_FGD
    gc[rr < 0.18 * r] = cv2.GC_FGD
    gc[rr > 1.01 * r] = cv2.GC_BGD
    bgm, fgm = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(crop, gc, None, bgm, fgm, 4, cv2.GC_INIT_WITH_MASK)
    fg = np.isin(gc, (cv2.GC_FGD, cv2.GC_PR_FGD)).astype(np.uint8)
    # silver spokes can look like the light background to GrabCut: add clearly-different pixels back
    fg |= ((diff > 26) & (rr < 0.99 * r)).astype(np.uint8)
    fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    # keep every sizeable part inside the wheel circle (hub, spokes, rim), drop specks of shadow
    n, lab, stats, cents = cv2.connectedComponentsWithStats(fg)
    keep = np.zeros(n, bool)
    for k in range(1, n):
        cxk, cyk = cents[k]
        keep[k] = stats[k, cv2.CC_STAT_AREA] > 150 and np.hypot(cxk - cx, cyk - cy) < 0.98 * r
    fg = keep[lab].astype(np.float32)
    # the outline of a steering wheel is a circle: clip reflections / ground shadow outside it
    fg *= np.clip((r + 0.5 - rr) / 1.5, 0, 1)
    alpha = cv2.GaussianBlur(fg, (0, 0), 0.8)
    # normalise: centre -> (C, C), outer radius -> R_OUT
    s = R_OUT / r
    M = np.float32([[s, 0, C - s * cx], [0, s, C - s * cy]])
    rgb = cv2.warpAffine(crop, M, (SIZE, SIZE), flags=cv2.INTER_LANCZOS4, borderValue=tuple(int(v) for v in bg))
    a = cv2.warpAffine(alpha, M, (SIZE, SIZE), flags=cv2.INTER_LINEAR)
    return rgb, np.clip(a, 0, 1)


def inner_radius(alpha):
    """Scan inward from the rim at the top (no spokes there): first transparent pixel = inner rim edge."""
    vals = []
    for deg in range(78, 103, 2):
        t = np.radians(deg)
        for r in np.arange(R_OUT - 4, R_OUT * 0.55, -0.5):
            x, y = C + r * np.cos(t), C - r * np.sin(t)
            if alpha[int(round(y)), int(round(x))] < 0.5:
                vals.append(r)
                break
    r = float(np.median(vals)) if vals else R_OUT * 0.8
    # plausible rim thickness only (a marker or a stitch gap at the top can fool the scan)
    return r if 0.72 * R_OUT < r < 0.86 * R_OUT else R_OUT * 0.8


def passes(rgb, alpha, r_in):
    yy, xx = np.mgrid[0:SIZE, 0:SIZE]
    rr = np.hypot(xx - C, yy - C)
    lab = cv2.cvtColor(rgb, cv2.COLOR_RGB2LAB).astype(np.float32)
    core = (rr > r_in + 8) & (rr < R_OUT - 8) & (alpha > 0.9)
    # the rim curls inwards: pixels just inside r_in that have the rim's own colour are rim too
    ang = (np.degrees(np.arctan2(xx - C, -(yy - C))) + 360) % 360
    ref = [np.median(lab[core & z], axis=0) for z in ((ang < 45) | (ang > 315) | ((ang > 135) & (ang < 225)), ((ang > 45) & (ang < 135)) | ((ang > 225) & (ang < 315)))
           if (core & z).sum() > 50]
    band = (rr >= r_in - 18) & (rr < r_in)
    near = np.zeros(rr.shape, bool)
    for rc in ref:
        near |= np.linalg.norm(lab - rc, axis=2) < 14
    inner = band & near
    inner = cv2.morphologyEx(inner.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)).astype(bool)
    rim = (((rr >= r_in - 0.5) & (rr <= R_OUT + 3)) | inner).astype(np.float32) * alpha
    rim = cv2.GaussianBlur(rim, (0, 0), 0.6)
    L = cv2.GaussianBlur(lab[..., 0], (0, 0), 1.6)  # blur away the original grain/perforation, keep the light
    sel = rim > 0.6
    med = np.median(L[sel])
    spread = np.percentile(np.abs(L[sel] - med), 90) + 1e-3
    d = np.clip((L - med) / spread, -1.6, 1.6)
    shade = np.clip(1 - 0.42 * np.maximum(0, -d), 0, 1)  # multiply: darker where the photo is darker
    hi = np.clip(0.55 * np.maximum(0, d) ** 1.3, 0, 1)    # screen: highlights
    # a little volume even on flat-lit rims: darker towards both rim edges
    edge = np.clip(np.abs((rr - (r_in + R_OUT) / 2) / ((R_OUT - r_in) / 2)), 0, 1)
    shade *= 1 - 0.28 * edge ** 3
    return rim, shade, hi


def save_gray_alpha(path, gray, alpha):
    a = np.dstack([gray, gray, gray, alpha])
    Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8), "RGBA").save(path, "WEBP", quality=80, alpha_quality=95, method=6)


def dominant(rgb, mask):
    """median colour of a masked area -> hex (used to describe the original look of each preset)"""
    px = rgb[mask]
    return "#%02x%02x%02x" % tuple(int(v) for v in np.median(px, axis=0)) if len(px) else "#000000"


files = sorted(f for f in os.listdir(SRC) if f.lower().endswith(".png"))
wheels, hashes, counters = [], [], {}
for f in files:
    img = cv2.cvtColor(cv2.imread(os.path.join(SRC, f), cv2.IMREAD_COLOR), cv2.COLOR_BGR2RGB)
    boxes, bg = wheel_boxes(img)
    brand = brand_of(f)
    for b in boxes:
        rgb, a = cutout(img, b, bg)
        # skip near-duplicates (some source images repeat the same wheels)
        small = cv2.resize(cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY), (24, 24), interpolation=cv2.INTER_AREA).astype(np.float32)
        small = (small - small.mean()) / (small.std() + 1e-6)
        col = cv2.resize(rgb, (8, 8), interpolation=cv2.INTER_AREA).astype(np.float32)
        # only an almost pixel-identical wheel of the same brand counts as a duplicate
        dist = [(np.mean(np.abs(small - h)), np.mean(np.abs(col - c)), w) for h, c, w in hashes if w.startswith(brand)]
        if dist:
            best = min(dist, key=lambda d: d[0] + d[1] / 40)
            print("   nearest %s: shape %.3f colour %.1f" % (best[2], best[0], best[1]))
        if any(ds < 0.06 and dc < 4 for ds, dc, _ in dist):
            print("duplicate skipped:", f)
            continue
        counters[brand] = counters.get(brand, 0) + 1
        wid = f"{brand}-{counters[brand]}"
        hashes.append((small, col, wid))
        r_in = inner_radius(a)
        rim, shade, hi = passes(rgb, a, r_in)
        rgba = np.dstack([rgb.astype(np.float32) / 255, a])
        Image.fromarray((rgba * 255).astype(np.uint8), "RGBA").save(f"{OUT}/{wid}.webp", "WEBP", quality=86, method=6)
        Image.fromarray((rgba * 255).astype(np.uint8), "RGBA").resize((160, 160), Image.LANCZOS).save(f"{OUT}/{wid}-thumb.webp", "WEBP", quality=80, method=6)
        Image.fromarray((np.dstack([np.ones_like(rim)] * 3 + [rim]) * 255).astype(np.uint8), "RGBA").save(f"{OUT}/{wid}-rim.webp", "WEBP", quality=92, alpha_quality=95, method=6)
        save_gray_alpha(f"{OUT}/{wid}-shade.webp", shade, rim)
        save_gray_alpha(f"{OUT}/{wid}-hi.webp", hi, rim)
        # original look of the rim: top vs sides colour (helps match presets in the UI)
        yy, xx = np.mgrid[0:SIZE, 0:SIZE]
        ang = (np.degrees(np.arctan2(xx - C, -(yy - C))) + 360) % 360  # 0 = top, clockwise
        sel = rim > 0.8
        tb = sel & ((ang < 40) | (ang > 320) | ((ang > 140) & (ang < 220)))
        sides = sel & (((ang > 50) & (ang < 130)) | ((ang > 230) & (ang < 310)))
        wheels.append({"id": wid, "brand": brand, "src": f, "rIn": round(r_in / SIZE, 4),
                       "top": dominant(rgb, tb), "sides": dominant(rgb, sides)})
        print(wid, f, "r_in=%.0f" % r_in)

json.dump(wheels, open(f"{OUT}/wheels.json", "w"), indent=1, ensure_ascii=False)
print(len(wheels), "wheels")
