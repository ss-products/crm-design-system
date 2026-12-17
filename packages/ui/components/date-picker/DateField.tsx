'use client';

import { useRef, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { AnchoredPopover } from '../AnchoredPopover';
import { Calendar } from './Calendar';
import { formatDisplayDate, normalizeTypedDate } from './calendar-utils';

const POPOVER_WIDTH = 280;

type DateFieldProps = {
  /** YYYY-MM-DD 또는 '' */
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  ariaLabel?: string;
  /** 필수값 누락 등 오류 — 테두리를 빨간색으로 표시합니다(aria-invalid). */
  invalid?: boolean;
};

/**
 * 네이티브 `input[type=date]` 를 대체하는 커스텀 날짜 입력입니다.
 * 값 형식(YYYY-MM-DD)은 그대로라 기존 로직을 바꾸지 않아도 됩니다.
 * 직접 타이핑(2026.8.5 / 20260805)도 허용하고, 달력은 body로 포털돼 잘리지 않습니다.
 */
export function DateField({
  value,
  onChange,
  min,
  max,
  disabled = false,
  placeholder = 'YYYY.MM.DD',
  className = '',
  ariaLabel,
  invalid = false,
}: DateFieldProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const commitDraft = () => {
    if (draft === null) return;
    const trimmed = draft.trim();
    if (!trimmed) onChange('');
    else {
      const normalized = normalizeTypedDate(trimmed);
      if (normalized) onChange(normalized);
    }
    setDraft(null);
  };

  return (
    <div
      ref={triggerRef}
      aria-invalid={invalid || undefined}
      className={`flex h-10 items-center gap-2 rounded-lg border border-ink-300 bg-white px-3 text-sm text-ink-900 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/15 ${
        disabled ? 'cursor-not-allowed bg-ink-50 text-ink-500' : ''
      } ${className}`}
    >
      <input
        type="text"
        inputMode="numeric"
        aria-label={ariaLabel}
        disabled={disabled}
        placeholder={placeholder}
        value={draft ?? formatDisplayDate(value)}
        onChange={(event) => setDraft(event.target.value)}
        onFocus={() => setOpen(true)}
        onBlur={commitDraft}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            commitDraft();
            setOpen(false);
          }
        }}
        className="w-full min-w-0 bg-transparent placeholder:font-normal placeholder:text-ink-700 focus:outline-none disabled:cursor-not-allowed"
      />
      <button
        type="button"
        tabIndex={-1}
        disabled={disabled}
        aria-label="달력 열기"
        onClick={() => setOpen((prev) => !prev)}
        className="shrink-0 text-ink-500 transition hover:text-ink-800 disabled:cursor-not-allowed"
      >
        <CalendarDays size={16} />
      </button>

      <AnchoredPopover
        anchorRef={triggerRef}
        open={open && !disabled}
        onClose={() => {
          commitDraft();
          setOpen(false);
        }}
        width={POPOVER_WIDTH}
      >
        <Calendar
          value={value}
          min={min}
          max={max}
          onSelect={(next) => {
            setDraft(null);
            onChange(next);
            if (next) setOpen(false);
          }}
        />
      </AnchoredPopover>
    </div>
  );
}
