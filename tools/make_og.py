#!/usr/bin/env python3
"""Render the site Open Graph card used by share pages."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets' / 'og-image.png'
W, H = 1200, 630
PAPER = '#f7f3ea'
INK = '#181818'
MUTED = '#6a5f58'
RED = '#9f2b23'
GOLD = '#b08a4a'


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def main() -> None:
    img = Image.new('RGB', (W, H), PAPER)
    draw = ImageDraw.Draw(img)
    title_font = font(str(ROOT / 'assets' / 'fonts' / 'USMCCyuanjiantecuti.otf'), 174)
    sans = font('C:/Windows/Fonts/msyh.ttc', 30)
    small = font('C:/Windows/Fonts/consola.ttf', 21)
    draw.rectangle((80, 82, 87, 106), fill=RED)
    draw.text((104, 78), 'PERSONAL BLOG / 2026', font=small, fill=MUTED)
    draw.text((76, 142), '戈壁滩', font=title_font, fill=INK)
    draw.ellipse((620, 262, 658, 300), fill=GOLD)
    draw.text((80, 372), '写点东西，学点 Python。', font=sans, fill=MUTED)
    draw.line((80, 470, 1120, 470), fill=GOLD, width=2)
    draw.text((80, 510), 'baeprial.github.io', font=small, fill=MUTED)
    draw.text((938, 510), 'NO.001 / 2026', font=small, fill=MUTED)
    OUT.parent.mkdir(exist_ok=True)
    img.save(OUT, optimize=True)
    print(f'wrote {OUT} ({OUT.stat().st_size} bytes)')


if __name__ == '__main__':
    main()
