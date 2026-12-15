"""Apply the hand-reviewed image corrections across the whole website.

Every slot below was matched by eye to its label. Commons files are referenced by exact
title; local reassignments reuse existing photographs that genuinely show the labelled subject.
Run once: python scripts/apply_image_fixes.py
"""
from io import BytesIO
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json
import re
import shutil
import tempfile
import time
from html import unescape

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / 'public' / 'images'
UA = {'User-Agent': 'TheGreenPlanetNurseryWebsite/1.0 (image curation)'}

first = json.loads((ROOT / 'scripts' / 'candidates-first.json').read_text(encoding='utf-8'))
scenes = json.loads((ROOT / 'scripts' / 'candidates.json').read_text(encoding='utf-8'))
pick = {**first, **scenes}

# target slot -> Commons file title (with a short description used in the credits file)
COMMONS = {
    'plants/monstera-1': (pick['monstera-0'], 'Monstera deliciosa'),
    'plants/monstera-2': (pick['monstera-4'], 'Monstera deliciosa'),
    'plants/monstera-3': (pick['monstera-10'], 'Monstera deliciosa'),
    'plants/snake-1': (pick['snake-10'], 'Dracaena trifasciata (Snake Plant)'),
    'plants/snake-2': (pick['snake-1'], 'Dracaena trifasciata (Snake Plant)'),
    'plants/pothos-1': (pick['pothos-3'], 'Epipremnum aureum (Golden Pothos)'),
    'plants/pothos-2': (pick['pothos-1'], 'Epipremnum aureum (Golden Pothos)'),
    'plants/desert-rose-1': (pick['adenium-9'], 'Adenium obesum (Desert Rose)'),
    'plants/desert-rose-2': (pick['adenium-11'], 'Adenium obesum (Desert Rose)'),
    'plants/tulsi-1': (pick['tulsi-13'], 'Ocimum tenuiflorum (Holy Basil, Tulsi)'),
    'plants/tulsi-2': (pick['tulsi-14'], 'Ocimum tenuiflorum (Holy Basil, Tulsi)'),
    'plants/tomato-2': ("File:Solanum lycopersicum 'Small Red Cherry' (tomato), fruit (SaatPilot).jpg", 'Cherry tomato'),
    'categories/rare': (pick['adenium-9'], 'Adenium obesum (Desert Rose)'),
    'categories/outdoor': (pick['nursery-3'], 'Outdoor shrubs and trees in a nursery'),
    'categories/terrace': (pick['roof-garden-0'], 'Terrace garden with potted plants'),
    'hero/why-us': (pick['nursery-2'], 'Potted plants growing in a nursery'),
    'gallery/nursery': (pick['nursery-0'], 'Plant nursery greenhouse'),
    'gallery/flowering': (pick['flowerbed-12'], 'Flowering garden border'),
    'gallery/outdoor': (pick['flowerbed-5'], 'Outdoor garden planting'),
    'services/balcony': (pick['watering-1'], 'Balcony with flowering plants'),
    'services/terrace': (pick['roof-garden-0'], 'Terrace garden with potted plants'),
    'services/terrace-2': (pick['gardening-class-14'], 'Raised vegetable beds'),
    'services/plant-care': (pick['gardening-class-10'], 'Gardener tending plants'),
    'services/plant-care-2': (pick['watering-7'], 'Watering can'),
    'blog/terrace-guide': (pick['roof-garden-0'], 'Terrace garden with potted plants'),
    'blog/terrace-detail': (pick['gardening-class-14'], 'Raised vegetable beds'),
    'blog/balcony-plants': (pick['watering-1'], 'Balcony with flowering plants'),
    'blog/grow-vegetables': (pick['flowerbed-0'], 'Raised beds with vegetables'),
}

# target slot -> existing local slot whose photograph genuinely shows the labelled subject
LOCAL = {
    'hero/care-hero': 'blog/indoor-beginners',        # patterned leaves for "the language of plants"
    'hero/services-hero': 'services/home-garden-2',   # styled indoor plant shelf
    'hero/manifesto': 'services/terrace-2',           # layered tropical foliage
    'categories/indoor': 'services/plant-care-2',     # houseplants on an indoor cabinet
    'services/home-garden': 'services/home-garden-2', # indoor plant shelf setup
    'services/home-garden-2': 'hero/intro-main',      # trowel and potting soil
    'services/consultation': 'services/plant-care',   # plant shop advisor at work
    'services/consultation-2': 'services/plant-care-2',
    'services/beginner': 'hero/intro-detail',         # a young plant
    'services/beginner-2': 'blog/indoor-detail',      # pothos cutting in a jar
    'blog/indoor-beginners': 'services/plant-care-2', # easy houseplants indoors
    'blog/care-tips': 'hero/intro-main',              # soil and trowel
    'blog/fruit-plants': 'plants/lemon-1',            # lemon fruit on the plant
    'gallery/setup': 'services/home-garden-2',        # layered plant shelf
    'gallery/tomatoes': 'blog/grow-vegetables',       # ripe tomatoes on the vine
}

KEPT_CREDITS = [
    ('plants/bougainvillea-1', 'Bougainvillea glabra', 'File:At Paranapiacaba 2023 431.jpg'),
    ('plants/bougainvillea-2', 'Bougainvillea glabra', 'File:Bougainvillea (Bougainvillea Glabra) in Athens on May 4, 2023.jpg'),
    ('plants/areca-1', 'Dypsis lutescens (Areca Palm)', 'File:Dypsis lutescens (Family Arecaceae) - leaves.jpg'),
    ('plants/areca-2', 'Dypsis lutescens (Areca Palm)', 'File:Dypsis lutescens (Family Arecaceae) - leaves close-up.jpg'),
    ('plants/lemon-1', 'Citrus limon', 'File:Citrus × limon in Jardin des Plantes de Toulouse 02.jpg'),
    ('plants/tomato-1', 'Cherry tomato', 'File:2018-04-10 Cherry tomato plant, (Solanum lycopersicum var. cerasiforme), Northrepps, Cromer.JPG'),
    ('plants/rubber-1', 'Ficus elastica (Rubber Plant)', 'File:Ficus elastica (rubber plant).jpg'),
    ('plants/rubber-2', 'Ficus elastica (Rubber Plant)', 'File:Ficus elastica - Ботаничка градина Скопје (3).jpg'),
]


def api(params):
    url = 'https://commons.wikimedia.org/w/api.php?' + urlencode(params)
    for attempt in range(4):
        try:
            with urlopen(Request(url, headers=UA), timeout=90) as response:
                return json.loads(response.read().decode())
        except Exception:
            time.sleep(2 + attempt * 2)
    raise RuntimeError('Commons API unavailable')


def info_for(titles):
    result = {}
    titles = list(dict.fromkeys(titles))
    for start in range(0, len(titles), 40):
        batch = titles[start:start + 40]
        data = api({'action': 'query', 'format': 'json', 'formatversion': '2', 'titles': '|'.join(batch),
                    'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': '1400'})
        normalized = {n['to']: n['from'] for n in data.get('query', {}).get('normalized', [])}
        for page in data['query']['pages']:
            title = normalized.get(page['title'], page['title'])
            if 'imageinfo' not in page:
                raise RuntimeError(f'Missing Commons file: {title}')
            result[title] = page['imageinfo'][0]
    return result


def download(url):
    for attempt in range(4):
        try:
            with urlopen(Request(url, headers=UA), timeout=120) as response:
                return response.read()
        except Exception:
            time.sleep(2 + attempt * 2)
    raise RuntimeError(f'Download failed: {url}')


def save_variants(data, slot):
    with Image.open(BytesIO(data)) as opened:
        image = ImageOps.exif_transpose(opened).convert('RGB')
    target = IMG / slot
    target.parent.mkdir(parents=True, exist_ok=True)
    for suffix, maximum, quality in [('', 1400, 72), ('-md', 850, 69), ('-sm', 480, 66)]:
        variant = image.copy()
        variant.thumbnail((maximum, maximum), Image.Resampling.LANCZOS)
        variant.save(target.parent / f'{target.name}{suffix}.webp', 'WEBP', quality=quality, method=6, optimize=True)


def clean(value):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', unescape(value or ''))).strip()


# 1. Snapshot local sources first so reassignments never read an already-overwritten slot.
snapshot = Path(tempfile.mkdtemp())
for source in set(LOCAL.values()):
    for suffix in ['', '-md', '-sm']:
        shutil.copyfile(IMG / f'{source}{suffix}.webp', snapshot / f"{source.replace('/', '__')}{suffix}.webp")

# 2. Download Commons replacements.
infos = info_for([title for title, _ in COMMONS.values()] + [title for _, _, title in KEPT_CREDITS])
for slot, (title, _) in COMMONS.items():
    save_variants(download(infos[title].get('thumburl') or infos[title]['url']), slot)
    print('commons', slot)

# 3. Apply local reassignments from the snapshot.
for target, source in LOCAL.items():
    (IMG / target).parent.mkdir(parents=True, exist_ok=True)
    for suffix in ['', '-md', '-sm']:
        shutil.copyfile(snapshot / f"{source.replace('/', '__')}{suffix}.webp", IMG / f'{target}{suffix}.webp')
    print('local  ', target, '<-', source)
shutil.rmtree(snapshot)

# 4. Remove the old mislabelled packaging image so it cannot be reused by mistake.
for suffix in ['', '-md', '-sm']:
    (IMG / f'gallery/packaging{suffix}.webp').unlink(missing_ok=True)

# 5. Write a complete attribution record for every Commons image now on the site.
lines = ['# Wikimedia Commons image credits', '',
         'These photographs come from Wikimedia Commons. They were resized and converted to WebP without altering the subject.',
         'Each source page holds the authoritative author and licence record.', '']
entries = [(slot, description, title) for slot, (title, description) in COMMONS.items()] + KEPT_CREDITS
for slot, description, title in sorted(entries):
    info = infos[title]
    meta = info.get('extmetadata', {})
    lines += [f'## public/images/{slot}.webp',
              f'- Subject: {description}',
              f'- File: {title}',
              f'- Source: {info.get("descriptionurl", "")}',
              f'- Creator: {clean(meta.get("Artist", {}).get("value", "Wikimedia Commons contributor"))}',
              f'- Licence: [{clean(meta.get("LicenseShortName", {}).get("value", "See source page"))}]({clean(meta.get("LicenseUrl", {}).get("value", info.get("descriptionurl", "")))})',
              '']
(ROOT / 'VERIFIED_PLANT_IMAGE_CREDITS.md').write_text('\n'.join(lines), encoding='utf-8')
print('Image corrections applied.')
