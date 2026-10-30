"""Extract original styles and copy, keeping the source index.html untouched."""
from pathlib import Path
import re, json, shutil

root = Path(__file__).resolve().parent.parent
source = (root / 'index.html').read_text(encoding='utf-8')
css = re.search(r'<style>(.*?)</style>', source, re.S).group(1)
(root / 'app/globals.css').write_text(css + '''
.project{display:block;width:100%;padding:0;border:0;background:none;color:inherit;text-align:left;font:inherit}
.project-cover.has-image::before,.project-cover.has-image::after{display:none}
.cover-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.project-cover.has-image .cover-word{align-self:flex-end;margin:28px;text-shadow:0 2px 14px #000}
dialog.project-dialog{border:0;padding:0;width:min(1000px,calc(100% - 36px));max-height:90dvh;background:var(--paper);color:var(--ink)}
dialog.project-dialog::backdrop{background:#000b;backdrop-filter:blur(6px)}
.project-dialog .dialog{width:100%;max-height:none;padding-top:58px}
.project-dialog video{width:100%;display:block;background:#111;max-height:65vh}
.project-dialog .close{z-index:2}.gallery{display:grid;gap:16px;margin-top:28px}.gallery img{display:block;width:100%;height:auto}
.empty-state{padding:50px 0;color:#aaa}.setup{padding-top:150px;padding-bottom:100px}.setup h1{font-family:var(--serif)}.setup p{line-height:1.9;color:var(--muted)}
.preview-banner{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:40;background:#171819;color:#fff;padding:12px 20px;border:1px solid #777;border-radius:24px;font-size:12px;display:flex;gap:24px}
''', encoding='utf-8')
(root/'public/assets').mkdir(parents=True,exist_ok=True)
shutil.copy2(root/'assets/visual-mountain-logo.png', root/'public/assets/visual-mountain-logo.png')

projects=[]
for i, block in enumerate(re.findall(r'<article class="project".*?</article>',source,re.S)):
    attr=lambda key: re.search(key+r'="([^"]*)"',block).group(1)
    projects.append(dict(_id=f'demo-{i}',title=attr('data-title'),category=attr('data-category'),description=attr('data-description'),theme=re.search(r'project-cover (\w+)',block).group(1),label=re.search(r'<small>(.*?)</small>',block).group(1),subtitle=re.search(r'<p>(.*?)</p>',block).group(1)))
(root/'lib/demo.ts').write_text("import type { Project } from './types';\nexport const demoProjects: Project[] = "+json.dumps(projects,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')

def jsx(text):
    text=text.replace('class=', 'className=').replace('tabindex=', 'tabIndex=')
    text=re.sub(r'<br\s*>','<br />',text)
    text=re.sub(r'<img ([^>]+)>',r'<img \1 />',text)
    text=text.replace('src="assets/', 'src="/assets/')
    text=text.replace('style="color:#808080"','style={{color: "#808080"}}')
    text=text.replace('style="font-size:11px;margin-top:16px"','style={{fontSize: 11, marginTop: 16}}')
    return text

hero=jsx(re.search(r'<section class="hero".*?</section>',source,re.S).group(0))
about=jsx(re.search(r'<section class="section" id="about".*?</main>',source,re.S).group(0).replace('</main>',''))
footer=jsx(re.search(r'<footer.*?</footer>',source,re.S).group(0)).replace('<span id="year"></span>','{new Date().getFullYear()}')
(root/'components').mkdir(exist_ok=True)
(root/'components/StudioSections.tsx').write_text('export function Hero() { return ('+hero+'); }\nexport function StudioSections() { return (<>'+about+'</>); }\nexport function Footer() { return ('+footer+'); }\n',encoding='utf-8')
