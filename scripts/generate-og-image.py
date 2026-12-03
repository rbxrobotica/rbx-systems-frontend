#!/usr/bin/env python3
"""Render the locale-neutral Merovelis share image with Archivo Expanded Bold."""

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

WIDTH, HEIGHT = 1200, 630
OUTPUT = Path(__file__).resolve().parents[1] / "static/brand/merovelis-og-v1.jpg"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("font", type=Path, help="Path to ArchivoExpanded-Bold.ttf")
    args = parser.parse_args()

    # Use the light palette from tokens.css and the mark from Logo.svelte.
    image = Image.new("RGB", (WIDTH, HEIGHT), "#f2efe6")
    draw = ImageDraw.Draw(image)
    font = ImageFont.truetype(str(args.font), 88)

    wordmark = "Merovelis"
    _, _, _, text_height = draw.textbbox((0, 0), wordmark, font=font, anchor="lt")
    mark_size, gap = 108, 38
    mark_x = (WIDTH - mark_size) // 2
    mark_y = (HEIGHT - mark_size - gap - text_height) // 2
    unit = mark_size / 48  # The mark spans 8 through 56 in the logo's viewBox.
    outline = [(22, 0), (48, 0), (48, 26), (26, 48), (0, 48), (0, 22)]
    draw.polygon(
        [(mark_x + x * unit, mark_y + y * unit) for x, y in outline],
        fill="#0f8f8f",
    )
    draw.text(
        (WIDTH // 2, mark_y + mark_size + gap),
        wordmark,
        font=font,
        fill="#20201c",
        anchor="mt",
    )

    image.save(OUTPUT, quality=92, subsampling=0, optimize=True)


if __name__ == "__main__":
    main()
