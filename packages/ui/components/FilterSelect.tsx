'use client';

import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useKeepInView } from '../hooks/useKeepInView';
import { SelectChevron } from './SelectChevron';

type FilterSelectProps = {
  label?: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  buttonClassName?: string;
  menuWidth?: number;
  /** 필수값 누락 등 오류 — 테두리를 빨간색으로 표시합니다(aria-invalid). */
  invalid?: boolean;
  /** 'sm' 은 표 위 필터 바처럼 촘촘한 영역에서 쓰는 축소형입니다. */
  size?: 'md' | 'sm';
};

const SIZE_CLASS = {
  md: 'text-b4-m h-9 gap-1.5 pr-3.5 pl-3',
  sm: 'h-7 gap-1 pr-2.5 pl-2 text-[12px]',
} as const;

/** 라벨 + 값 + 화살표가 하나의 필드로 묶인 필터 셀렉트입니다. */
export default function FilterSelect({
  label,
  value,
  options,
  onChange,
  menuWidth = 140,
  buttonClassName = '',
  size = 'md',
  invalid = false,
}: FilterSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  // 화면 모서리·스크롤 영역 끝에 가려지지 않게 펼치는 방향을 고칩니다.
  const popupRef = useRef<HTMLUListElement>(null);
  useKeepInView(popupRef, isOpen);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node))
        setIsOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={invalid || undefined}
        onClick={() => setIsOpen((prev) => !prev)}
        // 드롭다운 아이콘이 필드 모서리에 붙지 않도록 오른쪽 여백을 조금 더 둡니다.
        className={`flex items-center rounded-lg border bg-white transition ${SIZE_CLASS[size]} ${
          isOpen
            ? 'border-blue-500 ring-2 ring-blue-500/15'
            : 'border-ink-400 hover:border-ink-500'
        } ${buttonClassName}`}
      >
        {label ? (
          <span
            className={`shrink-0 ${size === 'sm' ? 'text-ink-900' : 'text-ink-800'}`}
          >
            {label}
          </span>
        ) : null}
        <span className="font-medium text-ink-950">{value}</span>
        <SelectChevron isOpen={isOpen} />
      </button>

      {isOpen ? (
        <ul
          ref={popupRef}
          role="listbox"
          style={{ minWidth: menuWidth }}
          className="absolute top-[calc(100%+6px)] left-0 z-30 max-h-60 overflow-y-auto overscroll-contain rounded-xl border border-ink-300 bg-white p-1 shadow-lg"
        >
          {options.map((option) => {
            const isSelected = option === value;
            return (
              <li key={option}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={`text-b4-m flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'bg-blue-50 font-semibold text-blue-600'
                      : 'text-ink-950 hover:bg-ink-50'
                  }`}
                >
                  <span className="truncate">{option}</span>
                  {isSelected ? (
                    <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
