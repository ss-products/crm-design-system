'use client';

import { useCallback, useLayoutEffect, useState } from 'react';

type IndicatorRect = { left: number; width: number; bottom: number };

/**
 * 밑줄 탭의 선택 표시(밑줄)를 선택한 탭 아래로 미끄러지듯 옮깁니다.
 * 탭 줄 컨테이너(setContainer)와 각 탭 버튼(setItemRef(key))에 ref 를 걸고, 돌려준 style 을 밑줄 요소에 씁니다.
 * 처음 그릴 때는 움직임 없이 제자리에 두고, 그 뒤 탭 이동부터 움직입니다.
 */
function useTabIndicator(activeKey: string | null) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  /* 탭 key → 버튼 요소. 렌더 중에는 읽지 않고 측정할 때만 씁니다. */
  const [items] = useState(() => new Map<string, HTMLElement>());
  const [rect, setRect] = useState<IndicatorRect | null>(null);
  const [isAnimated, setIsAnimated] = useState(false);

  const setItemRef = useCallback(
    (key: string) => (node: HTMLElement | null) => {
      if (node) items.set(key, node);
      else items.delete(key);
    },
    [items],
  );

  useLayoutEffect(() => {
    if (!container) return;
    const measure = () => {
      const item = activeKey ? items.get(activeKey) : undefined;
      if (!item) {
        setRect(null);
        return;
      }
      /* 가로 스크롤되는 탭 줄에서도 맞도록 컨테이너 안쪽 기준 위치를 씁니다. */
      setRect({
        left: item.offsetLeft,
        width: item.offsetWidth,
        /* 탭 버튼 아랫변 — 밑줄을 버튼의 border-b 자리와 같은 높이에 둡니다. */
        bottom: item.offsetTop + item.offsetHeight,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    items.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [activeKey, container, items]);

  /* 첫 위치를 잡은 다음 프레임부터 움직임을 켭니다. */
  useLayoutEffect(() => {
    if (!rect || isAnimated) return;
    const frame = requestAnimationFrame(() => setIsAnimated(true));
    return () => cancelAnimationFrame(frame);
  }, [rect, isAnimated]);

  const indicatorStyle: React.CSSProperties = rect
    ? {
        width: rect.width,
        top: rect.bottom,
        transform: `translate(${rect.left}px, -100%)`,
        opacity: 1,
      }
    : { width: 0, opacity: 0 };

  return { setContainer, setItemRef, indicatorStyle, isAnimated };
}

export { useTabIndicator };
