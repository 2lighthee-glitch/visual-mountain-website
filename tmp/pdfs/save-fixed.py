from PIL import Image
from pathlib import Path
import shutil
for n in (50,51):
 with Image.open(f'tmp/pdfs/page-{n:02}-fixed.png') as im:
  main=Path(f'assets/coca-cola-presentation/page-{n:02}.webp')
  thumb=main.with_name(f'page-{n:02}-thumb.webp')
  im.convert('RGB').save(main,quality=90)
  im.thumbnail((240,160))
  im.convert('RGB').save(thumb,quality=82)
 for file in (main,thumb):
  shutil.copyfile(file,Path('public/assets/coca-cola-presentation')/file.name)
for filename in ('assets/pdf-viewer.js','components/PdfPresentation.tsx'):
 p=Path(filename);p.write_text(p.read_text(encoding='utf-8').replace('.webp`','.webp?v=2`'),encoding='utf-8')
p=Path('index.html');p.write_text(p.read_text(encoding='utf-8').replace('href="assets/pdf-viewer.css"','href="assets/pdf-viewer.css?v=2"').replace('src="assets/pdf-viewer.js"','src="assets/pdf-viewer.js?v=2"'),encoding='utf-8')
print('Replaced pages and thumbnails. Updated asset cache versions.')
