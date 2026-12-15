"""Replace catalogue images with species-specific Wikimedia Commons photography.

Images are selected from taxonomically named Commons categories where available.
A source and licence record is written to VERIFIED_PLANT_IMAGE_CREDITS.md.
"""
from __future__ import annotations

from html import unescape
from io import BytesIO
from pathlib import Path
import json
import re
import shutil
import time
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PLANT_DIR = ROOT / 'public' / 'images' / 'plants'
CATEGORY_DIR = ROOT / 'public' / 'images' / 'categories'
API = 'https://commons.wikimedia.org/w/api.php'
USER_AGENT = 'TheGreenPlanetNurseryWebsite/1.0 (catalogue image curation)'

PLANTS = [
    {'name': 'Monstera Deliciosa', 'scientific': 'Monstera deliciosa', 'category': 'Monstera deliciosa', 'files': ['monstera-1', 'monstera-2', 'monstera-3'], 'preferred': ['File:Fruit Salad Plant (Monstera deliciosa).jpg', 'File:Monstera deliciosa 21zz.jpg', 'File:Monstera deliciosa 22zz.jpg']},
    {'name': 'Snake Plant', 'scientific': 'Dracaena trifasciata', 'category': 'Dracaena trifasciata', 'files': ['snake-1', 'snake-2']},
    {'name': 'Bougainvillea', 'scientific': 'Bougainvillea glabra', 'category': 'Bougainvillea glabra', 'files': ['bougainvillea-1', 'bougainvillea-2']},
    {'name': 'Areca Palm', 'scientific': 'Dypsis lutescens', 'category': 'Dypsis lutescens', 'files': ['areca-1', 'areca-2']},
    {'name': 'Lemon Plant', 'scientific': 'Citrus limon', 'category': 'Citrus limon', 'files': ['lemon-1', 'lemon-2']},
    {'name': 'Cherry Tomato', 'scientific': 'Solanum lycopersicum var. cerasiforme', 'category': 'Cherry tomatoes', 'files': ['tomato-1', 'tomato-2'], 'preferred': ["File:Solanum lycopersicum 'Small Red Cherry' (tomato), fruit (SaatPilot).jpg", "File:Solanum lycopersicum 'Small Red Cherry' (tomato), fruit, close-up (SaatPilot).jpg"]},
    {'name': 'Golden Pothos', 'scientific': 'Epipremnum aureum', 'category': 'Epipremnum aureum', 'files': ['pothos-1', 'pothos-2']},
    {'name': 'Desert Rose', 'scientific': 'Adenium obesum', 'category': 'Adenium obesum', 'files': ['desert-rose-1', 'desert-rose-2'], 'preferred': ['File:Adenium obesum 02.JPG', 'File:Adenium obesum flowers in Thailand.jpg']},
    {'name': 'Rubber Plant', 'scientific': 'Ficus elastica', 'category': 'Ficus elastica', 'files': ['rubber-1', 'rubber-2']},
    {'name': 'Holy Basil · Tulsi', 'scientific': 'Ocimum tenuiflorum', 'category': 'Ocimum tenuiflorum', 'files': ['tulsi-1', 'tulsi-2'], 'preferred': ['File:Tulsi or tulasi plant (Ocimum tenuiflorum) in West Bengal.jpg', 'File:Holy Basil edit2.jpg']},
]

EXCLUDED_WORDS = {
    'map', 'distribution', 'range', 'herbarium', 'specimen', 'illustration', 'drawing',
    'stamp', 'coin', 'logo', 'icon', 'diagram', 'microscope', 'pollen', 'seedling chart',
}


def api_json(params: dict) -> dict:
    url = f'{API}?{urlencode(params)}'
    request = Request(url, headers={'User-Agent': USER_AGENT})
    last_error = None
    for attempt in range(4):
        try:
            with urlopen(request, timeout=90) as response:
                return json.loads(response.read().decode('utf-8'))
        except Exception as error:
            last_error = error
            time.sleep(2 + attempt * 2)
    raise RuntimeError(f'Commons request failed: {last_error}')


def commons_candidates(category: str, scientific: str, needed: int) -> list[dict]:
    params = {
        'action': 'query', 'format': 'json', 'formatversion': '2',
        'generator': 'categorymembers', 'gcmtitle': f'Category:{category}',
        'gcmtype': 'file', 'gcmlimit': '50', 'prop': 'imageinfo',
        'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': '1400',
    }
    pages = api_json(params).get('query', {}).get('pages', [])
    candidates = filter_candidates(pages)
    if len(candidates) >= needed:
        return candidates

    search_params = {
        'action': 'query', 'format': 'json', 'formatversion': '2',
        'generator': 'search', 'gsrsearch': f'"{scientific}" plant filetype:bitmap',
        'gsrnamespace': '6', 'gsrlimit': '30', 'prop': 'imageinfo',
        'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': '1400',
    }
    search_pages = api_json(search_params).get('query', {}).get('pages', [])
    seen = {item['title'] for item in candidates}
    candidates.extend(item for item in filter_candidates(search_pages) if item['title'] not in seen)
    return candidates


def filter_candidates(pages: list[dict]) -> list[dict]:
    results = []
    for page in pages:
        info_list = page.get('imageinfo') or []
        if not info_list:
            continue
        info = info_list[0]
        mime = info.get('mime', '')
        title = page.get('title', '')
        lowered = title.lower()
        width, height = info.get('width', 0), info.get('height', 0)
        if mime not in {'image/jpeg', 'image/png', 'image/webp'}:
            continue
        if width < 700 or height < 700:
            continue
        if any(word in lowered for word in EXCLUDED_WORDS):
            continue
        ratio = width / height if height else 0
        if not .48 <= ratio <= 2.1:
            continue
        results.append({**info, 'title': title, 'area': width * height})
    results.sort(key=lambda item: item['area'], reverse=True)
    return results


def download_bytes(url: str) -> bytes:
    request = Request(url, headers={'User-Agent': USER_AGENT})
    with urlopen(request, timeout=120) as response:
        return response.read()


def save_variants(data: bytes, basename: str) -> None:
    with Image.open(BytesIO(data)) as opened:
        image = ImageOps.exif_transpose(opened).convert('RGB')
    for suffix, maximum, quality in [('', 1400, 72), ('-md', 850, 69), ('-sm', 480, 66)]:
        variant = image.copy()
        variant.thumbnail((maximum, maximum), Image.Resampling.LANCZOS)
        variant.save(PLANT_DIR / f'{basename}{suffix}.webp', 'WEBP', quality=quality, method=6, optimize=True)


def clean_html(value: str) -> str:
    text = re.sub(r'<[^>]+>', '', unescape(value or ''))
    return re.sub(r'\s+', ' ', text).strip()


def metadata_value(info: dict, key: str, fallback: str = '') -> str:
    return clean_html(info.get('extmetadata', {}).get(key, {}).get('value', fallback))


def copy_category(source_basename: str, category_basename: str) -> None:
    for suffix in ['', '-md', '-sm']:
        shutil.copyfile(PLANT_DIR / f'{source_basename}{suffix}.webp', CATEGORY_DIR / f'{category_basename}{suffix}.webp')


PLANT_DIR.mkdir(parents=True, exist_ok=True)
CATEGORY_DIR.mkdir(parents=True, exist_ok=True)
credits = []
selected_images = []
used_titles = set()

for plant in PLANTS:
    candidates = commons_candidates(plant['category'], plant['scientific'], len(plant['files']))
    available = [item for item in candidates if item['title'] not in used_titles]
    if len(available) < len(plant['files']):
        raise RuntimeError(f"Not enough verified images found for {plant['name']}: {len(available)}")

    print(f"{plant['name']} ({plant['scientific']})")
    for basename, info in zip(plant['files'], available):
        image_url = info.get('thumburl') or info['url']
        data = download_bytes(image_url)
        save_variants(data, basename)
        used_titles.add(info['title'])
        selected_images.append((plant['name'], PLANT_DIR / f'{basename}-sm.webp'))
        credits.append({
            'plant': plant['name'], 'scientific': plant['scientific'], 'title': info['title'],
            'page': info.get('descriptionurl', ''), 'artist': metadata_value(info, 'Artist', 'Wikimedia Commons contributor'),
            'license': metadata_value(info, 'LicenseShortName', 'See source page'),
            'license_url': metadata_value(info, 'LicenseUrl', info.get('descriptionurl', '')),
        })
        print(f"  {basename}: {info['title']}")

# Reuse verified catalogue photography for accurately labelled collection cards.
category_images = {
    'indoor': 'monstera-1', 'outdoor': 'bougainvillea-2', 'flowering': 'bougainvillea-1',
    'fruit': 'lemon-1', 'vegetables': 'tomato-1', 'terrace': 'tulsi-1',
    'ornamental': 'areca-1', 'rare': 'desert-rose-1',
}
for category_name, source_name in category_images.items():
    copy_category(source_name, category_name)

credit_lines = [
    '# Verified plant image credits', '',
    'Catalogue photographs are sourced from taxonomically named Wikimedia Commons categories or exact scientific-name searches. ',
    'Each source page contains the authoritative author and licence record. Images were resized and converted to WebP; the botanical subject was not altered.', '',
]
for item in credits:
    credit_lines.extend([
        f"## {item['plant']} — *{item['scientific']}*",
        f"- File: {item['title']}",
        f"- Source: {item['page']}",
        f"- Creator: {item['artist']}",
        f"- Licence: [{item['license']}]({item['license_url']})",
        '',
    ])
(ROOT / 'VERIFIED_PLANT_IMAGE_CREDITS.md').write_text('\n'.join(credit_lines), encoding='utf-8')

# Build a review sheet showing the primary card image for every named product.
thumb_w, thumb_h = 300, 300
sheet = Image.new('RGB', (thumb_w * 5, (thumb_h + 45) * 2), '#f7f5ec')
draw = ImageDraw.Draw(sheet)
font = ImageFont.load_default(size=18)
primary_names = {plant['files'][0]: plant['name'] for plant in PLANTS}
for index, plant in enumerate(PLANTS):
    path = PLANT_DIR / f"{plant['files'][0]}-sm.webp"
    with Image.open(path) as opened:
        image = ImageOps.fit(opened.convert('RGB'), (thumb_w, thumb_h), method=Image.Resampling.LANCZOS)
    x, y = (index % 5) * thumb_w, (index // 5) * (thumb_h + 45)
    sheet.paste(image, (x, y))
    draw.text((x + 10, y + thumb_h + 10), plant['name'], fill='#173f2b', font=font)
sheet.save(ROOT / 'scripts' / 'verified-plant-contact-sheet.jpg', 'JPEG', quality=88)

print('Verified catalogue images, category images, credits, and review sheet are ready.')
