'use client';

import { useLayoutEffect, type RefObject } from 'react';

/**
 * 버튼에 붙어 뜨는 팝오버(메뉴·설정)를 화면 안에 들어오게 놓습니다.
 *
 * - 아래 공간이 모자라면 버튼 위로 올립니다.
 * - 좌우는 화면 가장자리에서 margin 만큼 안쪽으로 붙잡아 둡니다.
 *
 * 팝오버는 처음에 `visibility: hidden` 으로 그려 두면, 크기를 잰 뒤 자리를 잡고 보여 줍니다.
 * (상태를 바꾸지 않고 DOM 스타일만 고치므로 다시 그리지 않습니다.)
 */
export function useFloatingPosition(
  anchor: DOMRect | null,
  floatingRef: RefObject<HTMLElement | null>,
  {
    gap = 6,
    margin = 8,
    align = 'end',
  }: { gap?: number; margin?: number; align?: 'start' | 'end' } = {},
) {
  useLayoutEffect(() => {
    const element = floatingRef.current;
    if (!anchor || !element) return;

    const { width, height } = element.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const preferredLeft = align === 'end' ? anchor.right - width : anchor.left;
    const left = Math.min(
      Math.max(margin, preferredLeft),
      Math.max(margin, viewportWidth - width - margin),
    );

    const below = anchor.bottom + gap;
    const above = anchor.top - gap - height;
    const top =
      below + height <= viewportHeight - margin
        ? below
        : above >= margin
          ? above
          : Math.max(margin, viewportHeight - height - margin);

    element.style.left = `${left}px`;
    element.style.top = `${top}px`;
    element.style.visibility = 'visible';
  }, [anchor, floatingRef, gap, margin, align]);
}

/** 자리를 잡기 전 첫 그림에 쓰는 스타일입니다. */
export const FLOATING_INITIAL_STYLE = {
  top: 0,
  left: 0,
  visibility: 'hidden',
} as const;
