'use client';

import type { MouseEventHandler, Ref } from 'react';

type FilterChipOption = {
  value: string;
  label: string;
  /** 이름 옆에 한 단계 약하게 붙는 건수 */
  count?: number;
};

type FilterChipsProps = {
  /** 묶음 이름 — 화면 읽기용(role="group" 의 aria-label) */
  label: string;
  options: FilterChipOption[];
  /** 눌린 값들 */
  value: string[];
  /** 고른 순서와 상관없이 options 순서대로 넘깁니다. */
  onChange: (next: string[]) => void;
  /** 주면 맨 앞에 '전체' 칩이 생깁니다. 아무것도 고르지 않았을 때 눌려 있고, 누르면 고른 값을 모두 풉니다. */
  all?: { label?: string; count?: number };
  /** 눌린 칩 색만 다릅니다 — solid(기본): 메인 블루 면 + 흰 글자 · soft: 옅은 파랑 면 + 파란 글자. 크기·글자·라운드·꺼짐 모양은 같습니다. */
  variant?: FilterChipsVariant;
  /** multiple(기본): 여러 개를 함께 켬 · single: 하나만 고름(다시 눌러도 풀리지 않음, 전체 칩으로 풂) */
  selection?: 'multiple' | 'single';
  /** false 면 줄바꿈 없이 한 줄로 두고 넘치면 가로로 스크롤합니다. */
  wrap?: boolean;
  /** 한 줄 스크롤 영역에 끌어서 넘기기(useDragScroll)를 붙일 때 씁니다. */
  scrollRef?: Ref<HTMLDivElement>;
  onMouseDown?: MouseEventHandler<HTMLDivElement>;
  className?: string;
};

type FilterChipsVariant = 'solid' | 'soft';

const CHIP_STYLE: Record<
  FilterChipsVariant,
  { base: string; on: string; off: string; countOn: string; countOff: string }
> = {
  solid: {
    base: 'h-9 rounded-lg px-3 text-[14px] font-semibold',
    on: 'bg-blue-500 text-white hover:bg-blue-600',
    off: 'bg-ink-200 text-ink-900 hover:bg-ink-300',
    countOn: 'font-normal text-white/85',
    countOff: 'font-normal text-ink-700',
  },
  soft: {
    base: 'h-9 rounded-lg px-3 text-[14px] font-semibold',
    on: 'bg-blue-50 text-blue-600 hover:bg-blue-100',
    off: 'bg-ink-200 text-ink-900 hover:bg-ink-300',
    countOn: 'font-normal text-blue-600/85',
    countOff: 'font-normal text-ink-700',
  },
};

function Chip({
  pressed,
  label,
  count,
  variant,
  onClick,
}: {
  pressed: boolean;
  label: string;
  count?: number;
  variant: FilterChipsVariant;
  onClick: () => void;
}) {
  const style = CHIP_STYLE[variant];
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 ${style.base} ${pressed ? style.on : style.off}`}
    >
      {label}
      {count !== undefined ? (
        <span
          className={`tabular-nums ${pressed ? style.countOn : style.countOff}`}
        >
          {count.toLocaleString()}
        </span>
      ) : null}
    </button>
  );
}

/**
 * 필터 칩 — 여러 개를 함께 켜고 끄는 필터입니다.
 * 꺼짐은 회색 면, 눌림은 메인 블루 면 + 흰 글자, 건수는 이름 옆에 한 단계 약하게 붙습니다.
 * value · onChange 만 다루고, URL 쿼리 동기화는 쓰는 화면에서 맡습니다.
 */
function FilterChips({
  label,
  options,
  value,
  onChange,
  all,
  variant = 'solid',
  selection = 'multiple',
  wrap = true,
  scrollRef,
  onMouseDown,
  className = '',
}: FilterChipsProps) {
  const selected = new Set(value);
  const toggle = (target: string) => {
    if (selection === 'single') {
      onChange([target]);
      return;
    }
    const next = new Set(selected);
    if (next.has(target)) next.delete(target);
    else next.add(target);
    onChange(
      options.map((option) => option.value).filter((item) => next.has(item)),
    );
  };

  return (
    <div
      ref={scrollRef}
      onMouseDown={onMouseDown}
      role="group"
      aria-label={label}
      className={`flex items-center gap-2 ${
        wrap ? 'flex-wrap' : 'scrollbar-hidden min-w-0 overflow-x-auto'
      } ${className}`}
    >
      {all ? (
        <Chip
          pressed={value.length === 0}
          label={all.label ?? '전체'}
          count={all.count}
          variant={variant}
          onClick={() => onChange([])}
        />
      ) : null}
      {options.map((option) => (
        <Chip
          key={option.value}
          pressed={selected.has(option.value)}
          label={option.label}
          count={option.count}
          variant={variant}
          onClick={() => toggle(option.value)}
        />
      ))}
    </div>
  );
}

export { FilterChips };
export type { FilterChipOption, FilterChipsProps, FilterChipsVariant };
