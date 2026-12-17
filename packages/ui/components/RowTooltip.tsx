'use client';

import { useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';

const OFFSET = 14;
const EDGE = 160;

/**
 * 표의 행 전체에 붙는 툴팁 — 마우스를 따라다닙니다(HoverTooltip 과 같은 모양).
 * 행 안의 링크 · 버튼 위에서는 그쪽 안내와 겹치지 않게 숨깁니다.
 */
export function useRowTooltip() {
  const [tip, setTip] = useState<{
    message: string;
    x: number;
    y: number;
  } | null>(null);

  const rowTooltipProps = (message: string | null) =>
    message
      ? {
          onMouseMove: (event: MouseEvent<HTMLElement>) => {
            if ((event.target as HTMLElement).closest('a, button')) {
              setTip(null);
              return;
            }
            setTip({ message, x: event.clientX, y: event.clientY });
          },
          onMouseLeave: () => setTip(null),
        }
      : {};

  const rowTooltip =
    tip && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="tooltip"
            style={{
              left: Math.min(tip.x + OFFSET, window.innerWidth - EDGE),
              top: tip.y + OFFSET,
            }}
            className="pointer-events-none fixed z-[var(--z-overlay-top)] rounded-lg bg-ink-950 px-2.5 py-1.5 text-[11px] leading-[1.4] font-medium whitespace-nowrap text-white shadow-lg"
          >
            {tip.message}
          </div>,
          document.body,
        )
      : null;

  return { rowTooltipProps, rowTooltip };
}
