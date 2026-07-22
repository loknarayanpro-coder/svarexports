import urllib.request
import urllib.parse
import re

def search_and_download(query, filename):
    url = f'https://html.duckduckgo.com/html/?q={urllib.parse.quote(query)}'
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        images = re.findall(r'<img[^>]+src=[\"\']([^\"\']+)[\"\']', html)
        for img in images:
            if img.startswith('//'):
                img = 'https:' + img
            if 'external' in img or 'th.bing' in img or 'logo' in query.lower():
                print(f'Downloading {img} to {filename}')
                urllib.request.urlretrieve(img, filename)
                return True
    except Exception as e:
        print('Error:', e)
    return False

search_and_download('coir board logo', 'd:/ponnillllan/src/assets/coir_board.png')
search_and_download('msme logo', 'd:/ponnillllan/src/assets/msme.png')
