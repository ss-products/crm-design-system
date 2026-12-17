'use client';

import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { Checkbox } from './Checkbox';
import { useKeepInView } from '../hooks/useKeepInView';
import { SelectChevron } from './SelectChevron';

type Option = {
  value: string;
  label: string;
  /** 라벨 아래에 작게 붙는 보조 설명 (예: 직급 · 전화번호 · 이메일) */
  description?: string;
};

type MultiSelectProps = {
  values: string[];
  onChange: (values: string[]) => void;
  options: Option[];
  placeholder?: string;
  /** 필수값 누락 등 오류 — 테두리를 빨간색으로 표시합니다(aria-invalid). */
  invalid?: boolean;
};

export function MultiSelect({
  values,
  onChange,
  options,
  placeholder = '선택안함',
  invalid = false,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  // 화면 모서리·스크롤 영역 끝에 가려지지 않게 펼치는 방향을 고칩니다.
  const popupRef = useRef<HTMLDivElement>(null);
  useKeepInView(popupRef, isOpen);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? options.filter((o) =>
        `${o.label} ${o.description ?? ''}`
          .toLowerCase()
          .includes(normalizedQuery),
      )
    : options;

  const toggle = (value: string) => {
    onChange(
      values.includes(value)
        ? values.filter((v) => v !== value)
        : [...values, value],
    );
  };

  const selectedLabels = values
    .map((v) => options.find((o) => o.value === v)?.label)
    .filter((l): l is string => Boolean(l));

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={invalid || undefined}
        className={`flex h-11 w-full items-center justify-between gap-2 rounded-lg border bg-white pr-3.5 pl-3 text-sm transition-colors ${
          isOpen
            ? 'border-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.08)]'
            : 'border-ink-400 hover:border-ink-500'
        }`}
      >
        <span
          className={`truncate ${selectedLabels.length ? 'text-ink-950' : 'text-ink-700'}`}
        >
          {selectedLabels.length === 0
            ? placeholder
            : selectedLabels.length === 1
              ? selectedLabels[0]
              : `${selectedLabels[0]} 외 ${selectedLabels.length - 1}명`}
        </span>
        <SelectChevron isOpen={isOpen} />
      </button>

      {isOpen ? (
        <div
          ref={popupRef}
          className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl border border-ink-300 bg-white shadow-lg"
        >
          <div className="border-b border-ink-100 p-2">
            <div className="flex h-9 items-center gap-2 rounded-lg border border-ink-400 bg-white px-2.5 focus-within:border-blue-400">
              <Search className="h-3.5 w-3.5 shrink-0 text-ink-800" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="검색..."
                className="w-full min-w-0 border-0 bg-transparent text-sm text-ink-950 outline-none placeholder:font-normal placeholder:text-ink-700"
              />
            </div>
          </div>
          <div className="max-h-60 overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <p className="px-3 py-2 text-sm text-ink-700">검색 결과 없음</p>
            ) : (
              filtered.map((option) => (
                <div
                  key={option.value}
                  className={`rounded-lg px-2.5 py-2 transition-colors ${values.includes(option.value) ? 'bg-blue-50/60' : 'hover:bg-ink-50'}`}
                >
                  <Checkbox
                    checked={values.includes(option.value)}
                    onChange={() => toggle(option.value)}
                    className="w-full items-start"
                  >
                    <span className="flex min-w-0 flex-col gap-0.5 text-left">
                      <span className="truncate text-sm text-ink-950">
                        {option.label}
                      </span>
                      {option.description ? (
                        <span className="truncate text-[12px] text-ink-700">
                          {option.description}
                        </span>
                      ) : null}
                    </span>
                  </Checkbox>
                </div>
              ))
            )}
          </div>
          {values.length > 0 ? (
            <div className="border-t border-ink-100 p-2">
              <button
                type="button"
                onClick={() => onChange([])}
                className="text-sm text-ink-500 hover:text-ink-800"
              >
                선택 해제
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
