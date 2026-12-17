'use client';

import type { InputHTMLAttributes } from 'react';
import { Search, X } from 'lucide-react';

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  wrapperClassName?: string;
  variant?: 'pill' | 'box';
  iconClassName?: string;
  /** autoFocus·onKeyDown·aria 속성 등 input 에 그대로 넘길 속성 */
  inputProps?: Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'value' | 'onChange' | 'className' | 'placeholder' | 'type'
  >;
};

export function SearchInput({
  value,
  onChange,
  placeholder = '검색',
  className,
  wrapperClassName = '',
  variant = 'pill',
  iconClassName,
  inputProps,
}: SearchInputProps) {
  if (variant === 'box') {
    return (
      <div
        className={`flex h-9 items-center gap-2 rounded-lg border border-ink-400 bg-white px-3 transition focus-within:ring-2 focus-within:ring-blue-500/15 ${wrapperClassName}`}
      >
        <span className="text-ink-900">
          <Search className={iconClassName ?? 'h-4 w-4'} strokeWidth={2} />
        </span>
        <input
          {...inputProps}
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`min-w-0 flex-1 bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-700 ${className ?? ''}`}
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="검색어 지우기"
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-ink-700 transition hover:bg-ink-300 hover:text-ink-900"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-9 items-center rounded-lg border border-ink-400 bg-white transition focus-within:ring-2 focus-within:ring-blue-500/15 ${wrapperClassName}`}
    >
      <span className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-900">
        <Search className={iconClassName ?? 'h-4 w-4'} strokeWidth={2} />
      </span>
      <input
        {...inputProps}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-full min-w-0 bg-transparent pr-8 pl-9 text-sm text-ink-900 outline-none placeholder:text-ink-700 ${className ?? 'w-52'}`}
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="검색어 지우기"
          className="absolute right-2 flex h-5 w-5 items-center justify-center rounded-full text-ink-700 transition hover:bg-ink-300 hover:text-ink-900"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      ) : null}
    </div>
  );
}
