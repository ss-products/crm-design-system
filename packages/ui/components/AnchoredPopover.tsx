'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';

const VIEWPORT_MARGIN = 8;

type AnchoredPopoverProps = {
  /** 팝오버가 붙을 트리거 요소 */
  anchorRef: RefObject<HTMLElement | null>;
  open: boolean;
  onClose: () => void;
  /** 팝오버 너비(px) */
  width: number;
  /** 트리거와의 간격(px) */
  offset?: number;
  className?: string;
  children: ReactNode;
};

/**
 * body 최상위로 포털해 `position: fixed`로 띄우는 팝오버입니다.
 * 부모의 overflow(스크롤 영역·모달)나 쌓임 맥락에 잘리지 않고,
 * 화면 밖으로 나가면 위/왼쪽으로 자동 플립합니다.
 */
export function AnchoredPopover({
  anchorRef,
  open,
  onClose,
  width,
  offset = 8,
  className = '',
  children,
}: AnchoredPopoverProps) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{
    left: number;
    top: number;
  } | null>(null);

  const updatePosition = useCallback(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const height = popoverRef.current?.offsetHeight ?? 0;

    let left = rect.left;
    if (left + width > window.innerWidth - VIEWPORT_MARGIN) {
      // 우측이 넘치면 트리거 오른쪽 끝에 맞춰 왼쪽으로 펼칩니다.
      left = rect.right - width;
    }
    left = Math.max(
      VIEWPORT_MARGIN,
      Math.min(left, window.innerWidth - width - VIEWPORT_MARGIN),
    );

    let top = rect.bottom + offset;
    if (height && top + height > window.innerHeight - VIEWPORT_MARGIN) {
      const flipped = rect.top - offset - height;
      top =
        flipped >= VIEWPORT_MARGIN
          ? flipped
          : Math.max(
              VIEWPORT_MARGIN,
              window.innerHeight - height - VIEWPORT_MARGIN,
            );
    }

    setPosition({ left, top });
  }, [anchorRef, offset, width]);

  // 열릴 때 페인트 전에 좌표를 잡습니다. (닫히면 렌더 자체를 하지 않으므로 초기화 불필요)
  useLayoutEffect(() => {
    if (open) updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (popoverRef.current?.contains(target)) return;
      if (anchorRef.current?.contains(target)) return;
      onClose();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    // 스크롤 컨테이너 안에서도 따라오도록 캡처 단계로 듣습니다.
    const handleReflow = () => updatePosition();

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleReflow, true);
    window.addEventListener('resize', handleReflow);
    // 내용(검색 결과 등)이 바뀌어 높이가 달라지면 위치를 다시 잡습니다.
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && popoverRef.current
        ? new ResizeObserver(handleReflow)
        : null;
    if (resizeObserver && popoverRef.current)
      resizeObserver.observe(popoverRef.current);
    return () => {
      resizeObserver?.disconnect();
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleReflow, true);
      window.removeEventListener('resize', handleReflow);
    };
  }, [anchorRef, onClose, open, updatePosition]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={popoverRef}
      style={{
        left: position?.left ?? 0,
        top: position?.top ?? 0,
        width,
        visibility: position ? 'visible' : 'hidden',
      }}
      className={`fixed z-[var(--z-overlay-top)] rounded-2xl border border-ink-300 bg-white shadow-xl ${className}`}
    >
      {children}
    </div>,
    document.body,
  );
}
