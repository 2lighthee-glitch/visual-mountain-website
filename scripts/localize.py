from pathlib import Path

replacements = {
    'Independent visual creative studio': '새로운 시각을 만드는 크리에이티브 스튜디오',
    'Where vision<br />becomes <em>experience.</em>': '상상이<br /><em>경험이 되는 순간.</em>',
    'Where vision<br>becomes <em>experience.</em>': '상상이<br><em>경험이 되는 순간.</em>',
    'BASED IN SOUTH KOREA · AVAILABLE WORLDWIDE': '한국에서 시작해, 세계로 연결합니다',
    'EXPLORE WORK': '작업 살펴보기',
    '02 / ABOUT STUDIO': '02 / 스튜디오 소개',
    'We shape ideas<br />into <i>visual stories</i><br />worth remembering.': '아이디어를<br /><i>기억에 남는 이야기로</i><br />만듭니다.',
    'We shape ideas<br>into <i>visual stories</i><br>worth remembering.': '아이디어를<br><i>기억에 남는 이야기로</i><br>만듭니다.',
    '>VISION<': '>상상<', '>DESIGN<': '>디자인<', '>EXPERIENCE<': '>경험<',
    '03 / WHAT WE DO': '03 / 작업 분야', 'Creative disciplines.': '우리가 만드는 것들.',
    'Brand Films': '브랜드 영상', 'Motion Design': '모션 디자인', 'Media Art': '미디어아트',
    '04 / START A CONVERSATION': '04 / 함께 시작하기',
    "Have an idea?<br /><i>Let's create.</i>": '떠오른 아이디어가 있나요?<br /><i>함께 만들어 봐요.</i>',
    "Have an idea?<br><i>Let's create.</i>": '떠오른 아이디어가 있나요?<br><i>함께 만들어 봐요.</i>',
    'GET IN TOUCH': '프로젝트 문의하기', 'BACK TO TOP': '맨 위로',
    'ALL RIGHTS RESERVED.': '모든 권리 보유.',
    'VISUAL MOUNTAIN / SHOWREEL': 'VISUAL MOUNTAIN / 스튜디오 영상',
    'Stories in motion.': '움직임으로 전하는 이야기.', '16:9 / FILM': '16:9 / 영상',
    'All projects': '전체 작업', 'Brand film': '브랜드 영상', 'Media art': '미디어아트',
    "['motion', 'Motion']": "['motion', '모션 디자인']",
    '>Motion<': '>모션 디자인<',
    'LET’S TALK': '문의하기', "LET'S TALK": '문의하기',
    '01 / SELECTED WORKS': '01 / 주요 작업', 'Selected projects': '주요 프로젝트',
    'SELECTED WORK / VISUAL MOUNTAIN': '프로젝트 소개 / VISUAL MOUNTAIN',
    'AI brand film / 2026': 'AI 브랜드 영상 / 2026',
    'COCA-COLA · AI COMMERCIAL': '코카콜라 · AI 광고',
    'Product campaign / 2026': '제품 캠페인 / 2026',
    'XEXYMIX · PRODUCT FILM': '젝시믹스 · 제품 영상',
    'Immersive media art': '몰입형 미디어아트',
    'MEDIA ART · IMMERSIVE EXPERIENCE': '미디어아트 · 몰입형 경험',
    'Live visual / Motion': '공연 비주얼 / 모션 디자인',
    'PERFORMANCE · MOTION GRAPHICS': '공연 · 모션 그래픽',
    'Creative Studio': '크리에이티브 스튜디오',
    'VISUAL MOUNTAIN / STUDIO': 'VISUAL MOUNTAIN / 콘텐츠 관리',
}
files = ['index.html', 'components/StudioSections.tsx', 'components/HeroVideo.tsx',
         'components/Portfolio.tsx', 'lib/demo.ts', 'app/layout.tsx',
         'app/studio/[[...tool]]/page.tsx', 'sanity/schema.ts', 'sanity.config.ts']
for name in files:
    p = Path(name)
    s = p.read_text(encoding='utf-8')
    for old, new in replacements.items():
        s = s.replace(old, new)
    if name == 'components/Portfolio.tsx':
        s = s.replace("{id.toUpperCase()}", "{{work: '작업', about: '소개', expertise: '작업 분야', contact: '문의'}[id]}")
    if name == 'index.html':
        for old, new in [('WORK', '작업'), ('ABOUT', '소개'), ('EXPERTISE', '작업 분야'), ('CONTACT', '문의')]:
            s = s.replace('>' + old + '</a>', '>' + new + '</a>')
        s = s.replace('</head>', '<link rel="stylesheet" href="assets/typography.css"></head>')
    p.write_text(s, encoding='utf-8')
