'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/**
 * 이미지 크게 보기 — 어두운 배경 위에 원본 비율로 띄웁니다.
 * 바깥을 누르거나 Esc 로 닫습니다. blob: 주소(붙여넣은 이미지)도 그대로 보여 줍니다.
 */
export function ImageLightbox({
  src,
  name,
  onClose,
}: {
  src: string;
  name?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={name ? `${name} 크게 보기` : '이미지 크게 보기'}
      onClick={onClose}
      className="fixed inset-0 z-[1000] flex flex-col items-center justify-center gap-3 bg-black/75 p-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="닫기"
        className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element -- 붙여넣은 이미지(blob:)를 그대로 보여 줍니다. */}
      <img
        src={src}
        alt={name ?? ''}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
      />
      {name ? (
        <p className="max-w-[90vw] truncate text-[13px] text-white/80">{name}</p>
      ) : null}
    </div>,
    document.body,
  );
}
