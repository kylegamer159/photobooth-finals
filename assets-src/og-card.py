"""
Renders the Open Graph / Twitter card (1200 x 630) into
public/assets/img/og.jpg.

Run from the project root:  python assets-src/og-card.py

Fonts are the same two families the site loads: Fraunces (headline) and Inter
(body), kept locally in assets-src/fonts so the card does not need the network.
"""

import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "assets-src" / "fonts"
OUT = ROOT / "public" / "assets" / "img" / "og.jpg"
SAMPLES = [ROOT / "public" / "assets" / "img" / "sample" / f"frame-{n}.jpg" for n in (1, 2, 3, 4)]

W, H = 1200, 630
CREAM = (248, 242, 231)
PINE_DARK = (5, 21, 16)
RED = (192, 36, 47)

random.seed(20261225)


def font(name, size, weight=None, opsz=None):
    f = ImageFont.truetype(str(FONTS / name), size)
    axes = {a["name"].decode(): a for a in f.get_variation_axes()}
    values = []
    for key, axis in axes.items():
        low, high = axis["minimum"], axis["maximum"]
        if key.lower() == "weight":
            values.append(min(max(weight if weight else high, low), high))
        elif key.lower() == "optical size" or key.lower() == "opsz":
            values.append(min(max(opsz if opsz else low, low), high))
        else:
            values.append(low)
    f.set_variation_by_axes(values)
    return f


def background():
    """Diagonal pine gradient, drawn row by row."""
    img = Image.new("RGB", (W, H))
    draw = ImageDraw.Draw(img)
    top = (15, 61, 45)
    mid = (11, 42, 32)
    for y in range(H):
        t = y / (H - 1)
        # ease so the light pools in the upper left, like the site's hero
        t = t ** 0.9
        if t < 0.55:
            k = t / 0.55
            colour = tuple(round(a + (b - a) * k) for a, b in zip(top, mid))
        else:
            k = (t - 0.55) / 0.45
            colour = tuple(round(a + (b - a) * k) for a, b in zip(mid, PINE_DARK))
        draw.line([(0, y), (W, y)], fill=colour)

    # snow
    mask = Image.new("L", (W, H), 0)
    md = ImageDraw.Draw(mask)
    for _ in range(150):
        x, y = random.uniform(0, W), random.uniform(0, H)
        r = random.uniform(1.0, 3.4)
        md.ellipse([x - r, y - r, x + r, y + r], fill=int(255 * random.uniform(0.08, 0.4)))
    snow = Image.new("RGBA", (W, H), CREAM + (255,))
    img = Image.composite(snow, img.convert("RGBA"), mask)

    # vignette
    vignette = Image.radial_gradient("L").resize((W, H), Image.BILINEAR)
    vignette = vignette.point(lambda v: int(min(150, max(0, (v - 40) * 0.62))))
    dark = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    return Image.composite(dark, img, vignette)


def photos_card():
    cell, gap, mat = 190, 12, 12
    size = cell * 2 + gap + mat * 2
    card = Image.new("RGBA", (size, size), CREAM + (255,))
    draw = ImageDraw.Draw(card)
    for i, path in enumerate(SAMPLES):
        shot = Image.open(path).convert("RGB")
        side = min(shot.size)
        left = (shot.width - side) // 2
        top = (shot.height - side) // 2
        shot = shot.crop((left, top, left + side, top + side)).resize((cell, cell), Image.LANCZOS)
        x = mat + (i % 2) * (cell + gap)
        y = mat + (i // 2) * (cell + gap)
        card.paste(shot, (x, y))
    return card


def main():
    canvas = background()

    # shadow under the photo card
    card = photos_card()
    bx, by = 64, (H - card.height) // 2
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle(
        [bx, by + 18, bx + card.width, by + card.height + 18], radius=10, fill=(0, 0, 0, 150)
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(24))
    canvas = Image.alpha_composite(canvas, shadow)
    canvas.alpha_composite(card, (bx, by))

    draw = ImageDraw.Draw(canvas)

    # hairline frame
    draw.rounded_rectangle([20, 20, W - 21, H - 21], radius=3, outline=CREAM + (38,), width=1)

    tx = bx + card.width + 56
    kicker = font("Inter.ttf", 17, weight=600, opsz=14)
    draw.text((tx, 228), "X M A S   B O O T H", font=kicker, fill=CREAM + (150,))

    draw.rectangle([tx, 276, tx + 64, 278], fill=RED + (255,))

    headline = font("Fraunces-Italic.ttf", 74, weight=500, opsz=120)
    draw.text((tx - 2, 292), "Four shots.", font=headline, fill=CREAM + (255,))
    draw.text((tx - 2, 368), "One Christmas strip.", font=headline, fill=CREAM + (255,))

    body = font("Inter.ttf", 23, weight=400, opsz=20)
    draw.text((tx, 476), "Take four photos in your browser, pick a set,", font=body, fill=CREAM + (196,))
    draw.text((tx, 508), "add a caption. Free, no sign-up, no app.", font=body, fill=CREAM + (196,))

    canvas.convert("RGB").save(OUT, "JPEG", quality=88, optimize=True, progressive=True)
    size = OUT.stat().st_size
    print(f"wrote {OUT.relative_to(ROOT)}  {canvas.width}x{canvas.height}  {size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
