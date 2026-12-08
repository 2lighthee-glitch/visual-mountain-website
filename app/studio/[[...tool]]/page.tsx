import { isConfigured } from '@/sanity/env';
import Studio from './studio';
export const dynamic = 'force-static';
export const metadata = { title: '콘텐츠 관리 | VISUAL MOUNTAIN', robots: { index: false, follow: false } };
export default function StudioPage() {
  if (!isConfigured) return <main className="frame setup"><span className="eyebrow">VISUAL MOUNTAIN / 콘텐츠 관리</span><h1>콘텐츠 관리 연결</h1><p>Sanity 프로젝트 ID를 .env.local에 설정하고 개발 서버를 재시작하세요.</p><p>README.md에 프로젝트 생성, CORS, 미리보기 토큰 설정 절차가 있습니다.</p><a className="pill" href="/">포트폴리오로 돌아가기 ↗</a></main>;
  return <Studio />;
}
