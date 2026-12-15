"""Render a labelled contact sheet of image slots for visual review."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / 'public' / 'images'

GROUPS = {
    'hero': ['hero/hero-main', 'hero/intro-main', 'hero/intro-detail', 'hero/why-us', 'hero/plants-hero', 'hero/services-hero', 'hero/care-hero', 'hero/about-hero', 'hero/about-story', 'hero/manifesto', 'hero/contact-hero', 'og-cover'],
    'categories': ['categories/indoor', 'categories/outdoor', 'categories/flowering', 'categories/fruit', 'categories/vegetables', 'categories/terrace', 'categories/ornamental', 'categories/rare'],
    'services': ['services/home-garden', 'services/home-garden-2', 'services/balcony', 'services/balcony-2', 'services/terrace', 'services/terrace-2', 'services/consultation', 'services/consultation-2', 'services/beginner', 'services/beginner-2', 'services/plant-care', 'services/plant-care-2'],
    'blog': ['blog/indoor-beginners', 'blog/indoor-detail', 'blog/terrace-guide', 'blog/terrace-detail', 'blog/balcony-plants', 'blog/fruit-plants', 'blog/care-tips', 'blog/grow-vegetables'],
    'gallery': ['gallery/nursery', 'gallery/indoor', 'gallery/flowering', 'gallery/outdoor', 'gallery/fruit', 'gallery/tomatoes', 'gallery/setup', 'gallery/customer-1', 'gallery/customer-2', 'gallery/customer-3'],
    'plants': ['plants/monstera-1', 'plants/monstera-2', 'plants/monstera-3', 'plants/snake-1', 'plants/snake-2', 'plants/bougainvillea-1', 'plants/bougainvillea-2', 'plants/areca-1', 'plants/areca-2', 'plants/lemon-1', 'plants/lemon-2', 'plants/tomato-1', 'plants/tomato-2', 'plants/pothos-1', 'plants/pothos-2', 'plants/desert-rose-1', 'plants/desert-rose-2', 'plants/rubber-1', 'plants/rubber-2', 'plants/tulsi-1', 'plants/tulsi-2'],
}

group = sys.argv[1]
slots = GROUPS[group]
cols, tw, th = 4, 300, 240
rows = (len(slots) + cols - 1) // cols
sheet = Image.new('RGB', (cols * tw, rows * (th + 34)), '#f7f5ec')
draw = ImageDraw.Draw(sheet)
font = ImageFont.load_default(size=17)
for i, slot in enumerate(slots):
    path = IMG / f'{slot}-sm.webp'
    if not path.exists():
        path = IMG / f'{slot}.webp'
    with Image.open(path) as im:
        tile = ImageOps.fit(im.convert('RGB'), (tw - 6, th), method=Image.Resampling.LANCZOS)
    x, y = (i % cols) * tw, (i // cols) * (th + 34)
    sheet.paste(tile, (x + 3, y))
    draw.text((x + 8, y + th + 7), slot, fill='#173f2b', font=font)
out = ROOT / 'scripts' / f'audit-{group}.jpg'
sheet.save(out, 'JPEG', quality=82)
print(out)

