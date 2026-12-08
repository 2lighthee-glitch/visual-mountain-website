'use client';
import { useEffect, useRef, useState } from 'react';
import { stegaClean } from 'next-sanity';
import PdfPresentation from './PdfPresentation';
import type { Project } from '@/lib/types';
import { Hero, StudioSections, Footer } from './StudioSections';

const filters = [['all', '전체 작업'], ['brand', '브랜드 영상'], ['art', '미디어아트'], ['motion', '프로젝션 맵핑']] as const;
export default function Portfolio({ projects }: { projects: Project[] }) {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const selected = projects.find(p => p._id === selectedId);
  useEffect(() => {
    if (!selected) return;
    const el = dialog.current;
    el?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { el?.close(); document.body.style.overflow = previousOverflow; trigger.current?.focus(); };
  }, [selectedId, !!selected]);
  const visible = projects.filter(p => filter === 'all' || stegaClean(p.category) === filter);
  return <>
    <header className="topbar"><nav className="frame nav" aria-label="주 메뉴">
      <a className="header-logo" href="#home" aria-label="Visual Mountain 홈"><img src="/assets/visual-mountain-color-logo.png?v=1" alt="VISUAL MOUNTAIN" width={1280} height={1280} /></a>
      <div className={`links${menu ? ' open' : ''}`} id="navlinks">{['work', 'about', 'contact'].map(id => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{{work: '작업', about: '스튜디오 소개', contact: '문의'}[id]}</a>)}</div>
      <div className="navright"><a className="pill" href="#contact">문의하기 ↗</a><button className="menu" aria-label={menu ? '메뉴 닫기' : '메뉴 열기'} aria-controls="navlinks" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? '×' : '☰'}</button></div>
    </nav></header>
    <main><Hero />
      <section className="dark section" id="work"><div className="frame">
        <div className="section-top"><div><span className="eyebrow">01 / 주요 작업</span><h2 className="section-title">주요 프로젝트<span style={{color: '#808080'}}>.</span></h2></div><p className="section-desc">평범한 메시지도 감각적으로</p></div>
        <div className="project-filters" role="group" aria-label="프로젝트 필터">{filters.map(([value, label]) => <button key={value} className={`filter${filter === value ? ' active' : ''}`} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}</div>
        <div className="projects">{visible.map(p => <button key={p._id} className="project" aria-label={`${stegaClean(p.title)} 자세히 보기`} onClick={e => { trigger.current = e.currentTarget; setSelectedId(p._id); }}>
          <div className={`project-cover ${stegaClean(p.theme || 'motion')}${p.coverUrl ? ' has-image' : ''}`}>
              {p.coverUrl && <img className="cover-image" src={p.coverUrl} alt={p.coverAlt || ''} loading="lazy" />}
              {!p.coverUrl && <span className="cover-word"><small>{p.label}</small>{stegaClean(p.title) === "Journey Toward the Light" ? <>Journey,<br />Toward the Light</> : p.title}</span>}
          </div>
          <div className="project-meta"><div><h3>{p.title}</h3><p>{p.subtitle}</p></div><span className="arrow" aria-hidden="true">↗</span></div>
        </button>)}</div>
        {!visible.length && <p className="empty-state">등록된 프로젝트가 없습니다.</p>}
      </div></section>
      <StudioSections />
    </main><Footer />
    {selected && <dialog ref={dialog} className="project-dialog" aria-labelledby="project-title" onCancel={() => setSelectedId(null)} onClose={() => setSelectedId(null)} onClick={e => { if (e.target === e.currentTarget) { const rect = e.currentTarget.getBoundingClientRect(); if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) setSelectedId(null); } }}>
      <div className="dialog"><button className="close" aria-label="상세 창 닫기" autoFocus onClick={() => setSelectedId(null)}>×</button><small>프로젝트 소개 / VISUAL MOUNTAIN</small><h2 id="project-title">{selected.title}</h2>
        {selected.videoUrl && <video key={selected.videoUrl} src={selected.videoUrl} poster={selected.coverUrl} controls playsInline preload="metadata" aria-label={`${stegaClean(selected.title)} 영상`}><p>브라우저가 영상 재생을 지원하지 않습니다.</p></video>}
        <p>{selected.description}</p>
        {stegaClean(selected.title) === 'Everyday, Extraordinary' && <PdfPresentation key={selected._id} />}
        {selected.closingNote && <p className="note">{selected.closingNote}</p>}
        {!!selected.gallery?.length && <div className="gallery">{selected.gallery.filter(img => img.url).map(img => <img key={img._key} src={img.url} alt={img.alt || ''} loading="lazy" />)}</div>}
        {selected.information && <section className="project-information" aria-label="프로젝트 정보">
          <h3>PROJECT INFORMATION</h3>
          <dl>{([
            ['TYPE', selected.information.type],
            ['CREATIVE DIRECTION', selected.information.creativeDirection],
            ['CONCEPT', selected.information.concept],
            ['VISUAL STYLE', selected.information.visualStyle],
            ['TECHNIQUE', selected.information.technique],
            ['THEME', selected.information.theme],
            ['FORMAT', selected.information.format],
          ] as const).filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>}
      </div>
    </dialog>}
  </>;
}
