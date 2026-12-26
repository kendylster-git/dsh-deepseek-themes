"""Draw the original dsh-deepseek-themes storefront icon (needs Pillow).

Run from the repository root:  python scripts/make_icon.py
The motif is a four-swatch fan: four interface palettes from the same family.
It contains no DeepSeek logo or other third-party artwork.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SIZE = 1024
OUT = ROOT / "assets" / "icon.png"


def vertical_gradient(top, bottom):
    image = Image.new("RGBA", (SIZE, SIZE))
    px = image.load()
    for y in range(SIZE):
        t = y / (SIZE - 1)
        color = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3)) + (255,)
        for x in range(SIZE):
            px[x, y] = color
    return image


def rounded_mask(radius):
    mask = Image.new("L", (SIZE, SIZE), 0)
    ImageDraw.Draw(mask).rounded_rectangle((20, 20, SIZE - 20, SIZE - 20), radius=radius, fill=255)
    return mask


canvas = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
background = vertical_gradient((250, 253, 255), (222, 237, 255))
canvas.paste(background, (0, 0), rounded_mask(220))

# A thin cool rim keeps the white tile readable on the storefront's light cards.
draw = ImageDraw.Draw(canvas)
draw.rounded_rectangle((20, 20, SIZE - 20, SIZE - 20), radius=220, outline=(164, 193, 228, 255), width=10)

# Soft blue light from the lower right, echoing the official site's cloud field.
glow = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
ImageDraw.Draw(glow).ellipse((520, 560, 1160, 1110), fill=(112, 158, 246, 72))
glow = glow.filter(ImageFilter.GaussianBlur(110))
canvas = Image.alpha_composite(canvas, Image.composite(glow, Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0)), rounded_mask(220)))

# Four rounded swatches, fanned from a shared base. Angles, colors and order
# deliberately read as "themes", not as any company's whale mark.
SWATCHES = [
    (-34, (22, 34, 56), (126, 172, 249)),
    (-11, (57, 100, 254), (225, 236, 255)),
    (12, (232, 241, 255), (112, 151, 202)),
    (35, (102, 139, 181), (239, 247, 255)),
]

for angle, body, accent in SWATCHES:
    tile = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    d = ImageDraw.Draw(tile)
    # soft shadow under each swatch
    shadow = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((430, 236, 612, 824), radius=78, fill=(17, 36, 70, 70))
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    tile = Image.alpha_composite(tile, shadow)
    d = ImageDraw.Draw(tile)
    d.rounded_rectangle((426, 222, 598, 810), radius=78, fill=body + (255,), outline=(34, 58, 96, 36), width=4)
    # A small color chip near the exposed end gives each swatch a theme accent.
    d.ellipse((478, 682, 546, 750), fill=accent + (255,))
    rotated = tile.rotate(angle, resample=Image.Resampling.BICUBIC, center=(512, 812))
    canvas = Image.alpha_composite(canvas, rotated)

# Crop the design to a clean square and downsample for crisp small-size edges.
canvas = canvas.resize((256, 256), Image.Resampling.LANCZOS)
OUT.parent.mkdir(parents=True, exist_ok=True)
canvas.save(OUT, "PNG", optimize=True)
print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")
