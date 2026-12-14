"""Create lightweight website logo and favicon files from the supplied master PNG."""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
source = ROOT / 'public' / 'images' / 'green-planet-logo.png'
logo_dir = ROOT / 'public' / 'images' / 'logo'
logo_dir.mkdir(parents=True, exist_ok=True)

with Image.open(source) as original:
    image = ImageOps.exif_transpose(original).convert('RGB')

    logo = image.copy()
    logo.thumbnail((512, 512), Image.Resampling.LANCZOS)
    logo.save(logo_dir / 'green-planet-logo.webp', 'WEBP', quality=84, method=6)

    for suffix, size in [('-sm', 160), ('-md', 320)]:
        variant = image.copy()
        variant.thumbnail((size, size), Image.Resampling.LANCZOS)
        variant.save(logo_dir / f'green-planet-logo{suffix}.webp', 'WEBP', quality=82, method=6)

    favicon = image.copy()
    favicon.thumbnail((96, 96), Image.Resampling.LANCZOS)
    favicon.save(ROOT / 'public' / 'favicon.png', 'PNG', optimize=True)

print('Prepared responsive logo and favicon assets.')
