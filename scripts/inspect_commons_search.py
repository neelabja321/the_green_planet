from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json

queries = ['Adenium obesum flower', 'cherry tomato fruit plant', 'Monstera deliciosa leaf', 'Ocimum tenuiflorum plant']
for query in queries:
    params = {'action':'query','format':'json','formatversion':'2','generator':'search','gsrsearch':f'{query} filetype:bitmap','gsrnamespace':'6','gsrlimit':'15','prop':'imageinfo','iiprop':'url|size|mime','iiurlwidth':'900'}
    url = 'https://commons.wikimedia.org/w/api.php?' + urlencode(params)
    with urlopen(Request(url, headers={'User-Agent':'TheGreenPlanetNurseryWebsite/1.0'}), timeout=90) as response:
        pages = json.loads(response.read().decode())['query']['pages']
    print(f'\n{query}')
    for index, page in enumerate(pages, 1):
        info = (page.get('imageinfo') or [{}])[0]
        print(index, page['title'], info.get('thumburl',''))
