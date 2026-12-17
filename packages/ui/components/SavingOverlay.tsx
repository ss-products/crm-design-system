'use client';

import { ModalPortal } from './ModalPortal';
import { LoadingSpinner } from './LoadingSpinner';

type SavingOverlayProps = {
  open: boolean;
  message: string;
  description?: string;
};

/**
 * 저장·전송처럼 화면을 잠가야 하는 작업용 전체 화면 오버레이입니다.
 * body로 포털해 탭바·사이드바까지 덮고, 부모의 쌓임 맥락에 갇히지 않습니다.
 */
export function SavingOverlay({
  open,
  message,
  description = '잠시만 기다려주세요.',
}: SavingOverlayProps) {
  if (!open) return null;

  return (
    <ModalPortal>
      <div className="fixed inset-0 z-[var(--z-overlay-top)] flex items-center justify-center bg-ink-950/45 backdrop-blur-[2px]">
        <div className="flex w-[300px] flex-col items-center gap-3 rounded-2xl bg-white px-8 py-7 shadow-[0_20px_50px_rgba(15,23,42,0.25)]">
          <LoadingSpinner size="lg" variant="blue" />
          <p className="text-b2-sb text-center text-ink-950">{message}</p>
          {description ? (
            <p className="text-b4-r text-center text-ink-700">{description}</p>
          ) : null}
        </div>
      </div>
    </ModalPortal>
  );
}
