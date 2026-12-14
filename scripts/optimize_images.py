"""Optimize local WebP files and create responsive variants.

Run after fetch_images.py whenever source photography changes.
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMAGE_ROOT = ROOT / 'public' / 'images'

sources = [path for path in IMAGE_ROOT.rglob('*.webp') if not path.stem.endswith(('-sm', '-md'))]
for path in sources:
    with Image.open(path) as source:
        image = ImageOps.exif_transpose(source).convert('RGB')
        full = image.copy()
        full.thumbnail((1400, 1400), Image.Resampling.LANCZOS)
        full.save(path, 'WEBP', quality=68, method=6, optimize=True)
        for suffix, maximum, quality in [('-md', 850, 66), ('-sm', 480, 64)]:
            variant = image.copy()
            variant.thumbnail((maximum, maximum), Image.Resampling.LANCZOS)
            target = path.with_name(f'{path.stem}{suffix}.webp')
            variant.save(target, 'WEBP', quality=quality, method=6, optimize=True)
    print(path.relative_to(IMAGE_ROOT))

print(f'Optimized {len(sources)} images and created responsive variants.')
