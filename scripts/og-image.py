#!/usr/bin/env python3
"""Render public/og-image.png, the 1200x630 text card used for link previews.

Run from the repo root after changing the name or title:

    python3 scripts/og-image.py

Needs Pillow and the Ubuntu Sans / Ubuntu Sans Mono fonts (installed by
default on Ubuntu). The PNG is committed, so the site build doesn't need either.
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

NAME = "John Caspers"
TITLE = "Senior Software Engineer"
TOPICS = "Go · Kafka · geospatial · agentic AI"
DOMAIN = "jackcaspers.github.io"

# Light-theme tokens from src/styles/global.css.
BG = "#fafaf9"
FG = "#1c1917"
MUTED = "#57534e"
ACCENT = "#0f766e"

FONTS = Path("/usr/share/fonts/truetype/ubuntu")
OUT = Path(__file__).resolve().parent.parent / "public" / "og-image.png"
W, H, PAD = 1200, 630, 96


def font(file: str, size: int, weight: int) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(FONTS / file), size)
    f.set_variation_by_axes([100, weight] if "wdth" in file else [weight])
    return f


def main() -> None:
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    sans = "UbuntuSans[wdth,wght].ttf"
    mono = "UbuntuSansMono[wght].ttf"

    d.rectangle([0, 0, W, 16], fill=ACCENT)
    d.text((PAD, 150), TITLE.upper(), font=font(mono, 30, 500), fill=ACCENT)
    d.text((PAD, 200), NAME, font=font(sans, 112, 700), fill=FG)
    d.text((PAD, 350), TOPICS, font=font(sans, 44, 400), fill=MUTED)
    d.text((PAD, H - PAD - 30), DOMAIN, font=font(mono, 30, 400), fill=MUTED)

    img.save(OUT, optimize=True)
    print(f"wrote {OUT.relative_to(Path.cwd())}")


if __name__ == "__main__":
    main()
