'use client';

import type { ReactNode } from 'react';
import Modal from './Modal';
import { Button } from './Button';

type ConfirmVariant = 'primary' | 'danger' | 'danger-soft';

interface ConfirmModalProps {
  title: string;
  description?: ReactNode;
  /** 버튼 위에 추가 콘텐츠 (예: form input) */
  children?: ReactNode;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  confirmLabel?: string;
  cancelLabel?: string;
  /** primary: blue / danger: red filled / danger-soft: red light */
  confirmVariant?: ConfirmVariant;
  loading?: boolean;
  loadingLabel?: string;
  zIndex?: string;
  width?: string;
}

/** 공용 Button 에 없는 빨강 채움 계열 — 모양(높이·라운드)은 Button md 와 같습니다. */
const DANGER_CLASSES: Record<Exclude<ConfirmVariant, 'primary'>, string> = {
  danger: 'bg-rose-500 text-white hover:bg-rose-600',
  'danger-soft': 'bg-rose-100 text-rose-500 hover:bg-rose-200',
};

export default function ConfirmModal({
  title,
  description,
  children,
  onClose,
  onConfirm,
  confirmLabel = '확인',
  cancelLabel = '취소',
  confirmVariant = 'primary',
  loading = false,
  loadingLabel,
  // 확인 모달은 거의 항상 다른 모달 위에 겹쳐 뜨므로 기본값이 --z-dialog보다 높습니다.
  zIndex = 'z-[var(--z-overlay-top)]',
  width,
}: ConfirmModalProps) {
  const confirmLabel_ = loading ? (loadingLabel ?? '처리 중...') : confirmLabel;
  return (
    <Modal onClose={onClose} zIndex={zIndex} width={width}>
      <p className="text-b2-sb mb-1.5 text-ink-950">{title}</p>
      {description && (
        <div className="text-b3-r mb-5 text-ink-700">{description}</div>
      )}
      {children && <div className="mb-6">{children}</div>}
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          {cancelLabel}
        </Button>
        {confirmVariant === 'primary' ? (
          <Button onClick={onConfirm} disabled={loading}>
            {confirmLabel_}
          </Button>
        ) : (
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`inline-flex h-10 shrink-0 items-center justify-center rounded-lg px-4 text-sm font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${DANGER_CLASSES[confirmVariant]}`}
          >
            {confirmLabel_}
          </button>
        )}
      </div>
    </Modal>
  );
}
