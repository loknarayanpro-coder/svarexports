import urllib.request
import re

url = 'https://www.svarexports.com/'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode()
    images = re.findall(r'<img[^>]+src=[\"\']([^\"\']+)[\"\']', html)
    for img in images:
        if 'coir' in img.lower() or 'msme' in img.lower():
            if not img.startswith('http'):
                img = 'https://www.svarexports.com/' + img
            filename = img.split('/')[-1]
            print(f'Downloading {img} to src/assets/{filename}')
            urllib.request.urlretrieve(img, f'd:/ponnillllan/src/assets/{filename}')
except Exception as e:
    print('Error:', e)
