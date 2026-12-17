'use client';

import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { HoverTooltip } from './HoverTooltip';

/** 테이블 헤더 정렬 상태 — 기본 → 내림차순 → 오름차순 → 기본 순으로 순환합니다. */
type ColumnSortValue = 'none' | 'desc' | 'asc';

const NEXT_VALUE: Record<ColumnSortValue, ColumnSortValue> = {
  none: 'desc',
  desc: 'asc',
  asc: 'none',
};

/**
 * 목록 테이블 헤더의 정렬 버튼입니다.
 * 헤더를 누를 때마다 기본 → 내림차순 → 오름차순 → 기본으로 순환하며,
 * 모든 목록 화면이 이 버튼으로 같은 동작을 씁니다.
 */
function ColumnSortButton({
  label,
  value,
  onChange,
  valueLabels,
  align = 'left',
}: {
  label: string;
  value: ColumnSortValue;
  onChange: (value: ColumnSortValue) => void;
  /** 상태별 설명 — 툴팁에 현재 정렬을 보여 줍니다. */
  valueLabels?: Partial<Record<ColumnSortValue, string>>;
  align?: 'left' | 'center' | 'right';
}) {
  const isActive = value !== 'none';
  const stateLabel =
    valueLabels?.[value] ??
    { none: '기본', desc: '내림차순', asc: '오름차순' }[value];
  const Icon =
    value === 'desc' ? ArrowDown : value === 'asc' ? ArrowUp : ArrowUpDown;

  return (
    <HoverTooltip message={`${label} · ${stateLabel}`}>
      <button
        type="button"
        aria-label={`${label} 정렬 (현재 ${stateLabel})`}
        aria-pressed={isActive}
        onClick={() => onChange(NEXT_VALUE[value])}
        className={`inline-flex h-8 w-full items-center gap-1 rounded-md px-1.5 text-[13px] font-medium whitespace-nowrap transition ${
          align === 'center'
            ? 'justify-center'
            : align === 'right'
              ? 'justify-end'
              : ''
        } ${
          isActive
            ? 'text-blue-600'
            : 'text-ink-800 hover:bg-ink-100 hover:text-ink-950'
        }`}
      >
        <span>{label}</span>
        <Icon className="h-[13px] w-[13px]" strokeWidth={2} />
      </button>
    </HoverTooltip>
  );
}

export { ColumnSortButton };
export type { ColumnSortValue };
