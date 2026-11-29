"""Ray-marched (SDF) render of a brand-less sport steering wheel, split into recolourable passes.

Outputs (in OUT, final size SIZE x SIZE, rendered at 2x and downsampled for antialiasing):
  wheel-base.png            static parts (spokes, airbag hub, buttons, metal trims), RGBA
  wheel-rim.png             alpha mask of the rim (where the chosen material shows)
  wheel-stitch.png          alpha mask of the cross-stitch seam on the inner side of the rim
  wheel-mark.png            alpha mask of the 12 o'clock marker
  wheel-shade-<mat>.jpg     grayscale light × grain (multiply over colour), white outside the rim
  wheel-spec-<mat>.jpg      highlights (screen), black outside the rim
"""
import sys
import time
import numpy as np
from PIL import Image

OUT, TEXDIR = sys.argv[1], sys.argv[2]
SIZE = 760
RES = SIZE * 2
f32 = np.float32

# ---------------- geometry (wheel space: wheel in XY plane, front face toward -z) ----------------
R0, YB = 1.0, 0.84                       # rim centre-line radius, flat-bottom height
XS = float(np.sqrt(R0 ** 2 - YB ** 2))  # half length of the flat bottom
THUMB = 0.62                             # thumb-rest angle (rad above horizontal)


def tube_radius(th):
    bump = np.exp(-((th - THUMB) ** 2) / 0.03) + np.exp(-((th - (np.pi - THUMB)) ** 2) / 0.03)
    return 0.084 + 0.013 * bump


def rim_centerline(x, y):
    """Distance in XY to the flat-bottomed rim centre-line + which part is closest."""
    q2 = np.sqrt(x * x + y * y) + 1e-9
    projy = y / q2 * R0
    d_circ = np.abs(q2 - R0)
    d_end = np.minimum(np.hypot(x - XS, y + YB), np.hypot(x + XS, y + YB))
    d_arc = np.where(projy > -YB, d_circ, d_end)
    cx = np.clip(x, -XS, XS)
    d_seg = np.hypot(x - cx, y + YB)
    return np.minimum(d_arc, d_seg), d_seg < d_arc


def sd_rim(p):
    x, y, z = p[:, 0], p[:, 1], p[:, 2]
    d2, _ = rim_centerline(x, y)
    th = np.arctan2(y, x)
    return (np.sqrt(d2 * d2 + (z * 1.1) ** 2) - tube_radius(th)) * 0.9


def sd_rbox(p, c, b, r):
    q = np.abs(p - np.array(c, f32)) - np.array(b, f32) + r
    return np.linalg.norm(np.maximum(q, 0), axis=1) + np.minimum(q.max(axis=1), 0) - r


def sd_torus_z(p, c, R, r):
    q = p - np.array(c, f32)
    return np.hypot(np.hypot(q[:, 0], q[:, 1]) - R, q[:, 2]) - r


def smin(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * k * 0.25


# material ids: 1 rim, 2 dark satin plastic, 3 metal, 4 matte buttons, 5 piano-black panels
def scene(p):
    # one organic plastic body: airbag hub + wide side spokes + bottom spoke, smoothly blended
    hub = sd_rbox(p, (0.0, -0.04, -0.01), (0.37, 0.32, 0.1), 0.095)
    sl = sd_rbox(p, (-0.62, -0.075, 0.03), (0.32, 0.15, 0.04), 0.035)
    sr = sd_rbox(p, (0.62, -0.075, 0.03), (0.32, 0.15, 0.04), 0.035)
    sb = sd_rbox(p, (0.0, -0.6, 0.035), (0.11, 0.24, 0.035), 0.03)
    body = smin(smin(smin(hub, sl, 0.12), sr, 0.12), sb, 0.1)
    parts = [
        (sd_rim(p), 1),
        (body, 2),
        (sd_torus_z(p, (0.0, -0.04, -0.11), 0.062, 0.009), 3),              # emblem ring (no logo)
        (sd_rbox(p, (-0.64, 0.072, -0.012), (0.25, 0.007, 0.009), 0.006), 3),  # chrome trims on the spokes
        (sd_rbox(p, (0.64, 0.072, -0.012), (0.25, 0.007, 0.009), 0.006), 3),
        (sd_rbox(p, (0.0, -0.64, -0.004), (0.05, 0.13, 0.008), 0.007), 3),     # bottom spoke accent
        (sd_rbox(p, (-0.63, -0.09, -0.012), (0.19, 0.095, 0.008), 0.007), 5),  # gloss-black button panels
        (sd_rbox(p, (0.63, -0.09, -0.012), (0.19, 0.095, 0.008), 0.007), 5),
    ]
    for sx in (-1, 1):
        for bx in (0.535, 0.725):
            for by in (-0.045, -0.135):
                parts.append((sd_rbox(p, (sx * bx, by, -0.022), (0.07, 0.032, 0.008), 0.007), 4))
    ds = np.stack([d for d, _ in parts])
    ids = np.array([m for _, m in parts])
    k = ds.argmin(axis=0)
    return ds[k, np.arange(p.shape[0])], ids[k]


def sdf(p):
    return scene(p)[0]


# ---------------- camera ----------------
def rot(yaw, pitch):
    cy, sy, cp, sp = np.cos(yaw), np.sin(yaw), np.cos(pitch), np.sin(pitch)
    ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]], f32)
    rx = np.array([[1, 0, 0], [0, cp, -sp], [0, sp, cp]], f32)
    return rx @ ry


Rw = rot(np.radians(24), np.radians(-14))   # wheel -> world
Rt = Rw.T                                    # world -> wheel
D, TAN = 3.7, 0.335
j, i = np.mgrid[0:RES, 0:RES].astype(f32)
px = (i + 0.5) / RES * 2 - 1
py = 1 - (j + 0.5) / RES * 2
rd_world = np.stack([px * TAN, py * TAN - 0.01, np.ones_like(px)], -1).reshape(-1, 3)
rd_world /= np.linalg.norm(rd_world, axis=1, keepdims=True)
ro_world = np.array([0, 0, -D], f32)
ro = (Rt @ ro_world).astype(f32)
rd = (rd_world @ Rt.T).astype(f32)

# ---------------- ray march ----------------
t0 = time.time()
N = rd.shape[0]
t = np.full(N, 2.2, f32)
hit = np.zeros(N, bool)
alive = np.arange(N)
# skip rays that miss the bounding sphere
b = (ro[None, :] * rd).sum(1)
c = (ro * ro).sum() - 1.25 ** 2
alive = alive[(b * b - c) > 0]
for it in range(140):
    if alive.size == 0:
        break
    p = ro + rd[alive] * t[alive, None]
    d = sdf(p)
    done = d < 2e-4
    hit[alive[done]] = True
    t[alive] += d
    alive = alive[~done & (t[alive] < 6)]
print(f"march {time.time() - t0:.1f}s, hits {hit.sum()}")

idx = np.nonzero(hit)[0]
P = ro + rd[idx] * t[idx, None]
_, MAT = scene(P)
e = 4e-4
NRM = np.stack([sdf(P + np.array(v, f32) * e) - sdf(P - np.array(v, f32) * e)
                for v in ((1, 0, 0), (0, 1, 0), (0, 0, 1))], -1)
NRM /= np.linalg.norm(NRM, axis=1, keepdims=True) + 1e-9
V = -rd[idx]

# ambient occlusion
occ, sca = np.zeros(len(idx), f32), 1.0
for k in range(1, 6):
    h = 0.01 * k
    occ += (h - sdf(P + NRM * h)) * sca
    sca *= 0.65
AO = np.clip(1 - 4.0 * occ, 0, 1)


def wdir(v):
    v = np.array(v, f32)
    return (Rt @ (v / np.linalg.norm(v))).astype(f32)


KEY, FILL, BACK = wdir((-0.55, 0.85, -0.55)), wdir((0.8, 0.15, -0.5)), wdir((0.1, 0.5, 0.9))
ndl = lambda L: np.clip((NRM * L).sum(1), 0, 1)
diffuse = 0.16 * AO + 0.78 * ndl(KEY) * (0.5 + 0.5 * AO) + 0.22 * ndl(FILL) + 0.2 * ndl(BACK)


def blinn(L, s):
    H = L + V
    H /= np.linalg.norm(H, axis=1, keepdims=True)
    return np.clip((NRM * H).sum(1), 0, 1) ** s


NV = np.clip((NRM * V).sum(1), 0, 1)
fres = (1 - NV) ** 4

# ---------------- rim UV (along the rim s, around the tube v) ----------------
x, y, z = P[:, 0], P[:, 1], P[:, 2]
th = np.arctan2(y, x)
_, onseg = rim_centerline(x, y)
L_TOT = (2 * np.pi - (np.arctan2(-YB, -XS) * -1 - np.arctan2(-YB, XS) * -1)) * R0 + 2 * XS
s_arc = np.mod(th + np.pi / 2, 2 * np.pi) * R0
s_rend = np.mod(np.arctan2(-YB, XS) + np.pi / 2, 2 * np.pi) * R0
s_seg = np.mod(s_rend - (XS - x), L_TOT)
S = np.where(onseg, s_seg, s_arc)
cxp = np.where(onseg, np.clip(x, -XS, XS), np.cos(th) * R0)
cyp = np.where(onseg, -YB, np.sin(th) * R0)
erx = np.where(onseg, 0, np.cos(th))
ery = np.where(onseg, -1, np.sin(th))
a = (x - cxp) * erx + (y - cyp) * ery              # outward
PHI = np.arctan2(z, a)                              # 0 outside, ±pi inner side, -pi/2 front
RR = tube_radius(th)
Vv = PHI * RR

is_rim = MAT == 1
S_TOP = np.pi * R0


def tex(name):
    a = np.asarray(Image.open(f"{TEXDIR}/tex-{name}.jpg").convert("L"), dtype=f32) / 255
    return a


def sample(t_img, u, v, units=0.9):
    n = t_img.shape[0]
    iu = (np.mod(u / units, 1) * n).astype(int) % n
    iv = (np.mod(v / units, 1) * n).astype(int) % n
    return t_img[iv, iu]


# perforation holes in the grip zones (sides), staggered grid in (s, v)
side = np.abs(np.cos(th)) > 0.55
step = 0.016
gs = np.mod(S, step) - step / 2
row = np.floor(Vv / step)
gv = np.mod(Vv + (np.mod(S // step, 2)) * step / 2, step) - step / 2
holes = side & (np.hypot(gs, gv) < 0.0042) & ~onseg

# cross ("baseball") stitch along the inner side of the rim
dphi = np.angle(np.exp(1j * (PHI - np.pi)))          # distance to the inner line (rad)
bv = dphi * RR                                        # in world units
W, PER = 0.011, 0.024
fs = np.mod(S, PER) / PER                              # 0..1 along one stitch
diag1 = np.abs(bv - (fs * 2 - 1) * W)
diag2 = np.abs(bv + (fs * 2 - 1) * W)
stitch = (np.abs(bv) < W) & (np.minimum(diag1, diag2) < 0.0022) & (fs > 0.08) & (fs < 0.92)
mark = (np.abs(S - S_TOP) < 0.028)


# ---------------- write passes ----------------
def img(values, fill, mask=None):
    a = np.full(RES * RES, fill, f32)
    sel = idx if mask is None else idx[mask]
    a[sel] = values if mask is None else values[mask] if np.ndim(values) else values
    return a.reshape(RES, RES)


def down(a):
    return np.asarray(Image.fromarray(a.astype(f32), mode="F").resize((SIZE, SIZE), Image.LANCZOS), dtype=f32)


def save_alpha(name, cov):
    a = np.clip(down(cov), 0, 1)
    rgba = np.zeros((SIZE, SIZE, 4), np.uint8)
    rgba[..., :3] = 255
    rgba[..., 3] = (a * 255).astype(np.uint8)
    Image.fromarray(rgba, "RGBA").save(f"{OUT}/{name}.png", optimize=True)


def save_gray(name, a):
    Image.fromarray((np.clip(down(a), 0, 1) * 255).astype(np.uint8)).save(f"{OUT}/{name}.jpg", quality=86, optimize=True)


save_alpha("wheel-rim", img(1.0, 0.0, is_rim))
save_alpha("wheel-stitch", img(1.0, 0.0, is_rim & stitch))
save_alpha("wheel-mark", img(1.0, 0.0, is_rim & mark & ~stitch))

gamma = lambda v: np.clip(v, 0, 1) ** (1 / 2.2)
looks = {
    #            texture      grain  spec   shininess  fuzz
    "alcantara": ("alcantara", 0.9, 0.03, 6, 0.35),
    "nappa": ("leather", 1.0, 0.32, 28, 0.0),
    "perforated": ("leather", 1.0, 0.28, 28, 0.0),
    "faux": ("faux", 1.0, 0.5, 60, 0.0),
}
for name, (tname, gk, ks, shin, fuzz) in looks.items():
    g = sample(tex(tname), S * 1.0, Vv * 1.0)
    g = 1 - gk * (1 - g)
    shade = gamma(diffuse * 1.05) * (0.55 + 0.45 * g / g.mean())
    if name == "perforated":
        shade = np.where(holes, shade * 0.25, shade)
    spec = ks * (blinn(KEY, shin) + 0.35 * blinn(FILL, shin)) * (0.7 + 0.3 * g) * (0.4 + 0.6 * AO)
    spec += fuzz * fres * (0.5 + 0.5 * ndl(KEY)) * 0.6
    if name == "perforated":
        spec = np.where(holes, 0, spec)
    save_gray(f"wheel-shade-{name}", img(shade, 1.0, is_rim))
    save_gray(f"wheel-spec-{name}", img(gamma(spec), 0.0, is_rim))

# static parts, fully shaded
albedo = np.select([MAT == 3, MAT == 4, MAT == 5], [0.55, 0.06, 0.015], 0.045).astype(f32)
refl = rd[idx] - 2 * (rd[idx] * NRM).sum(1, keepdims=True) * NRM
refl_w = refl @ Rw.T
env = np.clip(0.5 + 0.6 * refl_w[:, 1], 0, 1) ** 2 * 0.9 + 0.05   # studio: bright top, dark floor
env_k = np.select([MAT == 3, MAT == 5], [0.75, 0.22], 0.06 * (0.3 + fres))
spec_k = np.select([MAT == 3, MAT == 5, MAT == 4], [0.6, 0.55, 0.06], 0.18)
shin_k = np.select([MAT == 3, MAT == 5], [60, 120], 22)
lin = albedo * diffuse * 1.4 + env_k * env + spec_k * blinn(KEY, shin_k) * AO
col = gamma(lin)
st = ~is_rim
rgb = np.zeros((RES * RES, 3), f32)
cov = np.zeros(RES * RES, f32)
tint = np.array([1.0, 1.01, 1.04], f32)  # cool, slightly blue-ish black plastic
rgb[idx[st]] = col[st, None] * tint
cov[idx[st]] = 1
rgba = np.zeros((SIZE, SIZE, 4), f32)
for ch in range(3):
    rgba[..., ch] = down((rgb[:, ch] * cov).reshape(RES, RES))
a = np.clip(down(cov.reshape(RES, RES)), 0, 1)
rgba[..., :3] = np.where(a[..., None] > 1e-3, rgba[..., :3] / np.maximum(a[..., None], 1e-3), 0)
rgba[..., 3] = a
Image.fromarray((np.clip(rgba, 0, 1) * 255).astype(np.uint8), "RGBA").save(f"{OUT}/wheel-base.png", optimize=True)
print(f"done {time.time() - t0:.1f}s")
