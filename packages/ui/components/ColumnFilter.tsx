'use client';

import { useRef, useState } from 'react';
import { Check, ListFilter } from 'lucide-react';
import { AnchoredPopover } from './AnchoredPopover';

/**
 * 테이블 헤더에 붙는 정렬·필터 버튼입니다(배너·수강 후기 목록 공통).
 * 선택값이 inactiveValue 와 다르면 활성 상태로 표시합니다.
 */
function ColumnFilter<T extends string>({
  label,
  value,
  options,
  onChange,
  inactiveValue = 'all' as T,
  align = 'left',
}: {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
  /** 필터가 걸리지 않은 상태의 값 — 기본값은 'all' 입니다. */
  inactiveValue?: T;
  /** 헤더 셀이 가운데 정렬인 경우 'center' 로 둡니다. */
  align?: 'left' | 'center';
}) {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const isActive = value !== inactiveValue;

  return (
    <span
      ref={anchorRef}
      className={`inline-flex ${align === 'center' ? 'justify-center' : ''}`}
    >
      <button
        type="button"
        aria-label={`${label} 필터`}
        aria-pressed={isActive}
        onClick={() => setIsOpen((open) => !open)}
        className={`inline-flex h-8 items-center gap-1 rounded-md px-1.5 text-[13px] font-medium whitespace-nowrap transition ${
          isActive
            ? 'text-blue-600'
            : 'text-ink-800 hover:bg-ink-100 hover:text-ink-950'
        }`}
      >
        <span>{label}</span>
        <ListFilter className="h-[13px] w-[13px]" strokeWidth={2} />
      </button>

      <AnchoredPopover
        anchorRef={anchorRef}
        open={isOpen}
        onClose={() => setIsOpen(false)}
        width={184}
        className="rounded-xl p-1.5"
      >
        <div
          className="flex flex-col"
          role="menu"
          aria-label={`${label} 필터 옵션`}
        >
          {options.map((option) => {
            const selected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`flex h-9 items-center justify-between rounded-lg px-3 text-left text-xs transition ${
                  selected
                    ? 'bg-blue-50 font-semibold text-blue-600'
                    : 'text-ink-950 hover:bg-ink-50'
                }`}
              >
                {option.label}
                {selected ? <Check className="h-3.5 w-3.5" /> : null}
              </button>
            );
          })}
        </div>
      </AnchoredPopover>
    </span>
  );
}

export { ColumnFilter };
export default ColumnFilter;
