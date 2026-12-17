'use client';

import { useId } from 'react';

/** 네 갈래 별 하나 — 서비스 전체에서 쓰는 단순한 AI 아이콘 모양 */
const STAR_PATH =
  'M12 2c.6 5.3 4.7 9.4 10 10-5.3.6-9.4 4.7-10 10-.6-5.3-4.7-9.4-10-10 5.3-.6 9.4-4.7 10-10Z';

/**
 * 공용 AI 아이콘 — AI 가 들어간 버튼·카드·패널은 모두 이 아이콘을 씁니다.
 * - tone 'gradient'(기본): 파랑→보라 그라데이션으로 채웁니다.
 * - tone 'current': 글자색(currentColor)으로 채웁니다. 그라데이션 띠 위의 흰 아이콘 등에 씁니다.
 */
function AiIcon({
  className = 'h-4 w-4',
  tone = 'gradient',
}: {
  className?: string;
  tone?: 'gradient' | 'current';
}) {
  const id = `ai-icon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {tone === 'gradient' ? (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      ) : null}
      <path
        d={STAR_PATH}
        fill={tone === 'gradient' ? `url(#${id})` : 'currentColor'}
      />
    </svg>
  );
}

export { AiIcon };
