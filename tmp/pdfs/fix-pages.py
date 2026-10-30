import sys
sys.path.insert(0,'tmp/pdf-tools')
import fitz
from pathlib import Path
pdf=fitz.open(next(Path('assets').glob('AI*.pdf')))
for number in (50,51):
 page=pdf[number-1]
 print(number, len(page.get_text()))
 pix=page.get_pixmap(matrix=fitz.Matrix(1600/page.rect.width,1600/page.rect.width),alpha=False)
 pix.save(f'tmp/pdfs/page-{number:02}-fixed.png')
