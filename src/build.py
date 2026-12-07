"""Build index.html from src/. Usage:
   python3 src/build.py            -> writes ./index.html (production, uses images/)
   python3 src/build.py --preview  -> also writes dist/preview.html (single file, images embedded)
"""
import re, sys, base64, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
T = (R/'src/template.html').read_text(encoding='utf-8')
T = T.replace('{{SCRIPT}}', (R/'src/script.js').read_text(encoding='utf-8'))
T = T.replace('{{ARTICLES}}', (R/'src/articles.js').read_text(encoding='utf-8'))
img = lambda k: f'images/yogachitta-{k}.webp'
ICONS = ('<link rel="icon" href="images/brand/favicon.ico" sizes="any">\n'
         '<link rel="apple-touch-icon" href="images/brand/apple-touch-icon.png">\n'
         '<link rel="manifest" href="site.webmanifest">')
prod = (T.replace('{{FAVICON}}', 'images/brand/favicon.svg')
         .replace('{{ICONLINKS}}', ICONS)
         .replace('{{OGIMG}}', '<meta property="og:image" content="images/brand/og-image.png">'))
prod = re.sub(r'\{\{(\d\d)\}\}', lambda m: img(m.group(1)), prod)
(R/'index.html').write_text(prod, encoding='utf-8')
print('index.html', round(len(prod)/1e3), 'KB')

if '--preview' in sys.argv:
    fav = 'data:image/svg+xml;base64,' + base64.b64encode((R/'images/brand/favicon.svg').read_bytes()).decode()
    s = T.replace('{{FAVICON}}', fav).replace('{{ICONLINKS}}', '').replace('{{OGIMG}}', '')
    keys = sorted(set(re.findall(r'\{\{(\d\d)\}\}', s)))
    s = re.sub(r'src="\{\{(\d\d)\}\}"', r'data-im="\1" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="', s)
    s = re.sub(r'style="background-image:url\(\{\{(\d\d)\}\}\)"', r'data-im="\1"', s)
    s = re.sub(r'\{\{(\d\d)\}\}', r'im:\1', s)
    im = '{' + ','.join(f'"{k}":"data:image/webp;base64,' + base64.b64encode((R/img(k)).read_bytes()).decode() + '"' for k in keys) + '}'
    s = s.replace('<script>\n(() => {', '<script>window.IM=' + im + ';</script>\n<script>\n(() => {', 1)
    (R/'dist').mkdir(exist_ok=True); (R/'dist/preview.html').write_text(s, encoding='utf-8')
    print('dist/preview.html', round(len(s)/1e6, 2), 'MB')
