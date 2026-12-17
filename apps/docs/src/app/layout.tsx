import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { DocsHeader } from '@/design-system/components/DocsHeader';
import './globals.css';

export const metadata: Metadata = {
  title: '디자인 시스템',
  description: '공통 디자인 시스템 문서',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <DocsHeader />
        {children}
      </body>
    </html>
  );
}
