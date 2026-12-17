'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Check, Info } from 'lucide-react';

type ToastVariant = 'success' | 'error' | 'info';

type ToastProps = {
  message: string;
  /** 제목 아래 보조 설명입니다. 생략하면 유형별 기본 문구를 씁니다. */
  description?: string;
  /** 지정하지 않으면 메시지 문구에서 성공·오류를 추정합니다. */
  variant?: ToastVariant;
  actionLabel?: string;
  onAction?: () => void;
  onClose: () => void;
  duration?: number;
};

const FADE_DURATION = 300;

/** 실패를 뜻하는 표현이 들어 있으면 오류 토스트로 봅니다. */
const ERROR_HINTS = [
  '실패',
  '오류',
  '에러',
  '없습니다',
  '못했',
  '불가',
  '초과',
  '유효하지',
  '다시 시도',
];

const detectVariant = (message: string): ToastVariant =>
  ERROR_HINTS.some((hint) => message.includes(hint)) ? 'error' : 'success';

const VARIANT_STYLE: Record<
  ToastVariant,
  { badge: string; description: string }
> = {
  success: {
    badge: 'bg-blue-500',
    description: '요청하신 작업이 완료되었습니다',
  },
  error: {
    badge: 'bg-rose-500',
    description: '문제가 있는 내용을 확인하세요',
  },
  info: {
    badge: 'bg-blue-500',
    description: '',
  },
};

const VARIANT_ICON: Record<ToastVariant, typeof Check> = {
  success: Check,
  error: AlertCircle,
  info: Info,
};

export function Toast({
  message,
  description,
  variant,
  actionLabel,
  onAction,
  onClose,
  duration = 4000,
}: ToastProps) {
  const [visible, setVisible] = useState(false);

  // 마운트 직후 슬라이드 인
  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // duration 후 fade-out → onClose
  useEffect(() => {
    const fadeTimer = setTimeout(() => setVisible(false), duration);
    const closeTimer = setTimeout(onClose, duration + FADE_DURATION);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(closeTimer);
    };
  }, [onClose, duration]);

  if (typeof document === 'undefined') return null;

  const tone = variant ?? detectVariant(message);
  const style = VARIANT_STYLE[tone];
  const Icon = VARIANT_ICON[tone];
  const subText = description ?? style.description;

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      style={{
        transition: `opacity ${FADE_DURATION}ms ease, transform ${FADE_DURATION}ms ease`,
      }}
      className={`fixed top-[calc(var(--app-top)+72px)] right-5 z-[var(--z-floating)] flex w-[min(21rem,calc(100vw-2.5rem))] items-center gap-2.5 overflow-hidden rounded-xl bg-ink-950 py-2.5 pr-2.5 pl-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.28)] ${
        visible ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'
      }`}
    >
      <span
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-white ${style.badge}`}
      >
        <Icon className="h-3 w-3" strokeWidth={3} />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-[12.5px] leading-snug font-semibold break-keep text-white">
          {message}
        </p>
        {subText ? (
          <p className="text-[11px] leading-snug text-ink-500">{subText}</p>
        ) : null}
      </div>

      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={() => {
            onAction();
            onClose();
          }}
          className="shrink-0 rounded-lg bg-white/10 px-2.5 py-1.5 text-[11.5px] font-semibold whitespace-nowrap text-white transition hover:bg-white/20"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>,
    document.body,
  );
}
