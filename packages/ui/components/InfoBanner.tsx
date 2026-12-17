import type { ReactNode } from 'react';
import { Info } from 'lucide-react';

type Props = {
  message: ReactNode;
  className?: string;
  /** 문구 오른쪽에 두는 조치 버튼 */
  action?: ReactNode;
};

/**
 * 안내 배너 — 지금 할 수 없는 이유나 다음에 할 일을 알려 줍니다.
 * 경고(WarningBanner, 빨강)와 같은 모양이고 색만 파랑입니다.
 */
export function InfoBanner({ message, className = '', action }: Props) {
  if (!message) return null;
  return (
    <div
      className={`${className} flex flex-wrap items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs text-ink-950`}
    >
      <Info
        className="h-4 w-4 shrink-0 text-blue-500"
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
