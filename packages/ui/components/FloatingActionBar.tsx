'use client';

import { type ReactNode } from 'react';
import { createPortal } from 'react-dom';

type Props = {
  selectedCount: number;
  onDeselect: () => void;
  children: ReactNode;
};

export default function FloatingActionBar({
  selectedCount,
  onDeselect,
  children,
}: Props) {
  if (selectedCount === 0 || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed bottom-8 left-1/2 z-[var(--z-floating)] flex -translate-x-1/2 items-center gap-5 rounded-full border border-ink-400 bg-white px-6 py-3 shadow-[0px_2px_20px_rgba(0,0,0,0.25)]">
      <span className="text-b2-sb whitespace-nowrap text-blue-500">
        {selectedCount}개 선택됨
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onDeselect}
          className="text-b3-m h-8 rounded-full border border-ink-300 px-3 whitespace-nowrap text-ink-950 hover:bg-ink-50"
        >
          선택 취소
        </button>

        {children}
      </div>
    </div>,
    document.body,
  );
}

// ── 공용 액션 버튼 ──────────────────────────────────────────────────────────────

export function FloatingActionButton({
  onClick,
  children,
  variant = 'default',
}: {
  onClick: () => void;
  children: ReactNode;
  variant?: 'default' | 'danger';
}) {
  const cls =
    variant === 'danger'
      ? 'h-8 rounded-full bg-rose-100 px-3 text-b3-m whitespace-nowrap text-rose-500 hover:bg-rose-200 flex items-center gap-1'
      : 'h-8 rounded-full border border-ink-300 px-3 text-b3-m whitespace-nowrap text-ink-950 hover:bg-ink-50 flex items-center gap-1';

  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function FloatingActionDivider() {
  return <div className="h-6 w-px bg-ink-400" />;
}

export function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d="M2.5 4h9M5.5 4V2.5h3V4M6 6.5v4M8 6.5v4M3.5 4l.5 7.5h6L11 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CopyIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}
