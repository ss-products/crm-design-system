'use client';

import { ModalPortal } from './ModalPortal';
import { Button } from './Button';

type SaveCompleteModalProps = {
  open: boolean;
  message: string;
  description?: string;
  confirmLabel?: string;
  onConfirm: () => void;
};

/** 저장/등록 완료를 알리는 단일 버튼 모달입니다. (확인 시 목록으로 이동) */
export function SaveCompleteModal({
  open,
  message,
  description,
  confirmLabel = '확인',
  onConfirm,
}: SaveCompleteModalProps) {
  if (!open) return null;

  return (
    <ModalPortal>
      <div className="fixed inset-0 z-[var(--z-overlay-top)] flex items-center justify-center bg-black/40">
        <div className="w-[400px] rounded-2xl bg-white p-5 shadow-xl">
          <p className="text-b2-sb text-center text-ink-950">{message}</p>
          {description ? (
            <p className="text-b3-r mt-1.5 text-center text-ink-700">
              {description}
            </p>
          ) : null}
          <Button autoFocus onClick={onConfirm} block className="mt-5">
            {confirmLabel}
          </Button>
        </div>
      </div>
    </ModalPortal>
  );
}
