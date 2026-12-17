'use client';

import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { SelectChevron } from './SelectChevron';

type DropdownSelectOption = {
  value: string;
  label: string;
};

type DropdownSelectProps = {
  value: string;
  options: DropdownSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  align?: 'left' | 'right';
  className?: string;
  buttonClassName?: string;
  menuClassName?: string;
  menuMinWidth?: number;
  /** 필수값 누락 등 오류 — 테두리를 빨간색으로 표시합니다(aria-invalid). */
  invalid?: boolean;
};

type MenuPosition = {
  top: number;
  left: number;
  minWidth: number;
};

const MENU_WIDTH = 160;
const GAP = 8;

export function DropdownSelect({
  value,
  options,
  onChange,
  placeholder = '선택',
  align = 'left',
  className = '',
  buttonClassName = '',
  menuClassName = '',
  menuMinWidth = MENU_WIDTH,
  invalid = false,
}: DropdownSelectProps) {
  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<MenuPosition | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const selected = options.find((option) => option.value === value);
  const buttonLabel = selected?.label ?? placeholder;

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        ref.current &&
        !ref.current.contains(target) &&
        (!menuRef.current || !menuRef.current.contains(target))
      ) {
        setOpen(false);
        setMenuPos(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (menuRef.current && event.target instanceof Node) {
        if (menuRef.current.contains(event.target)) return;
      }
      setOpen(false);
      setMenuPos(null);
    };
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, [open]);

  const handleToggle = () => {
    if (open) {
      setOpen(false);
      setMenuPos(null);
      return;
    }
    const rect = ref.current?.querySelector('button')?.getBoundingClientRect();
    if (!rect) return;
    const menuWidth = Math.max(rect.width, MENU_WIDTH, menuMinWidth);
    const menuHeight = options.length * 40 + 8;
    const left =
      align === 'right'
        ? Math.max(GAP, rect.right - menuWidth)
        : Math.min(
            Math.max(GAP, rect.left),
            window.innerWidth - menuWidth - GAP,
          );
    const downTop = rect.bottom + GAP;
    const upTop = rect.top - menuHeight - GAP;
    const top =
      downTop + menuHeight + GAP > window.innerHeight && upTop > GAP
        ? upTop
        : downTop;
    setMenuPos({ top, left, minWidth: menuWidth });
    setOpen(true);
  };

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={handleToggle}
        aria-invalid={invalid || undefined}
        className={`flex min-w-0 items-center justify-between gap-3 rounded-lg border border-ink-300 bg-white py-2 pr-3.5 pl-3.5 text-sm text-ink-950 transition hover:border-ink-400 hover:bg-ink-50 ${buttonClassName}`}
      >
        <span className="truncate">{buttonLabel}</span>
        <SelectChevron isOpen={open} />
      </button>
      {open && menuPos && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={menuRef}
              className={`fixed z-50 overflow-x-hidden overflow-y-auto rounded-2xl border border-ink-300 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.14)] ${menuClassName}`}
              style={{
                top: menuPos.top,
                left: menuPos.left,
                minWidth: menuPos.minWidth,
                maxHeight: 'min(420px, calc(100vh - 16px))',
              }}
            >
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                    setMenuPos(null);
                  }}
                  className={`text-b3-r block w-full px-4 py-2 text-left whitespace-nowrap hover:bg-ink-50 ${
                    option.value === value
                      ? 'text-b3-sb text-blue-500'
                      : 'text-ink-950'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
