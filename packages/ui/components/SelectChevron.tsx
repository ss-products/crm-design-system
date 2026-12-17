'use client';

import { ChevronDown } from 'lucide-react';

/**
 * 드롭다운(선택 상자) 오른쪽 화살표 — 디자인 시스템 공통 규격입니다.
 * - 아이콘: lucide ChevronDown, h-4 w-4, 선 굵기 2, gray-600 (아이콘 규칙과 같음)
 * - 위치: 박스 오른쪽 모서리에서 14px 띄웁니다(버튼은 pr-3.5, 네이티브 select 는 absolute right-3.5 + pr-10).
 * - 열려 있으면 위로 뒤집습니다.
 */
function SelectChevron({
  isOpen = false,
  className = '',
}: {
  isOpen?: boolean;
  /** 위치 지정(absolute right-3.5 등)이나 비활성 색처럼 덧붙일 클래스 */
  className?: string;
}) {
  return (
    <ChevronDown
      aria-hidden="true"
      strokeWidth={2}
      className={`pointer-events-none h-4 w-4 shrink-0 text-ink-800 transition-transform ${
        isOpen ? 'rotate-180' : ''
      } ${className}`}
    />
  );
}

export { SelectChevron };
