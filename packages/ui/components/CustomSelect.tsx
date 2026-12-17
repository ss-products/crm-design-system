'use client';

import { SelectChevron } from './SelectChevron';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  FLOATING_INITIAL_STYLE,
  useFloatingPosition,
} from '../hooks/useFloatingPosition';

type Option = {
  value: string;
  label: string;
};

type CustomSelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  /** 제공 시 드롭다운 하단에 관리 버튼 표시 */
  onManage?: () => void;
  manageLabel?: string;
  disabled?: boolean;
  /** 필수값 누락 등 오류 — 테두리를 빨간색으로 표시합니다(aria-invalid). */
  invalid?: boolean;
  /** false 면 목록 맨 위 "선택안함"(빈 값) 항목을 빼고, 값이 꼭 하나 골라져 있게 합니다. */
  allowEmpty?: boolean;
  /** md: 높이 44px(기본) · lg: 높이 48px · 15px 글자(등록 폼의 카테고리) */
  size?: 'md' | 'lg';
};

const TRIGGER_SIZE = {
  md: 'h-11 pl-3 text-sm',
  lg: 'h-12 pl-4 text-[15px]',
} as const;

export function CustomSelect({
  value,
  onChange,
  options,
  placeholder = '선택안함',
  onManage,
  manageLabel = '+ 카테고리 추가 및 관리',
  disabled = false,
  invalid = false,
  allowEmpty = true,
  size = 'md',
}: CustomSelectProps) {
  /*
   * 목록은 body 에 띄웁니다(모달 · 스크롤 영역 · overflow-hidden 부모에 잘리거나 가려지지 않게).
   * 아래 공간이 모자라면 위로 펼칩니다. 스크롤 · 창 크기 변경 시에는 닫습니다.
   */
  const [anchor, setAnchor] = useState<DOMRect | null>(null);
  const isOpen = anchor !== null;
  const setIsOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const value = typeof next === 'function' ? next(isOpen) : next;
    setAnchor(value ? (ref.current?.getBoundingClientRect() ?? null) : null);
  };
  const popupRef = useRef<HTMLDivElement>(null);
  useFloatingPosition(anchor, popupRef, { align: 'start', gap: 4 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!anchor) return;
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (ref.current?.contains(target) || popupRef.current?.contains(target))
        return;
      setAnchor(null);
    };
    const close = (event: Event) => {
      // 목록 자체를 스크롤할 때는 닫지 않습니다.
      if (popupRef.current?.contains(event.target as Node)) return;
      setAnchor(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAnchor(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, [anchor]);

  const selectedLabel = options.find((o) => o.value === value)?.label;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        disabled={disabled}
        aria-invalid={invalid || undefined}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-3 rounded-lg border bg-white pr-3.5 transition outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${TRIGGER_SIZE[size]} ${
          invalid
            ? 'border-rose-300 focus-visible:border-rose-400 focus-visible:ring-rose-500/15'
            : 'border-ink-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/15'
        }`}
      >
        <span
          className={
            selectedLabel ? 'text-ink-950' : 'font-normal text-ink-700'
          }
        >
          {selectedLabel ?? placeholder}
        </span>
        <SelectChevron isOpen={isOpen} />
      </button>

      {anchor && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={popupRef}
              role="listbox"
              style={{ ...FLOATING_INITIAL_STYLE, width: anchor.width }}
              className="fixed z-[calc(var(--z-dialog)+20)] max-h-[min(320px,calc(100vh-16px))] overflow-y-auto rounded-lg border border-ink-300 bg-white p-1 shadow-lg"
            >
              {allowEmpty ? (
                <button
                  type="button"
                  onClick={() => {
                    onChange('');
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center rounded-md px-3 py-2.5 text-left text-sm hover:bg-ink-50 ${
                    !value
                      ? 'bg-ink-100 font-semibold text-ink-950'
                      : 'text-ink-800'
                  }`}
                >
                  {placeholder}
                </button>
              ) : null}
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center rounded-md px-3 py-2.5 text-left text-sm hover:bg-ink-50 ${
                    value === option.value
                      ? 'bg-ink-100 font-semibold text-ink-950'
                      : 'text-ink-950'
                  }`}
                >
                  {option.label}
                </button>
              ))}
              {onManage ? (
                <>
                  <div className="my-1 border-t border-ink-100" />
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onManage();
                    }}
                    className="flex w-full items-center gap-1 rounded-md px-3 py-2.5 text-sm font-semibold text-blue-600 hover:bg-ink-50"
                  >
                    {manageLabel}
                  </button>
                </>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
