'use client';

import { LayoutGrid, List } from 'lucide-react';

type ViewMode = 'card' | 'table';

const OPTIONS: { value: ViewMode; label: string; Icon: typeof List }[] = [
  { value: 'card', label: '카드로 보기', Icon: LayoutGrid },
  { value: 'table', label: '테이블로 보기', Icon: List },
];

/**
 * 목록 보기 방식 전환 — 카드로 보기 · 테이블로 보기.
 * 툴바 오른쪽(검색창 옆)에 두고, 아이콘만 보여 주되 이름은 툴팁 · 화면 읽기로 알려 줍니다.
 */
function ViewModeSwitch({
  value,
  onChange,
  ariaLabel = '보기 방식',
}: {
  value: ViewMode;
  onChange: (next: ViewMode) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex h-9 shrink-0 items-center gap-0.5 rounded-lg bg-ink-100 p-0.5"
    >
      {OPTIONS.map(({ value: option, label, Icon }) => {
        const isActive = value === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={label}
            title={label}
            onClick={() => onChange(option)}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:outline-none ${
              isActive
                ? 'bg-white text-ink-950 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                : 'text-ink-700 hover:text-ink-950'
            }`}
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

export { ViewModeSwitch };
export type { ViewMode };
