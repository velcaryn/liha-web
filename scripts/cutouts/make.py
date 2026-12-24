#!/usr/bin/env python3
"""Cut a product out of its studio photo, for the colour tiles.

    python3 scripts/cutouts/make.py <slug>            one product
    python3 scripts/cutouts/make.py --all             every product with a cut-out
    python3 scripts/cutouts/make.py <slug> <photo>    a photo that is not images/<slug>.webp

Reads public/images/<slug>.webp, writes public/images/cutouts/<slug>-240, -560
and -900.webp, and records the size in src/config/cutouts.json, which is how
the page knows the cut-out exists. A product without one still works: its tile
shows the plain photo.

macOS 14 or later (lift.swift asks Apple's own subject detection for the
outline). Needs: pip3 install pillow numpy
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
PHOTOS = ROOT / 'public/images'
OUT = PHOTOS / 'cutouts'
SIZES = ROOT / 'src/config/cutouts.json'
WIDTHS = {900: 80, 560: 80, 240: 78}  # longest side: WebP quality

# What a photo needed beyond the defaults.
# chroma: also keep anything this colourful, for small loose pieces the outline misses.
# heal: boxes (left, top, right, bottom) in the photo to paint over from their edges.
SPECIAL = {
    'diwali-collage': {'chroma': 0.17},
    'karupatti': {'heal': [(195, 490, 213, 508)]},  # a square of purple noise in the file itself
}


def box(x, r):
    p = np.pad(x, ((r + 1, r), (r + 1, r)), mode='edge').cumsum(0).cumsum(1)
    s = 2 * r + 1
    h, w = x.shape
    return (p[s:s + h, s:s + w] - p[:h, s:s + w] - p[s:s + h, :w] + p[:h, :w]) / (s * s)


def guided(guide, p, r, eps):
    """Guided filter: moves the mask's edge onto the photo's own edge."""
    mean_g, mean_p = box(guide, r), box(p, r)
    cov = box(guide * p, r) - mean_g * mean_p
    a = cov / (box(guide * guide, r) - mean_g * mean_g + eps)
    b = mean_p - a * mean_g
    return box(a, r) * guide + box(b, r)


def grey(a, blur=0, low=0, high=0):
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8'))
    if low:
        im = im.filter(ImageFilter.MinFilter(low))
    if high:
        im = im.filter(ImageFilter.MaxFilter(high))
    if blur:
        im = im.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(im).astype(float) / 255


def heal(photo, boxes):
    for left, top, right, bottom in boxes:
        h, w = bottom - top, right - left
        y, x = np.mgrid[0:h, 0:w]
        fx, fy = (x + 1) / (w + 1), (y + 1) / (h + 1)
        row = photo[top:bottom, left - 1][:, None] * (1 - fx[..., None]) + photo[top:bottom, right][:, None] * fx[..., None]
        col = photo[top - 1, left:right][None] * (1 - fy[..., None]) + photo[bottom, left:right][None] * fy[..., None]
        near_x, near_y = np.minimum(fx, 1 - fx), np.minimum(fy, 1 - fy)
        t = (near_y / (near_x + near_y))[..., None]
        photo[top:bottom, left:right] = row * t + col * (1 - t)


def cut(photo_path, mask_path, shrink=0.12, shade=0.90, chroma=0, heal_boxes=()):
    photo = np.asarray(Image.open(photo_path).convert('RGB')).astype(np.float64) / 255
    heal(photo, heal_boxes)
    size = photo.shape[1], photo.shape[0]
    found = np.asarray(Image.open(mask_path).convert('RGBA').resize(size)).astype(np.float64)[..., 3] / 255
    light = photo @ np.array([.2126, .7152, .0722])

    g = np.mean([guided(photo[..., c], found, 5, 6e-4) for c in range(3)], axis=0)
    lo, hi = .5 - .275 * (1 - shrink) + shrink * .5, .775 + shrink * .5
    alpha = np.clip((g - lo) / (hi - lo), 0, 1)
    alpha = alpha * alpha * (3 - 2 * alpha)
    alpha = np.maximum(alpha, grey(found, low=9) > .98)
    if chroma:
        colourful = np.clip((photo.max(2) - photo.min(2) - chroma) / .10, 0, 1)
        im = Image.fromarray((colourful * 255).astype('uint8')).filter(ImageFilter.MedianFilter(5))
        alpha = np.maximum(alpha, np.asarray(im.filter(ImageFilter.GaussianBlur(.7))).astype(float) / 255)

    # Take the white studio back out of the edge pixels.
    w = 1 - grey(found, high=9)
    seen = box(w, 24)
    ground = np.dstack([box(photo[..., c] * w, 24) / np.maximum(seen, 1e-3) for c in range(3)])
    ground = np.where(seen[..., None] > .02, ground, .96)
    a3 = alpha[..., None]
    subject = np.clip(np.where(a3 > .04, (photo - (1 - a3) * ground) / np.maximum(a3, .04), photo), 0, 1)

    # Keep the real shadow under the product, as soft brown ink.
    shadow = grey(np.clip((shade - light) / shade, 0, 1), blur=2.5)
    shadow = np.clip(shadow * 1.2, 0, .6) * np.clip(box(box(alpha, 30), 24) * 3.4, 0, 1)
    total = alpha + shadow * (1 - alpha)
    ink = np.array([0x22, 0x10, 0x08]) / 255
    colour = (subject * a3 + ink * (shadow * (1 - alpha))[..., None]) / np.maximum(total, 1e-4)[..., None]
    colour = np.where(total[..., None] > 1e-4, colour, 0)

    im = Image.fromarray((np.dstack([np.clip(colour, 0, 1), total]) * 255 + .5).astype('uint8'))
    b1 = Image.fromarray(((alpha > .08) * 255).astype('uint8')).getbbox()
    b2 = Image.fromarray(((total > .05) * 255).astype('uint8')).getbbox()
    return im.crop((min(b1[0], b2[0]), max(0, b1[1] - 2), max(b1[2], b2[2]), max(b1[3], b2[3])))


def make(slug, photo=None):
    photo = Path(photo) if photo else PHOTOS / f'{slug}.webp'
    how = SPECIAL.get(slug, {})
    with tempfile.TemporaryDirectory() as tmp:
        mask = Path(tmp) / 'mask.png'
        said = subprocess.run(['swift', str(Path(__file__).with_name('lift.swift')), str(photo), str(mask)],
                              capture_output=True, text=True)
        if not mask.exists():
            sys.exit(f'{slug}: no outline found. {said.stdout}{said.stderr}')
        full = cut(photo, mask, chroma=how.get('chroma', 0), heal_boxes=how.get('heal', ()))
    OUT.mkdir(parents=True, exist_ok=True)
    for longest, quality in WIDTHS.items():
        im = full.copy()
        if max(im.size) > longest:
            im.thumbnail((longest, longest), Image.LANCZOS)
        if longest == 900:
            size = im.size
        im.save(OUT / f'{slug}-{longest}.webp', 'WEBP', quality=quality, method=6, alpha_quality=88)
    return size


if __name__ == '__main__':
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    sizes = json.loads(SIZES.read_text()) if SIZES.exists() else {}
    for slug in (sorted(sizes) if args[0] == '--all' else [args[0]]):
        sizes[slug] = list(make(slug, args[1] if len(args) > 1 else None))
        print(slug, sizes[slug])
    SIZES.write_text(json.dumps(dict(sorted(sizes.items())), indent=2) + '\n')
