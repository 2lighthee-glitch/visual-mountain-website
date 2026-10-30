'use client';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="frame setup"><h1>콘텐츠를 불러오지 못했습니다.</h1><p>Sanity 프로젝트 설정과 연결 상태를 확인해 주세요.</p><button onClick={reset}>다시 시도</button></main>;
}
