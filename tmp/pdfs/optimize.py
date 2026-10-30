from pathlib import Path
from PIL import Image
import shutil
folder=Path('assets/coca-cola-presentation')
for source in folder.glob('*.png'):
    with Image.open(source) as img:
        img.convert('RGB').save(source.with_suffix('.webp'), quality=86)
        img.thumbnail((240,160))
        img.convert('RGB').save(folder/(source.stem+'-thumb.webp'), quality=76)
    source.unlink()
shutil.copytree(folder, Path('public/assets/coca-cola-presentation'), dirs_exist_ok=True)
source=next(Path('assets').glob('AI*.pdf'))
shutil.copyfile(source, 'public/assets/coca-cola-presentation.pdf')
print('Rendered pages:',len(list(folder.glob('page-??.webp'))))
