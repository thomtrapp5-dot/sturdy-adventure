#!/usr/bin/env python3
"""Generate parody PNG logos for spoofed IB-related app popups."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = Path(__file__).resolve().parents[1] / 'public' / 'assets' / 'spoof-logos'
SIZE = 256

BRANDS = [
    ('manage-forward', 'MF', ('#3366FF', '#1D4ED8')),
    ('revision-district', 'RD', ('#5B2DE1', '#2C1A78')),
    ('quizstack', 'QZ', ('#0F766E', '#115E59')),
    ('tubeclass', 'TC', ('#E11D48', '#991B1B')),
    ('grovefocus', 'GF', ('#16A34A', '#14532D')),
    ('clouddocs', 'CD', ('#0EA5E9', '#0369A1')),
    ('notable-hq', 'NH', ('#F59E0B', '#B45309')),
    ('instapulse', 'IP', ('#EC4899', '#831843')),
    ('studycord', 'SC', ('#6366F1', '#312E81')),
    ('promptpilot', 'PP', ('#10B981', '#065F46')),
    ('cognity', 'CG', ('#F97316', '#9A3412')),
]


def load_font(size: int) -> ImageFont.FreeTypeFont:
    candidates = [
        '/System/Library/Fonts/Supplemental/Arial Bold.ttf',
        '/Library/Fonts/Arial Bold.ttf',
    ]

    for candidate in candidates:
        path = Path(candidate)
        if path.exists():
            return ImageFont.truetype(str(path), size=size)

    return ImageFont.load_default()


def draw_logo(slug: str, initials: str, colors: tuple[str, str]) -> None:
    image = Image.new('RGBA', (SIZE, SIZE), color=colors[1])
    draw = ImageDraw.Draw(image)

    outer_margin = 10
    draw.rounded_rectangle(
        [outer_margin, outer_margin, SIZE - outer_margin, SIZE - outer_margin],
        radius=52,
        fill=colors[0],
    )

    draw.rounded_rectangle(
        [44, 44, SIZE - 44, SIZE - 44],
        radius=34,
        outline='white',
        width=6,
    )

    line_color = (255, 255, 255, 190)
    for i in range(4):
        y = 72 + i * 30
        draw.line([(58, y), (SIZE - 58, y)], fill=line_color, width=2)

    font = load_font(84)
    bbox = draw.textbbox((0, 0), initials, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]

    draw.text(
        ((SIZE - text_w) / 2, (SIZE - text_h) / 2 - 4),
        initials,
        fill='white',
        font=font,
    )

    out_path = OUT_DIR / f'{slug}.png'
    image.save(out_path)


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for slug, initials, colors in BRANDS:
        draw_logo(slug, initials, colors)
    print(f'Generated {len(BRANDS)} logos in {OUT_DIR}')


if __name__ == '__main__':
    main()
