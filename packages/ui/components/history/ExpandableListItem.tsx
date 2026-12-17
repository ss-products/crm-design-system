'use client';

import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * 펼쳐 보는 목록 한 줄 — 디자인시스템 공용 컴포넌트입니다.
 * (예: 회원 상세의 지원 이력 · 보낸 문자)
 *
 * 접힌 상태: 앞 칩 · 제목(·부제) · 오른쪽 정보 · 화살표
 * 펼친 상태: 같은 자리 아래로 상세가 부드럽게 열립니다(목록을 떠나지 않음).
 */
function ExpandableListItem({
  leading,
  title,
  subtitle,
  trailing,
  expanded,
  onToggle,
  children,
}: {
  /** 앞쪽 칩 — 지원 유형, 문자 종류 */
  leading?: ReactNode;
  title: ReactNode;
  /** 제목 아래 한 줄 — 문자 미리보기 등 */
  subtitle?: ReactNode;
  /** 오른쪽 정보 — 단계 배지, 날짜 */
  trailing?: ReactNode;
  expanded: boolean;
  onToggle: () => void;
  /** 펼쳤을 때 보이는 상세 */
  children: ReactNode;
}) {
  // 한 번 연 상세는 접는 동안에도 남겨 두어, 닫힐 때도 높이가 부드럽게 줄어듭니다.
  const [hasOpened, setHasOpened] = useState(expanded);
  if (expanded && !hasOpened) setHasOpened(true);

  return (
    <li className="border-b border-ink-100/70 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className={`flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left transition-colors duration-200 ${
          expanded ? 'bg-ink-50' : 'hover:bg-ink-50'
        }`}
      >
        {leading ? <span className="shrink-0">{leading}</span> : null}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-[13px] leading-[1.5] font-medium break-keep text-ink-950">
            {title}
          </span>
          {subtitle ? (
            <span className="line-clamp-1 text-[12px] leading-[1.5] text-ink-700">
              {subtitle}
            </span>
          ) : null}
        </span>
        {trailing ? (
          <span className="flex shrink-0 items-center gap-2">{trailing}</span>
        ) : null}
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink-700 transition-transform duration-300 ${
            expanded ? 'rotate-180' : ''
          }`}
          strokeWidth={1.75}
          aria-hidden
        />
      </button>

      {/* 높이를 grid-rows 로 바꿔 부드럽게 열고 닫습니다. */}
      <div
        aria-hidden={!expanded}
        inert={!expanded}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          {hasOpened ? <div className="px-2 pt-2 pb-5">{children}</div> : null}
        </div>
      </div>
    </li>
  );
}

export { ExpandableListItem };
