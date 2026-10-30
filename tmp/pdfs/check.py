from pathlib import Path
from html.parser import HTMLParser
from PIL import Image
class Check(HTMLParser):
 def __init__(self): super().__init__(); self.ids=[]
 def handle_starttag(self,tag,attrs):
  attrs=dict(attrs)
  if 'id' in attrs:self.ids.append(attrs['id'])
p=Check(); html=Path('index.html').read_text(encoding='utf-8');p.feed(html)
assert p.ids.count('project-pdf')==1
assert 'project-open' in html and 'assets/pdf-viewer.js' in html
for folder in [Path('assets/coca-cola-presentation'),Path('public/assets/coca-cola-presentation')]:
 for n in range(1,56):
  for suffix in ['', '-thumb']:
   image=folder/f'page-{n:02}{suffix}.webp'
   with Image.open(image) as im: im.verify()
assert Path('public/assets/coca-cola-presentation.pdf').read_bytes()==next(Path('assets').glob('AI*.pdf')).read_bytes()
print('Verified: 55 main pages + 55 thumbnails in both asset folders; PDF copy; unique viewer section.')
