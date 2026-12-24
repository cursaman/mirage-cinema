import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'MIRAGE CINEMA — 영화 추천 TOP 100',
  description: '듄의 여운에서 시작하는 영화 100편. MIRAGE 추천 순위와 장르별 큐레이션으로 다음 영화를 발견하고, 나만의 감상 목록을 만들어 보세요.',
  applicationName: 'Mirage Cinema',
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="ko"><body>{children}</body></html>;
}
