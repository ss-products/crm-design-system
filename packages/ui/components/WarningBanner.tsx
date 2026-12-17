import type { ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

type Props = {
  message: ReactNode;
  className?: string;
  /** 문구 오른쪽에 두는 조치 버튼들 (예: 수정하기 · 비공개로 설정) */
  action?: ReactNode;
};

export function WarningBanner({ message, className = 'mt-2', action }: Props) {
  if (!message) return null;
  return (
    <div
      className={`${className} flex flex-wrap items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 text-xs text-ink-950`}
    >
      {/* 아이콘만 배너와 같은 빨강 계열로 두고 문구는 검정으로 읽힙니다. */}
      <AlertTriangle
        className="h-4 w-4 shrink-0 text-rose-500"
        strokeWidth={2}
        aria-hidden="true"
      />
      <span className="min-w-0 flex-1">{message}</span>
      {action ? (
        <span className="flex shrink-0 items-center gap-1.5">{action}</span>
      ) : null}
    </div>
  );
}
