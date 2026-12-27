"""Check the static site using Python's standard library and Node."""
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
from urllib.parse import urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
BOOKS = dict(zip(
    'Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|1 Samuel|2 Samuel|1 Kings|2 Kings|1 Chronicles|2 Chronicles|Ezra|Nehemiah|Esther|Job|Psalm|Proverbs|Ecclesiastes|Song of Solomon|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|1 Corinthians|2 Corinthians|Galatians|Ephesians|Philippians|Colossians|1 Thessalonians|2 Thessalonians|1 Timothy|2 Timothy|Titus|Philemon|Hebrews|James|1 Peter|2 Peter|1 John|2 John|3 John|Jude|Revelation'.split('|'),
    'gen exo lev num deu jos jdg rut 1sa 2sa 1ki 2ki 1ch 2ch ezr neh est job psa pro ecc sng isa jer lam eze dan hos joe amo oba jon mic nah hab zep hag zec mal mat mar luk jhn act rom 1co 2co gal eph phl col 1th 2th 1ti 2ti tit phm heb jas 1pe 2pe 1jo 2jo 3jo jde rev'.split(),
    strict=True,
))
SITE = 'https://josephparis28-hue.github.io/ROEH-111-Website/'
REDIRECTS = {'studies.html', 'faq.html', 'resources.html', 'healing.html', 'faith.html', 'prosperity.html', 'work.html', 'authority.html', 'prophecy.html', 'baptism.html', 'tongues.html', 'kingdom.html', '404.html', 'renew.html'}
ROLES = set('status group alert navigation presentation none img region search list'.split())
errors = []


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.links = []
        self.headings = self.references = self.readings = self.lessons = 0
        self.study = False
        self.anchor = None
        self.canonical = None
        self.description = self.viewport = False
        self.feed(path.read_text(encoding='utf-8'))
        self.close()
        if not self.viewport:
            self.error('Missing responsive viewport')
        if self.path.name not in REDIRECTS:
            expected = SITE + ('' if self.path.name == 'index.html' else self.path.name)
            if self.canonical != expected or not self.description:
                self.error('Missing or inconsistent canonical URL or description')
        if self.headings != 1:
            self.error('Expected one H1')
        if self.study and (self.readings, self.lessons) != (40, 12):
            self.error('Expected 12 lessons with 40 readings')

    def error(self, problem):
        errors.append(f'{self.path.name} line {self.getpos()[0]} — {problem}')

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if 'id' in data:
            if data['id'] in self.ids:
                self.error(f"Duplicate ID {data['id']}")
            self.ids.add(data['id'])
        if tag == 'meta':
            if data.get('name') == 'description' and data.get('content'):
                self.description = True
            if data.get('name') == 'viewport' and 'width=device-width' in data.get('content', ''):
                self.viewport = True
        if tag == 'link' and data.get('rel') == 'canonical':
            self.canonical = data.get('href')
        if tag == 'a' and data.get('target') == '_blank' and 'noopener' not in data.get('rel', '').split():
            self.error('New-tab link without noopener')
        if tag == 'img' and 'alt' not in data:
            self.error('Image without alt attribute')
        if tag == 'h1':
            self.headings += 1
        if tag == 'body':
            self.study = 'data-study' in data
        if tag == 'article' and data.get('id', '').startswith('piece-'):
            self.lessons += 1
        if 'reading' in data.get('class', '').split():
            self.readings += 1
        if tag == 'img' and not {'width', 'height'} <= data.keys():
            self.error('Image without dimensions')
        if 'role' in data and data['role'] not in ROLES:
            self.error(f"Check role {data['role']}")
        for attr in ('href', 'src'):
            if attr in data:
                self.links.append(data[attr])
        if tag == 'a':
            self.anchor = data
            self.label = ''

    def handle_data(self, text):
        if self.anchor is not None:
            self.label += text

    def handle_endtag(self, tag):
        if tag != 'a' or self.anchor is None:
            return
        data, self.anchor = self.anchor, None
        href = data.get('href', '')
        match = re.match(r'^([123]? ?[A-Za-z ]+) (\d+):(\d+)', self.label.strip())
        if not match and 'blueletterbible.org' not in href:
            return
        if not match or match[1] not in BOOKS:
            self.error(f'Unrecognized Scripture label {self.label}')
            return
        self.references += 1
        expected = f'https://www.blueletterbible.org/nkjv/{BOOKS[match[1]]}/{match[2]}/{match[3]}/'
        if href != expected or data.get('target') != '_blank' or 'noopener' not in data.get('rel', '').split():
            self.error(f'Check Scripture link {self.label} — {href}')


pages = {path: Page(path) for path in ROOT.glob('*.html')}
referenced_assets = set()
for path, page in pages.items():
    for link in page.links:
        url = urlsplit(link)
        if url.scheme or url.netloc or url.path.startswith('/'):
            continue
        target = (path.parent / url.path).resolve() if url.path else path
        if target.is_file() and target.is_relative_to(ROOT / 'assets'):
            referenced_assets.add(target)
        if not target.is_file():
            errors.append(f'{path.name} — missing {link}')
        elif url.fragment and target in pages and url.fragment not in pages[target].ids:
            errors.append(f'{path.name} — missing anchor {link}')
for sheet in (ROOT / 'assets' / 'styles').rglob('*.css'):
    for match in re.finditer(r"url\(\s*['\"]?([^'\"\)]+)['\"]?\s*\)", sheet.read_text(encoding='utf-8')):
        link = match[1].strip()
        url = urlsplit(link)
        if url.scheme or url.netloc or not url.path or url.path.startswith('/'):
            continue
        target = (sheet.parent / url.path).resolve()
        if not target.is_file():
            errors.append(f'{sheet.name} — missing asset {link}')
        elif target.is_relative_to(ROOT / 'assets'):
            referenced_assets.add(target)
# This static site references deployed assets directly from HTML and CSS.
# Review new dynamic asset loading before extending this check.
for asset in (ROOT / 'assets').rglob('*'):
    if asset.is_file() and asset.resolve() not in referenced_assets:
        errors.append(f'Unreferenced site asset: {asset.relative_to(ROOT)}')
# Ensure public pages use the organized asset paths, and no orphaned flat files remain.
for path in ROOT.glob('*'):
    if path.suffix in {'.js', '.css'}:
        errors.append(f'Unexpected root code file: {path.name}')
for path in (ROOT / 'assets').iterdir():
    if path.is_file():
        errors.append(f'Uncategorized asset: {path.name}')
for branch in ('digital', 'restore', 'life'):
    image = f'assets/images/branches/{branch}.webp'
    for name in ('index.html', f'{branch}.html'):
        if image not in pages[ROOT / name].links:
            errors.append(f'{name} — missing shared branch image {image}')
sitemap = ElementTree.parse(ROOT / 'sitemap.xml')
listed = {element.text for element in sitemap.findall('.//{*}loc')}
expected = {page.canonical for page in pages.values() if page.path.name not in REDIRECTS}
if listed != expected:
    errors.append('Sitemap does not match canonical content pages')
if sum(page.study for page in pages.values()) != 12:
    errors.append('Expected 12 study pages')
if errors:
    raise SystemExit('\n'.join(errors))
for script in (ROOT / 'assets' / 'scripts').rglob('*.js'):
    subprocess.run(['node', '--check', str(script)], check=True)
print(f'PASS — {len(pages)} pages, {sum(p.references for p in pages.values())} Scripture links and all site scripts')
