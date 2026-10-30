from pathlib import Path
import re

for name in ['components/StudioSections.tsx', 'index.html']:
    p = Path(name)
    s = p.read_text(encoding='utf-8')
    attr = 'className' if name.endswith('.tsx') else 'class'
    about_pattern = rf'<section {attr}="section" id="about"><div {attr}="frame about-grid">(.*?)</div></section>'
    work_pattern = rf'<section {attr}="dark section" id="expertise"><div {attr}="frame">.*?(<div {attr}="service-grid">.*?)</div></section>'
    about = re.search(about_pattern, s, re.S)
    work = re.search(work_pattern, s, re.S)
    assert about and work, f'Missing sections in {name}'
    intro = about.group(1).replace('02 / 스튜디오 소개', '02 / 스튜디오 소개 · 작업 분야')
    combined = (f'<section {attr}="section studio-combined" id="about"><div {attr}="frame">'
                f'<div {attr}="about-grid">{intro}</div>{work.group(1)}</div></section>')
    s = s[:about.start()] + combined + s[about.end():work.start()] + s[work.end():]
    s = s.replace('04 / 함께 시작하기', '03 / 함께 시작하기')
    s = s.replace('<a href="#expertise">작업 분야</a>', '')
    p.write_text(s, encoding='utf-8')

p = Path('components/Portfolio.tsx')
s = p.read_text(encoding='utf-8').replace("['work', 'about', 'expertise', 'contact']", "['work', 'about', 'contact']")
s = s.replace("about: '소개', expertise: '작업 분야'", "about: '스튜디오 소개'")
p.write_text(s, encoding='utf-8')
