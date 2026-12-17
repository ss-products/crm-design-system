'use client';

import { useEffect } from 'react';

/**
 * 좌우 스크롤 표 — 마우스로 잡아 끌어 좌우로 스크롤합니다.
 *
 * 화면 전체에 한 번만 붙이면, 표(table)를 담은 가로 스크롤 영역 어디서든 동작합니다.
 * - 버튼·링크·입력칸·체크박스 위에서 누르면 끌지 않습니다(원래 동작 유지).
 * - 5px 넘게 끌었으면 손을 뗄 때의 클릭(행 열기 등)을 한 번 막습니다.
 * - 끌지 않을 영역은 data-no-drag-scroll 을 붙입니다.
 */
const IGNORE_SELECTOR =
  'input, textarea, select, button, a, label, [contenteditable="true"], [role="checkbox"], [role="switch"], [data-no-drag-scroll]';
const DRAG_THRESHOLD = 5;

function findScrollTable(start: HTMLElement | null): HTMLElement | null {
  let node = start;
  while (node && node !== document.body) {
    const { overflowX } = window.getComputedStyle(node);
    if (
      (overflowX === 'auto' || overflowX === 'scroll') &&
      node.scrollWidth > node.clientWidth + 1 &&
      node.querySelector('table')
    )
      return node;
    node = node.parentElement;
  }
  return null;
}

export function TableDragScroll() {
  useEffect(() => {
    let container: HTMLElement | null = null;
    let startX = 0;
    let startScroll = 0;
    let dragging = false;

    const stop = () => {
      if (dragging) {
        document.body.style.removeProperty('user-select');
        document.body.style.removeProperty('cursor');
        /* 끌기를 마친 직후의 클릭은 행 열기 등으로 이어지지 않게 막습니다. */
        const block = (event: MouseEvent) => {
          event.stopPropagation();
          event.preventDefault();
        };
        window.addEventListener('click', block, { capture: true, once: true });
        window.setTimeout(
          () => window.removeEventListener('click', block, { capture: true }),
          0,
        );
      }
      container = null;
      dragging = false;
    };

    const onDown = (event: MouseEvent) => {
      if (event.button !== 0) return;
      const target = event.target as HTMLElement | null;
      if (!target || target.closest(IGNORE_SELECTOR)) return;
      container = findScrollTable(target);
      if (!container) return;
      startX = event.clientX;
      startScroll = container.scrollLeft;
      dragging = false;
    };

    const onMove = (event: MouseEvent) => {
      if (!container) return;
      if (!(event.buttons & 1)) {
        stop();
        return;
      }
      const delta = event.clientX - startX;
      if (!dragging && Math.abs(delta) < DRAG_THRESHOLD) return;
      if (!dragging) {
        dragging = true;
        document.body.style.userSelect = 'none';
        document.body.style.cursor = 'grabbing';
        window.getSelection()?.removeAllRanges();
      }
      event.preventDefault();
      container.scrollLeft = startScroll - delta;
    };

    window.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', stop);
    return () => {
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', stop);
    };
  }, []);

  return null;
}
