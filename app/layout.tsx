import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'MIRAGE CINEMA — 다음 세계를 발견하다',
  description: '듄의 여운을 이어갈 영화와 시리즈. 취향과 무드로 발견하고, 나만의 감상 목록을 만들어 보세요.',
  applicationName: 'Mirage Cinema',
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="ko"><body>{children}</body></html>;
}
