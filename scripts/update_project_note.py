from pathlib import Path
import re

p = Path('index.html')
s = p.read_text(encoding='utf-8')
note = '익숙했던 일상이 낯선 예술로 변하는 순간. AI 기술을 통해 명화 속 세계를 현실로 확장하고, 평범한 하루에 특별한 상상력을 더했습니다.'
s = s.replace('data-title="Everyday, Extraordinary"', 'data-title="Everyday, Extraordinary" data-note="' + note + '"')
old_note = re.search(r'<p class="note">(.*?)</p>', s).group(1)
needle = "document.getElementById('modal-description').textContent=p.dataset.description;"
assert needle in s
s = s.replace(needle, needle + "modal.querySelector('.note').textContent=p.dataset.note||" + repr(old_note) + ';')
p.write_text(s, encoding='utf-8')
assert note in s
