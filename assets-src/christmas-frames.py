#!/usr/bin/env python3
"""Build the landing-page sample frames.

Each source photo gets a Santa hat per person (drawn here, vector-style, then
rotated and pasted above the hairline) plus a light snow layer. Nothing is
painted over anyone's face and no resampling or warping happens on the faces,
so the people stay exactly as they were.

Run from the project root:  python assets-src/christmas-frames.py
Sources: .cloud-attachments/*.webp (1280x720)
Outputs: public/assets/img/sample/frame-1..4.jpg (960x540) and before.jpg
"""

import math
import os
import random

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter

SRC = ".cloud-attachments"
OUT = "public/assets/img/sample"
SRC_W, SRC_H = 1280, 720
# The landing strip renders at 238 CSS px (476 on a 2x screen) and the phone
# 2x2 grid at ~141 (282 at 2x), so 512 wide is all these ever need.
OUT_W, OUT_H = 512, 288

# (file, output name, [(brim centre x, brim centre y, brim width, tilt degrees)])
FRAMES = [
    (
        "5e3ae7f7936e09313782a8a7db1749b6424481311cab3d35b3a2fc9834f76c02.webp",
        "frame-1",
        [(312, 372, 200, -7), (708, 172, 186, 5), (1006, 310, 168, -5), (1162, 140, 148, 8)],
    ),
    (
        "41381dff4f31a79672286a586c2723ab2c73fd570676828abb40058d3f48374f.webp",
        "frame-2",
        [(352, 352, 198, -8), (732, 174, 182, 4), (1030, 308, 168, -6), (1148, 148, 150, 7)],
    ),
    (
        "eb6e92d17e4da29a449c7becbfc400cddc8c270788ce92da2a62c3ad2c0533b1.webp",
        "frame-3",
        [(368, 398, 196, -6), (734, 188, 184, 5), (1030, 330, 168, -5), (1150, 154, 150, 8)],
    ),
    (
        "cbe0bc0e3192bbf5b751ce24902a7141e82b305337be2e5bd42a633c6066ebbf.webp",
        "frame-4",
        [(340, 374, 196, -7), (712, 166, 188, 4), (1032, 318, 168, -6), (1168, 152, 148, 9)],
    ),
]

RED = (191, 32, 45)
RED_DARK = (120, 16, 26)
FUR = (243, 238, 229)
FUR_SHADE = (214, 207, 196)
POM = (250, 246, 238)


def bezier(p0, p1, p2, p3, n=72):
    pts = []
    for i in range(n + 1):
        t = i / n
        mt = 1.0 - t
        x = mt ** 3 * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t ** 3 * p3[0]
        y = mt ** 3 * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t ** 3 * p3[1]
        pts.append((x, y))
    return pts


def render_hat(brim_w, angle, ss=4):
    """Draw a Santa hat. Returns (image, anchor_x, anchor_y) where the anchor is
    the centre of the fur band, already rotated by `angle`."""
    W = int(brim_w * ss)
    size = int(W * 2.0)
    cx = size / 2.0
    brim_y = size * 0.74
    bh = W * 0.155
    half = W * 0.47
    tip_x = cx + W * 0.38

    base_y = brim_y - bh * 0.30
    left = (cx - half, base_y)
    right = (cx + half, base_y)
    apex = (tip_x, base_y - W * 0.70)

    up = bezier(left, (cx - half * 0.78, base_y - W * 0.54), (cx + W * 0.04, base_y - W * 0.82), apex)
    down = bezier(apex, (cx + W * 0.54, base_y - W * 0.58), (cx + half * 1.02, base_y - W * 0.22), right)
    outline = up + down[1:] + [
        (right[0], brim_y + bh * 0.10),
        (left[0], brim_y + bh * 0.10),
    ]

    hat = Image.new("RGBA", (size, size), (0, 0, 0, 0))

    cone = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(cone).polygon(outline, fill=RED + (255,))

    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).polygon(outline, fill=255)

    shade = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shade)
    sd.ellipse([cx - W * 0.20, base_y - W * 0.80, cx + W * 0.78, base_y - W * 0.02],
               fill=(255, 226, 198, 60))
    sd.ellipse([cx - W * 0.92, base_y - W * 0.46, cx - W * 0.18, base_y + W * 0.06],
               fill=RED_DARK + (85,))
    sd.ellipse([cx + W * 0.02, base_y - W * 0.70, cx + W * 0.62, base_y - W * 0.20],
               fill=(255, 255, 255, 34))
    shade = shade.filter(ImageFilter.GaussianBlur(W * 0.07))
    cone.alpha_composite(shade)
    cone.putalpha(ImageChops.multiply(cone.getchannel('A'), mask))

    hat.alpha_composite(cone)

    # fur band
    d = ImageDraw.Draw(hat)
    d.rounded_rectangle(
        [cx - half - W * 0.035, brim_y - bh * 0.5, cx + half + W * 0.035, brim_y + bh * 0.5],
        radius=bh * 0.5,
        fill=FUR + (255,),
    )
    d.rounded_rectangle(
        [cx - half - W * 0.035, brim_y + bh * 0.18, cx + half + W * 0.035, brim_y + bh * 0.5],
        radius=bh * 0.4,
        fill=FUR_SHADE + (70,),
    )
    # fluffy lower edge instead of a machined straight line
    for i in range(8):
        bx = cx - half + (i + 0.5) * (2 * half / 8)
        r = bh * (0.40 + 0.10 * ((i % 2) * 2 - 1))
        d.ellipse([bx - r, brim_y + bh * 0.52 - r * 1.45, bx + r, brim_y + bh * 0.52 + r * 0.55],
                  fill=FUR + (255,))

    # pompom
    pr = W * 0.155
    pom_c = (apex[0] - W * 0.02, apex[1] + W * 0.03)
    pom = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    pd = ImageDraw.Draw(pom)
    pd.ellipse([pom_c[0] - pr * 1.16, pom_c[1] - pr * 1.02,
                pom_c[0] + pr * 1.16, pom_c[1] + pr * 1.20],
               fill=(58, 46, 40, 110))
    pom = pom.filter(ImageFilter.GaussianBlur(W * 0.022))
    hat.alpha_composite(pom)
    pd = ImageDraw.Draw(hat)
    pd.ellipse([pom_c[0] - pr, pom_c[1] - pr, pom_c[0] + pr, pom_c[1] + pr],
               fill=POM + (255,))
    for dx, dy, rr in ((-0.62, 0.30, 0.48), (0.55, 0.42, 0.46), (-0.10, -0.72, 0.50)):
        pd.ellipse([pom_c[0] + dx * pr - rr * pr, pom_c[1] + dy * pr - rr * pr,
                    pom_c[0] + dx * pr + rr * pr, pom_c[1] + dy * pr + rr * pr], fill=POM + (255,))
    pd.ellipse([pom_c[0] - pr * 0.55, pom_c[1] - pr * 0.68, pom_c[0] + pr * 0.02, pom_c[1] - pr * 0.18],
               fill=(255, 255, 255, 60))

    small = hat.resize((int(size / ss), int(size / ss)), Image.LANCZOS)
    ax, ay = cx / ss, brim_y / ss
    return small.rotate(angle, resample=Image.BICUBIC, center=(ax, ay), expand=False), ax, ay


def paste_alpha(base, img, left, top):
    left, top = int(round(left)), int(round(top))
    bw, bh = base.size
    cl, ct = max(0, -left), max(0, -top)
    cr, cb = min(img.width, bw - left), min(img.height, bh - top)
    if cr <= cl or cb <= ct:
        return
    base.alpha_composite(img.crop((cl, ct, cr, cb)), (left + cl, top + ct))


def add_snow(img, seed):
    rnd = random.Random(seed)
    w, h = img.size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for _ in range(int(w * h / 9000)):
        x, y = rnd.uniform(0, w), rnd.uniform(0, h)
        r = rnd.choice([1.6, 2.2, 3.0, 4.0, 5.5])
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, int(rnd.uniform(45, 150))))
    layer = layer.filter(ImageFilter.GaussianBlur(1.1))
    return Image.alpha_composite(img, layer)


def main():
    os.makedirs(OUT, exist_ok=True)
    for index, (name, slug, hats) in enumerate(FRAMES):
        photo = Image.open(os.path.join(SRC, name)).convert("RGBA")
        if photo.size != (SRC_W, SRC_H):
            photo = photo.resize((SRC_W, SRC_H), Image.LANCZOS)

        if slug == "frame-2":
            before = photo.convert("RGB").resize((OUT_W, OUT_H), Image.LANCZOS)
            before.save(os.path.join(OUT, "before.jpg"), quality=82, optimize=True, progressive=True)

        for x, y, w, tilt in hats:
            hat, ax, ay = render_hat(w, tilt)
            paste_alpha(photo, hat, x - ax, y - ay)

        photo = add_snow(photo, seed=index + 11).convert("RGB")
        photo = ImageEnhance.Color(photo).enhance(1.07)
        photo = ImageEnhance.Contrast(photo).enhance(1.04)
        photo = photo.resize((OUT_W, OUT_H), Image.LANCZOS)
        photo.save(os.path.join(OUT, slug + ".jpg"), quality=82, optimize=True, progressive=True)
        print("wrote", slug)


if __name__ == "__main__":
    main()
