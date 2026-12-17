import Link from 'next/link';
import { Badge } from '@ss-products/crm-design-system/components/Badge';
import { DESIGN_SYSTEM_VERSION } from '../constants/doc-nav';

/** 문서 사이트 상단바 — 이름과 버전만 둡니다(높이는 --app-top). */
export function DocsHeader() {
  return (
    <header className="border-ink-100 fixed inset-x-0 top-0 flex h-[var(--app-top)] items-center gap-2 border-b bg-white px-5">
      <Link
        href="/design-system"
        className="text-ink-950 text-[15px] font-semibold"
      >
        디자인 시스템
      </Link>
      <Badge tone="neutral">{DESIGN_SYSTEM_VERSION}</Badge>
    </header>
  );
}
