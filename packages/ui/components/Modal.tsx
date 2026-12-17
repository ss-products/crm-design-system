'use client';

import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  children: ReactNode;
  onClose?: () => void;
  zIndex?: string;
  /** tailwind width class (default: 'w-[480px]') */
  width?: string;
  /** max height + overflow-y-auto 적용 여부 */
  scrollable?: boolean;
  /** 스크롤은 되지만 스크롤바는 보이지 않게 합니다. */
  hideScrollbar?: boolean;
}

export default function Modal({
  children,
  onClose,
  zIndex = 'z-[var(--z-dialog)]',
  width = 'w-[480px]',
  scrollable = false,
  hideScrollbar = false,
}: ModalProps) {
  // 페이지가 만든 쌓임 맥락(position:fixed 등)에 갇히면 좌측 사이드바·탭바를
  // 덮지 못하므로 body로 포털해 최상위에서 렌더링합니다.
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={`fixed inset-0 ${zIndex} flex items-center justify-center bg-black/40 px-4`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className={`${width} rounded-2xl bg-white p-6 shadow-xl ${
          scrollable ? 'max-h-[90vh] overflow-y-auto' : ''
        } ${hideScrollbar ? 'scrollbar-hidden' : ''}`}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
