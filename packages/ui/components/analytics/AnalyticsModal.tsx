'use client';

import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { ModalPortal } from '../ModalPortal';

/**
 * 분석 대시보드 모달 — 회원 분석 · 커뮤니티 분석이 함께 씁니다.
 * 머리말(제목 · 설명 · 오른쪽 조작) + 스크롤되는 본문. Esc 나 바깥을 누르면 닫힙니다.
 */
function AnalyticsModal({
  title,
  description,
  actions,
  onClose,
  children,
}: {
  title: string;
  description?: ReactNode;
  /** 머리말 오른쪽 — 기간 선택 등 */
  actions?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <ModalPortal>
      <div
        className="fixed inset-0 z-[var(--z-dialog)] grid place-items-center bg-[rgba(15,23,42,0.34)] p-5 backdrop-blur-[4px]"
        role="presentation"
        onMouseDown={(event) =>
          event.target === event.currentTarget && onClose()
        }
      >
        <div
          className="flex h-[min(880px,calc(100vh-40px))] w-[min(1120px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <div className="flex flex-wrap items-center gap-3 border-b border-ink-300 px-6 py-4">
            <div className="min-w-0 flex-1">
              <h2 className="text-[18px] font-semibold text-ink-950">
                {title}
              </h2>
              {description ? (
                <p className="mt-0.5 text-[12.5px] text-ink-700">
                  {description}
                </p>
              ) : null}
            </div>
            {actions}
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="grid h-8 w-8 place-items-center rounded-lg text-ink-700 transition-colors hover:bg-ink-100 hover:text-ink-950"
            >
              <X className="h-[18px] w-[18px]" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-8 py-6">
            {children}
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}

export { AnalyticsModal };
