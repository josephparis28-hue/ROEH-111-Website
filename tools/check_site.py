from pathlib import Path
from bs4 import BeautifulSoup
from urllib.parse import urlsplit
import subprocess, sys
root=Path(__file__).resolve().parent.parent
pages=sorted(root.glob('*.html'))
errors=[]
for path in pages:
    soup=BeautifulSoup(path.read_text(encoding='utf-8'),'html.parser')
    if path.name!='404.html' and len(soup.select('h1'))!=1:
        errors.append(f'{path.name}: expected one H1')
    for tag in soup.select('[href], [src]'):
        value=tag.get('href',tag.get('src',''))
        u=urlsplit(value)
        if u.scheme or u.netloc or not u.path or u.path.startswith('/'):
            continue
        target=root/u.path
        if not target.exists():
            errors.append(f'{path.name}: missing {value}')
        elif u.fragment and target.suffix=='.html' and not BeautifulSoup(target.read_text(),'html.parser').find(id=u.fragment):
            errors.append(f'{path.name}: bad anchor {value}')
    for el in soup.find_all('img'):
        if not el.has_attr('width') or not el.has_attr('height'):
            errors.append(f'{path.name}: image without dimensions')
    for el in soup.select('[role]'):
        if el.get('role') not in {'status','group','alert','navigation','presentation','none','img','region','search'}:
            errors.append(f'{path.name}: check ARIA role {el.get("role")}')
if errors:
    print('\n'.join(errors));sys.exit(1)
result=subprocess.run(['node','--check',str(root/'script.js')],capture_output=True,text=True)
if result.returncode:
    print(result.stderr);sys.exit(1)
print(f'PASS: {len(pages)} pages; links, anchors, image dimensions, declared roles and JS syntax')
