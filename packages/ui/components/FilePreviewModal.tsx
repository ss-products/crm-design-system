'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Download, X } from 'lucide-react';

/** 확장자로 미리보기 방식을 정합니다. 이미지는 그대로, 그 외(pdf 등)는 iframe 으로 띄웁니다. */
const isImageUrl = (url: string) =>
  /\.(png|jpe?g|gif|webp|bmp|svg)(\?|#|$)/i.test(url);

/** 첨부 파일을 모달로 미리 보고 내려받습니다. */
export function FilePreviewModal({
  fileName,
  url,
  onClose,
}: {
  fileName: string;
  url: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[var(--z-dialog)] flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex h-[calc(100dvh-4rem)] w-full max-w-[62rem] flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex shrink-0 items-center justify-between gap-3 px-5 py-3">
          <h2 className="min-w-0 truncate text-[14px] font-semibold text-ink-950">
            {fileName}
          </h2>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={url}
              download={fileName}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-blue-500 px-3 text-[13px] font-semibold text-white transition hover:bg-blue-600"
            >
              <Download className="h-3.5 w-3.5" />
              다운로드
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="grid h-8 w-8 place-items-center rounded-lg bg-ink-100 text-ink-700 transition hover:bg-ink-300 hover:text-ink-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 bg-ink-100 p-3">
          {isImageUrl(url) ? (
            /* 외부 스토리지 URL 이라 next/image 대신 img 를 씁니다. */
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={url}
              alt={fileName}
              className="mx-auto h-full w-auto max-w-full rounded-lg object-contain"
            />
          ) : (
            <iframe
              src={url}
              title={fileName}
              className="h-full w-full rounded-lg border-0 bg-white"
            />
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
