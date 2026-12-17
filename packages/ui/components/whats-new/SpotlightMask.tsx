'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export type SpotlightRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

function readRect(selector: string): SpotlightRect | null {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  return {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
  };
}

const sameRect = (a: SpotlightRect | null, b: SpotlightRect | null) =>
  a === b ||
  (!!a &&
    !!b &&
    a.top === b.top &&
    a.left === b.left &&
    a.width === b.width &&
    a.height === b.height);

/** 가이드가 비출 요소의 화면 위치를 따라갑니다(늦게 그려지거나 크기가 바뀌어도). */
export function useSpotlightRect(selector: string, active: boolean) {
  const [rect, setRect] = useState<SpotlightRect | null>(null);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = readRect(selector);
        setRect((prev) => (sameRect(prev, next) ? prev : next));
      });
    };
    update();
    const timer = window.setInterval(update, 500);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [selector, active]);

  return active ? rect : null;
}

/**
 * 가이드 딤 — 화면을 어둡게 하고 비출 요소 자리만 뚫어 둡니다.
 * 클릭은 막지 않아, 뚫린 자리의 버튼을 그대로 누를 수 있습니다.
 * 높이는 모달(--z-dialog 4200) 위, 가이드 말풍선(--z-overlay-top 4300) 아래입니다.
 */
export function SpotlightMask({
  rect,
  padding = 6,
  radius = 'rounded-xl',
}: {
  rect: SpotlightRect | null;
  padding?: number;
  /** 뚫린 자리 모서리(tailwind 클래스) */
  radius?: string;
}) {
  if (!rect || typeof document === 'undefined') return null;
  return createPortal(
    <div
      aria-hidden="true"
      data-scroll-lock="off"
      className={`pointer-events-none fixed z-[4250] shadow-[0_0_0_9999px_rgba(15,23,42,0.55)] ring-2 ring-blue-400 transition-all duration-200 ${radius}`}
      style={{
        top: rect.top - padding,
        left: rect.left - padding,
        width: rect.width + padding * 2,
        height: rect.height + padding * 2,
      }}
    />,
    document.body,
  );
}
