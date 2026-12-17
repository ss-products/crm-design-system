'use client';

import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { SpotlightRect } from './SpotlightMask';

type Placement = 'right' | 'left' | 'top';
type Tone = 'light' | 'dark';

const TAIL: Record<Placement, string> = {
  right:
    'top-[22px] -left-[7px] border-y-[4px] border-r-[7px] border-y-transparent',
  left: 'top-[22px] -right-[7px] border-y-[4px] border-l-[7px] border-y-transparent',
  top: '-bottom-[7px] left-6 border-x-[4px] border-t-[7px] border-x-transparent',
};
/** 꼬리 색 — 말풍선 배경과 같은 색 */
const TAIL_COLOR: Record<Tone, Record<Placement, string>> = {
  light: {
    right: 'border-r-white',
    left: 'border-l-white',
    top: 'border-t-white',
  },
  dark: {
    right: 'border-r-ink-950',
    left: 'border-l-ink-950',
    top: 'border-t-ink-950',
  },
};
const BUBBLE_TONE: Record<Tone, string> = {
  light: 'bg-white shadow-[0_12px_32px_rgba(15,23,42,0.18)]',
  dark: 'bg-ink-950 text-white shadow-[0_12px_32px_rgba(15,23,42,0.35)]',
};
/** 위에 둘 때 화면 오른쪽에 가까우면 말풍선을 대상 오른쪽 끝에 맞춥니다(화면 밖으로 잘리지 않게). */
const TAIL_TOP_END =
  '-bottom-[7px] right-4 border-x-[4px] border-t-[7px] border-x-transparent';

/**
 * 가이드 말풍선 — 비춘 요소(rect) 옆에 꼬리를 달고 뜹니다.
 * 딤(SpotlightMask)보다 위 높이(--z-overlay-top)라 가려지지 않습니다.
 */
export function SpotlightBubble({
  rect,
  placement = 'right',
  gap = 20,
  width = 'w-[280px]',
  label = '가이드 안내',
  align = 'start',
  below,
  tone = 'light',
  children,
}: {
  rect: SpotlightRect | null;
  placement?: Placement;
  gap?: number;
  /** tailwind 너비 클래스 */
  width?: string;
  label?: string;
  /** 왼쪽 · 오른쪽에 둘 때 세로 위치 — start: 대상 위쪽에 맞춤, center: 대상 가운데 */
  align?: 'start' | 'center';
  /** 이 말풍선 바로 아래에 이어서 띄울 작은 말풍선(할 일 안내 등) */
  below?: ReactNode;
  /** light: 흰 말풍선(기본), dark: 진한 말풍선 — 딤 없이 띄울 때 잘 보이게 */
  tone?: Tone;
  children: ReactNode;
}) {
  if (!rect || typeof document === 'undefined') return null;

  const isCenter = align === 'center' && placement !== 'top';
  const isTopEnd =
    placement === 'top' && rect.left + rect.width / 2 > window.innerWidth / 2;
  const top = isCenter ? rect.top + rect.height / 2 : rect.top - 6;
  const style =
    placement === 'right'
      ? { top, left: rect.left + rect.width + gap }
      : placement === 'left'
        ? { top, right: window.innerWidth - rect.left + gap }
        : isTopEnd
          ? {
              bottom: window.innerHeight - rect.top + gap,
              right: Math.max(8, window.innerWidth - rect.left - rect.width),
            }
          : { bottom: window.innerHeight - rect.top + gap, left: rect.left };

  return createPortal(
    <div
      className={`fixed z-[var(--z-overlay-top)] flex flex-col gap-2 ${width} ${
        isCenter ? '-translate-y-1/2' : ''
      }`}
      style={style}
    >
      <div
        role="dialog"
        aria-label={label}
        className={`bubble-in relative rounded-2xl p-4 ${BUBBLE_TONE[tone]}`}
      >
        <span
          aria-hidden="true"
          className={`absolute h-0 w-0 ${isTopEnd ? TAIL_TOP_END : TAIL[placement]} ${TAIL_COLOR[tone][placement]}`}
        />
        {children}
      </div>
      {below ? (
        <div className="bubble-in rounded-2xl bg-white px-4 py-3 shadow-[0_12px_32px_rgba(15,23,42,0.18)]">
          {below}
        </div>
      ) : null}
    </div>,
    document.body,
  );
}
