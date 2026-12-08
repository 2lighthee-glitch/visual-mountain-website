'use client';
import { useState } from 'react';
const PAGE_COUNT = 55;
export default function PdfPresentation() {
  const [page, setPage] = useState(1);
  const pagePath = (value: number, thumb = false) => `/assets/coca-cola-presentation/page-${String(value).padStart(2, '0')}${thumb ? '-thumb' : ''}.webp?v=3`;
  return <section className="pdf-presentation" aria-label="AI 광고 제작 기획서">
    <div className="pdf-heading"><h3>AI 광고 제작 기획서</h3><a href="/assets/coca-cola-presentation.pdf" target="_blank" rel="noopener">PDF 원본 보기 ↗</a></div>
    <p className="pdf-caption">작은 페이지를 선택해 제작 과정을 살펴보세요.</p>
    <div className="pdf-layout"><div className="pdf-stage">
      <img src={pagePath(page)} alt={`AI 광고 제작 기획서 ${page}페이지`} />
      <div className="pdf-controls"><button type="button" disabled={page === 1} onClick={() => setPage(page - 1)} aria-label="이전 페이지">← 이전</button><span aria-live="polite">{page} / {PAGE_COUNT}</span><button type="button" disabled={page === PAGE_COUNT} onClick={() => setPage(page + 1)} aria-label="다음 페이지">다음 →</button></div>
    </div><div className="pdf-thumbnails" role="group" aria-label="PDF 페이지 선택">
      {Array.from({ length: PAGE_COUNT }, (_, i) => i + 1).map(value => <button key={value} type="button" className="pdf-thumbnail" aria-label={`${value}페이지 보기`} aria-pressed={page === value} onClick={() => setPage(value)}><img src={pagePath(value, true)} alt="" loading="lazy" />{value}</button>)}
    </div></div>
  </section>;
}
