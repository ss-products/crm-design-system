'use client';

import { useLayoutEffect, type RefObject } from 'react';

/** 화면이나 스크롤 영역 끝에서 남겨 둘 여백 */
const MARGIN = 8;

/** 팝업을 가둘 수 있는 가장 가까운 스크롤 영역과 화면이 겹치는 범위 */
function visibleBounds(element: HTMLElement) {
  let top = 0;
  let left = 0;
  let right = window.innerWidth;
  let bottom = window.innerHeight;
  let node = element.parentElement;
  while (node && node !== document.body) {
    const style = window.getComputedStyle(node);
    const clips = /(auto|scroll|hidden|clip)/.test(
      `${style.overflowX}${style.overflowY}`,
    );
    if (clips) {
      const rect = node.getBoundingClientRect();
      top = Math.max(top, rect.top);
      left = Math.max(left, rect.left);
      right = Math.min(right, rect.right);
      bottom = Math.min(bottom, rect.bottom);
    }
    node = node.parentElement;
  }
  return { top, left, right, bottom };
}

/**
 * 버튼 아래로 펼치는 드롭다운(`absolute top-full` 형태)이 화면 모서리나
 * 스크롤 영역 끝에 가려지지 않게 자리를 고칩니다.
 *
 * - 아래 공간이 모자라고 위가 더 넉넉하면 버튼 위로 펼칩니다.
 * - 오른쪽으로 넘치면 오른쪽 끝에 맞추고, 왼쪽으로 넘치면 왼쪽 끝에 맞춥니다.
 *
 * 상태를 바꾸지 않고 DOM 스타일만 고치므로 다시 그리지 않습니다.
 */
export function useKeepInView(
  popupRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  gap = 6,
) {
  useLayoutEffect(() => {
    const popup = popupRef.current;
    if (!isOpen || !popup) return;

    // 처음 자리(클래스로 정한 아래쪽 · 왼쪽 정렬)로 되돌린 뒤 잽니다.
    const reset = () => {
      popup.style.top = '';
      popup.style.bottom = '';
      popup.style.left = '';
      popup.style.right = '';
      popup.style.marginTop = '';
      popup.style.marginBottom = '';
      popup.style.transform = '';
    };
    reset();

    const anchor =
      (popup.offsetParent as HTMLElement | null) ?? popup.parentElement;
    if (!anchor) return;
    const bounds = visibleBounds(popup);
    const rect = popup.getBoundingClientRect();
    const anchorRect = anchor.getBoundingClientRect();

    // 세로 — 아래로 넘치고, 위쪽이 더 넉넉하면 위로 뒤집습니다.
    const spaceBelow = bounds.bottom - anchorRect.bottom - MARGIN;
    const spaceAbove = anchorRect.top - bounds.top - MARGIN;
    if (rect.bottom > bounds.bottom - MARGIN && spaceAbove > spaceBelow) {
      popup.style.top = 'auto';
      popup.style.bottom = '100%';
      popup.style.marginTop = '0px';
      popup.style.marginBottom = `${gap}px`;
    }

    // 가로 — 넘친 만큼 안쪽으로 당깁니다(양쪽 모두 넘치면 왼쪽 끝을 우선).
    const overflowRight = rect.right - (bounds.right - MARGIN);
    const overflowLeft = bounds.left + MARGIN - rect.left;
    if (overflowLeft > 0) {
      popup.style.transform = `translateX(${overflowLeft}px)`;
    } else if (overflowRight > 0) {
      popup.style.transform = `translateX(${-Math.min(
        overflowRight,
        rect.left - (bounds.left + MARGIN),
      )}px)`;
    }
  });
}
