'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

const GAP = 8;
const EDGE = 8;

/**
 * 호버·포커스 시 안내 문구를 보여주는 툴팁 래퍼입니다.
 * 툴팁은 body로 포탈해 부모의 overflow에 잘리지 않습니다.
 * message 가 없으면 아무 것도 감싸지 않은 것처럼 동작합니다.
 */
export function HoverTooltip({
  message,
  children,
  placement = 'top',
  className = '',
}: {
  message?: ReactNode | null;
  children: ReactNode;
  placement?: 'top' | 'bottom';
  className?: string;
}) {
  const anchorRef = useRef<HTMLSpanElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  useLayoutEffect(() => {
    if (!isOpen) return;
    const update = () => {
      const anchor = anchorRef.current;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      const width = tooltipRef.current?.offsetWidth ?? 0;
      const height = tooltipRef.current?.offsetHeight ?? 0;
      const left = Math.min(
        Math.max(EDGE, rect.left + rect.width / 2 - width / 2),
        Math.max(EDGE, window.innerWidth - width - EDGE),
      );
      // 위쪽 공간이 부족하면 아래로 뒤집습니다.
      const wantsTop = placement === 'top';
      const fitsTop = rect.top - GAP - height >= EDGE;
      const top =
        wantsTop && fitsTop ? rect.top - GAP - height : rect.bottom + GAP;
      setPos({ left, top });
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [isOpen, placement, message]);

  if (!message) return <>{children}</>;

  return (
    <>
      <span
        ref={anchorRef}
        className={`relative inline-flex ${className}`}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => {
          setIsOpen(false);
          setPos(null);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => {
          setIsOpen(false);
          setPos(null);
        }}
      >
        {children}
      </span>
      {isOpen && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={tooltipRef}
              role="tooltip"
              style={{
                position: 'fixed',
                left: pos?.left ?? -9999,
                top: pos?.top ?? -9999,
                opacity: pos ? 1 : 0,
              }}
              className="pointer-events-none z-[var(--z-overlay-top)] max-w-[min(360px,calc(100vw-16px))] rounded-lg bg-ink-950 px-2.5 py-1.5 text-[11px] leading-[1.4] font-medium break-words whitespace-pre-wrap text-white shadow-lg"
            >
              {message}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
