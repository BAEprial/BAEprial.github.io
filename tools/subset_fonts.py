#!/usr/bin/env python3
"""Subset the site webfonts to the characters the site actually needs.

Originals live outside the repo (see DEFAULT_SRC), so the served tree only keeps
the small woff2 files. Re-run after restoring the backups:

    python tools/subset_fonts.py --profile compact     # default
    python tools/subset_fonts.py --profile full        # keep all GB2312 level-2

profiles:
  compact  site characters + GB2312 level-1 (3755 common hanzi) + punctuation
  full     site characters + all of GB2312 (6763 hanzi incl. rare level-2)

Characters outside the chosen set fall back to the serif/sans chain in CSS, so
a rare character in a heading can render in SimSun instead of the webfont.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SRC = ROOT.parent / '字体源文件备份'
OUT = ROOT / 'assets' / 'fonts'

# original file name -> served file name
FONTS = {
    'USMCCyuanjiantecuti.otf': 'USMCCyuanjiantecuti.woff2',
    'WenYuanSerifSC-Medium.woff2': 'WenYuanSerifSC-Medium.woff2',
    'WenYuanSerifSC-Bold.woff2': 'WenYuanSerifSC-Bold.woff2',
    'CheeseFoamOolongSongLite-Bold.woff2': 'CheeseFoamOolongSongLite-Bold.woff2',
}


def gb2312_chars(second_level: bool = True) -> set[str]:
    """Symbols + hanzi from GB2312; level-2 rows (0xD8+) are the rare ones."""
    chars: set[str] = set()
    for high in range(0xA1, 0xF8):
        if not second_level and high >= 0xD8:
            break
        for low in range(0xA1, 0xFF):
            try:
                chars.add(bytes((high, low)).decode('gb2312'))
            except UnicodeDecodeError:
                continue
    return chars


def site_chars() -> set[str]:
    chars: set[str] = set()
    for pattern in ('*.html', 'data/*.js', 'posts/*.md', 'share/*.html', 'feed.xml'):
        for file in ROOT.glob(pattern):
            chars.update(file.read_text(encoding='utf-8', errors='ignore'))
    return chars


def punctuation() -> set[str]:
    chars: set[str] = set()
    for start, end in (
        (0x0020, 0x007E),  # ASCII
        (0x00A0, 0x00FF),  # Latin-1
        (0x2000, 0x206F),  # general punctuation
        (0x2070, 0x209F),  # super/subscripts
        (0x20A0, 0x20BF),  # currency
        (0x2190, 0x21FF),  # arrows
        (0x2200, 0x22FF),  # math
        (0x25A0, 0x25FF),  # geometric shapes
        (0x2600, 0x26FF),  # misc symbols
        (0x3000, 0x303F),  # CJK punctuation
        (0xFF00, 0xFFEF),  # fullwidth forms
    ):
        chars.update(chr(code) for code in range(start, end + 1))
    return {ch for ch in chars if ch.isprintable() or ch == '\u00a0'}


def charset(profile: str) -> set[str]:
    chars = site_chars() | punctuation()
    chars |= gb2312_chars(second_level=(profile == 'full'))
    return chars


def subset_font(source: Path, target: Path, codepoints: set[int]) -> tuple[int, int]:
    options = subset.Options()
    options.flavor = 'woff2'
    options.hinting = False
    options.layout_features = ['kern', 'liga', 'locl', 'ccmp', 'palt', 'vert']
    options.name_IDs = ['*']
    options.notdef_outline = True
    font = subset.load_font(str(source), options)
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=codepoints)
    subsetter.subset(font)
    target.parent.mkdir(parents=True, exist_ok=True)
    subset.save_font(font, str(target), options)
    font.close()
    return source.stat().st_size, target.stat().st_size


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument('--src', type=Path, default=DEFAULT_SRC)
    parser.add_argument('--out', type=Path, default=OUT)
    parser.add_argument('--profile', choices=('compact', 'full'), default='compact')
    args = parser.parse_args()
    if not args.src.is_dir():
        print(f'source dir not found: {args.src}', file=sys.stderr)
        print('restore the original fonts there, or pass --src', file=sys.stderr)
        return 1
    codepoints = {ord(ch) for ch in charset(args.profile)}
    print(f'profile {args.profile}: {len(codepoints)} codepoints')
    total_before = total_after = 0
    for source_name, target_name in FONTS.items():
        source = args.src / source_name
        if not source.exists():
            print(f'  skip {source_name}: not found')
            continue
        before, after = subset_font(source, args.out / target_name, codepoints)
        total_before += before
        total_after += after
        print(f'  {source_name} -> {target_name}: {before / 1024 / 1024:.2f} MB -> {after / 1024 / 1024:.2f} MB')
    print(f'total: {total_before / 1024 / 1024:.2f} MB -> {total_after / 1024 / 1024:.2f} MB')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
