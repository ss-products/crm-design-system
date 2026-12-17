'use client';

/**
 * 작은 칩 묶음 필터 — 디자인시스템 공용 컴포넌트입니다.
 * (예: 지원 이력 유형 전체/정식/사전/오픈 알림, 최신순/오래된순)
 */
function SegmentedFilter<K extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: { key: K; label: string; count?: number }[];
  value: K;
  onChange: (next: K) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-0.5 rounded-lg bg-ink-100 p-0.5"
    >
      {options.map((option) => {
        const isActive = option.key === value;
        return (
          <button
            key={option.key}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(option.key)}
            className={`inline-flex h-7 items-center gap-1 rounded-md px-2.5 text-[12px] transition-colors ${
              isActive
                ? 'bg-white font-semibold text-ink-950 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                : 'font-medium text-ink-800 hover:text-ink-950'
            }`}
          >
            {option.label}
            {option.count !== undefined ? (
              <span
                className={`tabular-nums ${isActive ? 'text-blue-600' : 'text-ink-500'}`}
              >
                {option.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

type SortOrder = 'desc' | 'asc';

const SORT_OPTIONS: { key: SortOrder; label: string }[] = [
  { key: 'desc', label: '최신순' },
  { key: 'asc', label: '오래된순' },
];

/** 최신순 · 오래된순 — SegmentedFilter 의 정렬 전용 모양입니다. */
function SortToggle({
  value,
  onChange,
}: {
  value: SortOrder;
  onChange: (next: SortOrder) => void;
}) {
  return (
    <SegmentedFilter
      ariaLabel="정렬"
      options={SORT_OPTIONS}
      value={value}
      onChange={onChange}
    />
  );
}

/** 날짜 문자열 필드 기준 정렬 */
function sortByDate<T>(items: T[], at: (item: T) => string, order: SortOrder) {
  return [...items].sort((left, right) => {
    const diff = new Date(at(right)).getTime() - new Date(at(left)).getTime();
    return order === 'desc' ? diff : -diff;
  });
}

export { SegmentedFilter, SortToggle, sortByDate };
export type { SortOrder };
