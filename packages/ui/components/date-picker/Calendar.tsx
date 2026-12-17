'use client';

import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  WEEKDAY_LABELS,
  buildMonthGrid,
  isOutOfRange,
  parseIsoDate,
  toIsoDate,
} from './calendar-utils';
import { SelectChevron } from '../SelectChevron';

const YEAR_RANGE = 10;

type CalendarProps = {
  /** YYYY-MM-DD 또는 '' */
  value: string;
  onSelect: (value: string) => void;
  min?: string;
  max?: string;
  /** 하단 '오늘 / 선택 해제' 버튼 노출 여부 */
  showFooter?: boolean;
};

export function Calendar({
  value,
  onSelect,
  min,
  max,
  showFooter = true,
}: CalendarProps) {
  const todayIso = toIsoDate(new Date());
  const selected = parseIsoDate(value);
  const base = selected ?? new Date();

  const [viewYear, setViewYear] = useState(base.getFullYear());
  const [viewMonth, setViewMonth] = useState(base.getMonth());
  // 값이 밖에서 바뀌면(다른 날짜 선택·초기화) 보이는 달도 맞춰 옮깁니다.
  const [syncedValue, setSyncedValue] = useState(value);
  if (value !== syncedValue) {
    setSyncedValue(value);
    if (selected) {
      setViewYear(selected.getFullYear());
      setViewMonth(selected.getMonth());
    }
  }

  const cells = useMemo(
    () => buildMonthGrid(viewYear, viewMonth),
    [viewMonth, viewYear],
  );

  const years = useMemo(() => {
    const current = new Date().getFullYear();
    const from = Math.min(current - YEAR_RANGE, viewYear);
    const to = Math.max(current + YEAR_RANGE, viewYear);
    return Array.from({ length: to - from + 1 }, (_, index) => from + index);
  }, [viewYear]);

  const moveMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  return (
    <div className="w-full p-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => moveMonth(-1)}
          aria-label="이전 달"
          className="flex h-7 w-7 items-center justify-center rounded-md text-ink-700 transition hover:bg-ink-100 hover:text-ink-900"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="flex items-center gap-1">
          <span className="relative inline-block">
            <select
              value={viewYear}
              onChange={(event) => setViewYear(Number(event.target.value))}
              aria-label="연도 선택"
              className="appearance-none rounded-md py-0.5 pr-6 pl-1 text-sm font-semibold text-ink-900 transition hover:bg-ink-100 focus:outline-none"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}년
                </option>
              ))}
            </select>
            <SelectChevron className="absolute top-1/2 right-1 -translate-y-1/2" />
          </span>
          <span className="relative inline-block">
            <select
              value={viewMonth}
              onChange={(event) => setViewMonth(Number(event.target.value))}
              aria-label="월 선택"
              className="appearance-none rounded-md py-0.5 pr-6 pl-1 text-sm font-semibold text-ink-900 transition hover:bg-ink-100 focus:outline-none"
            >
              {Array.from({ length: 12 }, (_, index) => (
                <option key={index} value={index}>
                  {index + 1}월
                </option>
              ))}
            </select>
            <SelectChevron className="absolute top-1/2 right-1 -translate-y-1/2" />
          </span>
        </div>

        <button
          type="button"
          onClick={() => moveMonth(1)}
          aria-label="다음 달"
          className="flex h-7 w-7 items-center justify-center rounded-md text-ink-700 transition hover:bg-ink-100 hover:text-ink-900"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="mt-2 grid grid-cols-7 text-center">
        {WEEKDAY_LABELS.map((label, index) => (
          <span
            key={label}
            className={`py-1 text-[11px] font-semibold ${
              index === 0
                ? 'text-rose-400'
                : index === 6
                  ? 'text-blue-400'
                  : 'text-ink-500'
            }`}
          >
            {label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-0.5">
        {cells.map((cell) => {
          const disabled = isOutOfRange(cell.iso, min, max);
          const isSelected = Boolean(value) && cell.iso === value;
          const isToday = cell.iso === todayIso;
          return (
            <button
              key={cell.iso}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(cell.iso)}
              className={`mx-auto flex h-8 w-8 items-center justify-center rounded-lg text-sm transition ${
                isSelected
                  ? 'bg-blue-500 font-semibold text-white hover:bg-blue-600'
                  : cell.isCurrentMonth
                    ? 'text-ink-900 hover:bg-ink-100'
                    : 'text-ink-400 hover:bg-ink-50'
              } ${
                !isSelected && isToday
                  ? 'font-semibold text-blue-600 ring-1 ring-blue-200'
                  : ''
              } disabled:cursor-not-allowed disabled:text-ink-300 disabled:hover:bg-transparent`}
            >
              {cell.date.getDate()}
            </button>
          );
        })}
      </div>

      {showFooter ? (
        <div className="mt-2 flex items-center justify-between border-t border-ink-100 pt-2">
          <button
            type="button"
            onClick={() => onSelect('')}
            className="rounded-md px-2 py-1 text-xs font-medium text-ink-500 transition hover:bg-ink-100 hover:text-ink-800"
          >
            선택 해제
          </button>
          <button
            type="button"
            disabled={isOutOfRange(todayIso, min, max)}
            onClick={() => onSelect(todayIso)}
            className="rounded-md px-2 py-1 text-xs font-semibold text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:text-ink-400 disabled:hover:bg-transparent"
          >
            오늘
          </button>
        </div>
      ) : null}
    </div>
  );
}
