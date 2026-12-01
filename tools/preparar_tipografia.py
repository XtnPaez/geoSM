"""Descarga Montserrat variable WOFF2 y licencia para uso local. Python 3 estándar."""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlparse
import re

DEST = Path(__file__).resolve().parents[1] / 'site/assets/vendor/montserrat'
CSS_URL = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400..800&display=swap'
LICENSE_URL = 'https://raw.githubusercontent.com/google/fonts/main/ofl/montserrat/OFL.txt'
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

def fetch(url):
    with urlopen(Request(url, headers={'User-Agent': UA}), timeout=45) as response:
        return response.read()

def main():
    css = fetch(CSS_URL).decode('utf-8')
    urls = list(dict.fromkeys(re.findall(r'url\((https://fonts\.gstatic\.com/[^)]+\.woff2)\)', css)))
    if not urls or not re.search(r'font-weight:\s*400\s+800\s*;', css):
        raise RuntimeError('No se recibió la fuente variable WOFF2 esperada.')
    if len(re.findall(r'url\(', css)) != len(re.findall(r'url\(https://fonts\.gstatic\.com/[^)]+\.woff2\)', css)):
        raise RuntimeError('La respuesta contiene URLs inesperadas.')
    files = {}
    for i, url in enumerate(urls, 1):
        name = f'montserrat-{i}.woff2'
        data = fetch(url)
        if data[:4] != b'wOF2':
            raise RuntimeError('Archivo WOFF2 inválido.')
        files[name] = data
        css = css.replace(url, './' + name)
    license_data = fetch(LICENSE_URL)
    if b'SIL OPEN FONT LICENSE' not in license_data:
        raise RuntimeError('No se recibió la licencia esperada.')
    DEST.mkdir(parents=True, exist_ok=True)
    for name, data in files.items():
        (DEST / name).write_bytes(data)
    (DEST / 'OFL.txt').write_bytes(license_data)
    (DEST / 'montserrat.css').write_text(css, encoding='utf-8')
    print('Montserrat instalada localmente. Incorporar estos archivos a Git al publicar.')

if __name__ == '__main__':
    main()
