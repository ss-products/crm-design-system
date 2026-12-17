'use client';

import type { ReactNode } from 'react';
import { AiIcon } from './AiIcon';

type AiSuggestCardProps = {
  /** 머리말 (예: "AI 추천 제목") — 파랑→보라 그라데이션 글자 */
  title: ReactNode;
  /** 머리말 바로 옆 — "다른 추천" 같은 작은 버튼 */
  action?: ReactNode;
  /** 내용 — 왼쪽에 인용구처럼 파랑→보라 세로 막대가 붙습니다. 글자는 13px 진한 회색입니다. */
  children: ReactNode;
  /** 주면 전체가 버튼이 됩니다(이때 action 은 넣지 마세요 — 버튼 안에 버튼 불가). */
  onClick?: () => void;
  /** 버튼일 때 마우스를 올리면 보일 설명 */
  hint?: string;
  className?: string;
  /** 내용 영역 안쪽 여백 — 기본 'py-2 pr-3 pl-3'. 안에 카드를 담는 묶음형일 때만 넓힙니다. */
  contentPadding?: string;
};

/**
 * AI 추천 카드 — 디자인 시스템 규격(크기 변형 없음, 어느 화면이든 같은 모양).
 * - 머리말: AI 아이콘 14px + 12px semibold 파랑→보라 그라데이션 글자, 액션 버튼은 머리말 바로 옆
 * - 내용: 왼쪽 2px 파랑→보라 막대 + 아주 연한 파랑→보라 바탕, 13px 글자, 왼쪽 정렬
 * - 전체를 눌러 적용하는 카드는 마우스를 올리면 바탕이 한 단계 진해집니다.
 */
function AiSuggestCard({
  title,
  action,
  children,
  onClick,
  hint,
  className = '',
  contentPadding = 'py-2 pr-3 pl-3',
}: AiSuggestCardProps) {
  const wrapClass = `group flex w-full min-w-0 flex-col gap-1.5 text-left ${className}`;
  const content = (
    <>
      <span className="flex min-w-0 items-center gap-1">
        <span className="inline-flex min-w-0 items-center gap-1.5 text-[12px] font-semibold">
          <AiIcon className="h-3.5 w-3.5" />
          <span className="truncate bg-linear-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            {title}
          </span>
        </span>
        {action}
      </span>
      <span
        className={`relative block min-w-0 rounded-r-lg bg-linear-to-r from-blue-50/60 to-violet-50/60 ${contentPadding} text-left ${
          onClick
            ? 'transition-colors group-hover:from-blue-100/80 group-hover:to-violet-100/80'
            : ''
        }`}
      >
        {/* 인용구 막대 */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[2px] rounded-full bg-linear-to-b from-blue-500 to-violet-500"
        />
        <span
          className={`block min-w-0 text-[13px] leading-[1.5] break-keep text-ink-950 ${
            onClick ? 'transition-colors group-hover:text-blue-700' : ''
          }`}
        >
          {children}
        </span>
      </span>
    </>
  );

  if (onClick)
    return (
      <button
        type="button"
        onClick={onClick}
        title={hint}
        className={wrapClass}
      >
        {content}
      </button>
    );
  return <div className={wrapClass}>{content}</div>;
}

export { AiSuggestCard };
export type { AiSuggestCardProps };
