#!/usr/bin/env python3
"""Stand the products together, for the combo tiles and the hamper.

    python3 scripts/cutouts/group.py

Reads the finished cut-outs in public/images/cutouts, writes two more:

  vattu-pieces   Vattu Karupatti without the box in the corner of its photo.
                 The pieces run off the photo's left side, so that side always
                 has to meet the edge of a tile or sit behind something.
  palm-hamper    all five products as one group, back row and front row.

Run it again after replacing any of the five photos. Needs pillow.
"""
import json
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[2]
CUTS = ROOT / 'public/images/cutouts'
SIZES = ROOT / 'src/config/cutouts.json'
WIDTHS = {900: 80, 560: 80, 240: 78}  # longest side: WebP quality, as in make.py


def load(slug):
    return Image.open(CUTS / f'{slug}-900.webp').convert('RGBA')


def save(slug, im):
    im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 12 else 0).getbbox())
    for longest, quality in WIDTHS.items():
        c = im.copy()
        c.thumbnail((longest, longest), Image.LANCZOS)
        if longest == 900:
            size = list(c.size)
        c.save(CUTS / f'{slug}-{longest}.webp', 'WEBP', quality=quality, method=6, alpha_quality=88)
    return size


def vattu_pieces():
    im = load('vattu-karupatti')
    keep = Image.new('L', im.size, 255)
    # The box, its shadow, and nothing of the pieces under it.
    ImageDraw.Draw(keep).polygon([(0, 0), (888, 0), (888, 250), (400, 318), (330, 372), (190, 392), (0, 440)], fill=0)
    im.putalpha(ImageChops.multiply(im.getchannel('A'), keep.filter(ImageFilter.GaussianBlur(5))))
    return im


def hamper(pieces):
    # x, floor line and width of each product on a 1500 by 1000 sheet, back to front.
    row = [
        ('panam-kilangu-maavu', 60, 600, 800),
        ('panam-karkandu', 790, 690, 660),
        ('chukku-karupatti', 0, 850, 560),
        (pieces, 900, 945, 540),
        ('karupatti', 370, 960, 700),
    ]
    sheet = Image.new('RGBA', (1500, 1000))
    for what, x, floor, width in row:
        im = load(what) if isinstance(what, str) else what.crop(what.getbbox())
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        y = floor - im.height
        # A soft contact shadow on whatever already stands behind it.
        shade = Image.new('RGBA', sheet.size, (34, 16, 8, 0))
        a = Image.new('L', sheet.size)
        a.paste(im.getchannel('A').point(lambda v: int(v * .42)), (x, y - 6))
        a = ImageChops.multiply(a.filter(ImageFilter.GaussianBlur(16)), sheet.getchannel('A'))
        shade.putalpha(a)
        sheet.alpha_composite(shade)
        sheet.alpha_composite(im, (x, y))
    return sheet


if __name__ == '__main__':
    pieces = vattu_pieces()
    sizes = json.loads(SIZES.read_text())
    sizes['vattu-pieces'] = save('vattu-pieces', pieces)
    sizes['palm-hamper'] = save('palm-hamper', hamper(pieces))
    SIZES.write_text(json.dumps(dict(sorted(sizes.items())), indent=2) + '\n')
    print({k: sizes[k] for k in ('vattu-pieces', 'palm-hamper')})
