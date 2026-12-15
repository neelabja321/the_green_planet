"""Pull images from curated Wikimedia Commons categories into numbered review sheets.

Usage: python scripts/commons_candidates.py
Writes scripts/candidates.json and scripts/cand-<n>.jpg sheets (one source per sheet).
"""
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json
import time

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
UA = {'User-Agent': 'TheGreenPlanetNurseryWebsite/1.0 (image curation)'}
PER_SOURCE = 15

# (label, kind, value) — kind is 'cat' for a Commons category or 'search' for a search query.
import sys

ALL_SOURCES = {
    'first': [
        ('monstera', 'cat', 'Monstera deliciosa'),
        ('pothos', 'cat', 'Epipremnum aureum'),
        ('adenium', 'cat', 'Adenium obesum'),
        ('cherry-tomato', 'cat', 'Cherry tomatoes'),
        ('tulsi', 'cat', 'Ocimum tenuiflorum'),
        ('snake', 'cat', 'Dracaena trifasciata'),
        ('roof-garden', 'cat', 'Roof gardens'),
        ('houseplants', 'cat', 'Houseplants'),
    ],
    'scenes': [
        ('balcony', 'search', 'balcony flowers'),
        ('balcony-plants', 'search', 'balcony potted plants'),
        ('watering', 'search', 'watering can'),
        ('nursery', 'search', 'plant nursery'),
        ('garden-centre', 'search', 'garden centre plants'),
        ('potting', 'search', 'potting soil'),
        ('gardening-class', 'search', 'gardening workshop'),
        ('kitchen-garden', 'search', 'kitchen garden'),
        ('flowerbed', 'search', 'flower bed'),
        ('terrace-garden', 'search', 'terrace garden'),
        ('pruning', 'search', 'pruning shears plant'),
        ('plant-delivery', 'search', 'plants cardboard box'),
    ],
}
SOURCES = ALL_SOURCES[sys.argv[1] if len(sys.argv) > 1 else 'first']


def api(params):
    url = 'https://commons.wikimedia.org/w/api.php?' + urlencode(params)
    for attempt in range(4):
        try:
            with urlopen(Request(url, headers=UA), timeout=90) as response:
                return json.loads(response.read().decode())
        except Exception:
            time.sleep(2 + attempt * 2)
    return {}


def collect(source):
    label, kind, value = source
    params = {'action': 'query', 'format': 'json', 'formatversion': '2', 'prop': 'imageinfo',
              'iiprop': 'url|size|mime', 'iiurlwidth': '360'}
    if kind == 'cat':
        params.update({'generator': 'categorymembers', 'gcmtitle': f'Category:{value}', 'gcmtype': 'file', 'gcmlimit': '80'})
    else:
        params.update({'generator': 'search', 'gsrsearch': f'{value} filetype:bitmap', 'gsrnamespace': '6', 'gsrlimit': '40'})
    pages = api(params).get('query', {}).get('pages', [])
    results = []
    for page in pages:
        info = (page.get('imageinfo') or [{}])[0]
        if info.get('mime') not in {'image/jpeg', 'image/png', 'image/webp'}:
            continue
        if info.get('width', 0) < 1000 or info.get('height', 0) < 750:
            continue
        results.append({'title': page['title'], 'thumb': info.get('thumburl')})
        if len(results) == PER_SOURCE:
            break
    return results


def fetch_thumb(url):
    for attempt in range(3):
        try:
            with urlopen(Request(url, headers=UA), timeout=60) as response:
                return Image.open(BytesIO(response.read())).convert('RGB')
        except Exception:
            time.sleep(1 + attempt)
    return Image.new('RGB', (200, 200), '#cccccc')


with ThreadPoolExecutor(max_workers=4) as pool:
    all_results = list(pool.map(collect, SOURCES))

catalogue = {}
font = ImageFont.load_default(size=16)
tw, th, cols = 240, 180, 5
for index, (source, items) in enumerate(zip(SOURCES, all_results)):
    rows = max(1, (len(items) + cols - 1) // cols)
    sheet = Image.new('RGB', (cols * tw, 30 + rows * (th + 26)), '#f7f5ec')
    draw = ImageDraw.Draw(sheet)
    draw.text((6, 7), f'{source[0]} ({source[2]}) — {len(items)} images', fill='#b03a1a', font=font)
    with ThreadPoolExecutor(max_workers=6) as pool:
        thumbs = list(pool.map(lambda item: fetch_thumb(item['thumb']), items))
    for i, (item, image) in enumerate(zip(items, thumbs)):
        key = f'{source[0]}-{i}'
        catalogue[key] = item['title']
        tile = ImageOps.fit(image, (tw - 4, th), method=Image.Resampling.LANCZOS)
        x, y = (i % cols) * tw, 30 + (i // cols) * (th + 26)
        sheet.paste(tile, (x + 2, y))
        draw.text((x + 6, y + th + 4), key, fill='#173f2b', font=font)
    sheet.save(ROOT / 'scripts' / f'cand-{index}.jpg', 'JPEG', quality=80)
    print(index, source[0], len(items))

(ROOT / 'scripts' / 'candidates.json').write_text(json.dumps(catalogue, indent=1, ensure_ascii=False), encoding='utf-8')
print(f'Rendered {len(catalogue)} candidates.')
