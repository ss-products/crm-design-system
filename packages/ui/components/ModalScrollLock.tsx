'use client';

import { useEffect } from 'react';

/**
 * 모달 배경 스크롤 잠금 — 디자인시스템 공통 규칙입니다.
 *
 * 화면 전체에 한 번만 붙이면, 모달이 떠 있는 동안 모달 안쪽만 스크롤됩니다.
 * - `fixed inset-0` 오버레이나 aria-modal 을 쓴 모달은 따로 할 일이 없습니다.
 * - 화면 일부만 덮는 오버레이에는 data-modal-overlay 를 붙입니다.
 * - 메뉴를 닫기 위한 투명 막처럼 모달이 아닌 것에는 data-scroll-lock="off" 를 붙입니다.
 */
const OVERLAY_SELECTOR =
  '.fixed.inset-0:not([data-scroll-lock="off"]), [aria-modal="true"], [data-modal-overlay]';
const SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

/** 닫힌 채 DOM 에 남아 있는 모달(투명 · pointer-events 없음)은 열린 것으로 보지 않습니다. */
function isModalOpen(): boolean {
  return Array.from(document.querySelectorAll(OVERLAY_SELECTOR)).some((el) => {
    if (!el.getClientRects().length) return false;
    const style = window.getComputedStyle(el);
    return style.pointerEvents !== 'none' && style.visibility !== 'hidden';
  });
}

/** 가장 가까운 고정 요소(모달 · 팝오버) 안에 그 방향으로 더 스크롤할 곳이 있는지 봅니다. */
function canScrollInside(start: EventTarget | null, dx: number, dy: number) {
  const vertical = Math.abs(dy) >= Math.abs(dx);
  const delta = vertical ? dy : dx;
  let node = start instanceof Element ? start : null;
  while (node && node !== document.body) {
    const style = window.getComputedStyle(node);
    const overflow = vertical ? style.overflowY : style.overflowX;
    if (overflow === 'auto' || overflow === 'scroll') {
      const position = vertical ? node.scrollTop : node.scrollLeft;
      const max = vertical
        ? node.scrollHeight - node.clientHeight
        : node.scrollWidth - node.clientWidth;
      if (delta > 0 ? position < max - 1 : position > 0) return true;
    }
    if (style.position === 'fixed') return false;
    node = node.parentElement;
  }
  return false;
}

export function ModalScrollLock() {
  useEffect(() => {
    let locked = false;
    let frame = 0;
    let touch = { x: 0, y: 0 };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      if (!canScrollInside(event.target, event.deltaX, event.deltaY))
        event.preventDefault();
    };
    const onTouchStart = (event: TouchEvent) => {
      touch = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    };
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1 || !event.cancelable) return;
      const { clientX, clientY } = event.touches[0];
      const dx = touch.x - clientX;
      const dy = touch.y - clientY;
      touch = { x: clientX, y: clientY };
      if (!canScrollInside(event.target, dx, dy)) event.preventDefault();
    };
    // 모달을 연 뒤 초점이 배경에 남아 있을 때, 키보드로 배경이 움직이지 않게 합니다.
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (!SCROLL_KEYS.has(event.key) || !(target instanceof Element)) return;
      if (
        target.closest(
          `${OVERLAY_SELECTOR}, input, textarea, select, button, a, [role], [contenteditable="true"]`,
        )
      )
        return;
      if (target === document.body || target.closest('main'))
        event.preventDefault();
    };

    const setLocked = (next: boolean) => {
      if (next === locked) return;
      locked = next;
      document.documentElement.toggleAttribute('data-modal-open', next);
      if (next) {
        document.addEventListener('wheel', onWheel, { passive: false });
        document.addEventListener('touchstart', onTouchStart, {
          passive: true,
        });
        document.addEventListener('touchmove', onTouchMove, { passive: false });
        document.addEventListener('keydown', onKeyDown);
      } else {
        document.removeEventListener('wheel', onWheel);
        document.removeEventListener('touchstart', onTouchStart);
        document.removeEventListener('touchmove', onTouchMove);
        document.removeEventListener('keydown', onKeyDown);
      }
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setLocked(isModalOpen());
      });
    };

    const observer = new MutationObserver(schedule);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    });
    window.addEventListener('resize', schedule);
    schedule();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      setLocked(false);
    };
  }, []);

  return null;
}
