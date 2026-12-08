import type { Metadata } from 'next';
import './globals.css';
import './enhancements.css';
import './prism.css';
import './typography.css';
import './graphic.css';
import '../assets/pdf-viewer.css';

export const metadata: Metadata = {
  title: 'VISUAL MOUNTAIN — 크리에이티브 스튜디오',
  description: 'VISUAL MOUNTAIN — 영상, 광고, 미디어아트를 통해 새로운 시각적 경험을 디자인합니다.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ko"><body>{children}</body></html>;
}
