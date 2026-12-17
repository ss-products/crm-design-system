'use client';

import { useEffect, useRef, useState } from 'react';
import { Clock } from 'lucide-react';
import { AnchoredPopover } from './AnchoredPopover';

const HOURS = Array.from({ length: 24 }, (_, index) =>
  String(index).padStart(2, '0'),
);
const MINUTES = Array.from({ length: 60 }, (_, index) =>
  String(index).padStart(2, '0'),
);

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

type TimeFieldProps = {
  /** 'HH:mm' 형식입니다. 값이 없으면 placeholder 를 보여줍니다. */
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  ariaLabel: string;
  placeholder?: string;
  className?: string;
  /** 필수값 누락 등 오류 — 테두리를 빨간색으로 표시합니다(aria-invalid). */
  invalid?: boolean;
};

/**
 * 시·분을 목록에서 고르는 시간 선택 필드입니다.
 * 목록은 body 로 포털해 띄우므로 스크롤 영역 안에서도 잘리지 않습니다.
 */
export function TimeField({
  value,
  onChange,
  disabled = false,
  ariaLabel,
  placeholder = '시간 선택',
  className = '',
  invalid = false,
}: TimeFieldProps) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const hourListRef = useRef<HTMLDivElement>(null);
  const minuteListRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const isValid = TIME_PATTERN.test(value);
  const [hour, minute] = isValid ? value.split(':') : ['', ''];

  /* 목록을 열면 고른 값이 바로 보이도록 해당 항목으로 스크롤합니다. */
  useEffect(() => {
    if (!isOpen) return;
    const scrollToSelected = (list: HTMLDivElement | null) => {
      const selected = list?.querySelector('[data-selected="true"]');
      selected?.scrollIntoView({ block: 'center' });
    };
    scrollToSelected(hourListRef.current);
    scrollToSelected(minuteListRef.current);
  }, [isOpen]);

  const optionClass = (selected: boolean) =>
    `w-full rounded-md px-2 py-1.5 text-center text-sm transition ${
      selected
        ? 'bg-blue-500 font-semibold text-white'
        : 'text-ink-950 hover:bg-ink-50'
    }`;

  return (
    <div ref={anchorRef} className={`relative ${className}`}>
      <button
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={invalid || undefined}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex h-10 w-full items-center justify-between gap-2 rounded-lg border px-3 text-sm transition ${
          disabled
            ? 'cursor-not-allowed border-ink-300 bg-ink-50 text-ink-500'
            : `border-ink-300 bg-white hover:border-ink-400 ${
                isOpen ? 'border-blue-500 ring-2 ring-blue-500/15' : ''
              } ${isValid ? 'text-ink-950' : 'text-ink-700'}`
        }`}
      >
        <span>{isValid ? value : placeholder}</span>
        <Clock className="h-4 w-4 shrink-0 text-ink-800" strokeWidth={1.75} />
      </button>

      <AnchoredPopover
        anchorRef={anchorRef}
        open={isOpen && !disabled}
        onClose={() => setIsOpen(false)}
        width={176}
      >
        <div className="flex p-2" role="listbox" aria-label={ariaLabel}>
          <div
            ref={hourListRef}
            className="max-h-56 flex-1 scrollbar-thin overflow-y-auto pr-1"
          >
            {HOURS.map((item) => (
              <button
                key={item}
                type="button"
                role="option"
                aria-selected={hour === item}
                data-selected={hour === item}
                onClick={() => onChange(`${item}:${minute || '00'}`)}
                className={optionClass(hour === item)}
              >
                {item}시
              </button>
            ))}
          </div>
          <div
            ref={minuteListRef}
            className="max-h-56 flex-1 scrollbar-thin overflow-y-auto pl-1"
          >
            {MINUTES.map((item) => (
              <button
                key={item}
                type="button"
                role="option"
                aria-selected={minute === item}
                data-selected={minute === item}
                onClick={() => {
                  onChange(`${hour || '00'}:${item}`);
                  setIsOpen(false);
                }}
                className={optionClass(minute === item)}
              >
                {item}분
              </button>
            ))}
          </div>
        </div>
      </AnchoredPopover>
    </div>
  );
}
