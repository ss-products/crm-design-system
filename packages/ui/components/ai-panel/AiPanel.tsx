'use client';

import type { ComponentType, ReactNode } from 'react';
import { AiIcon } from '../AiIcon';

/**
 * AI 패널 공통 규격 — 교육과정 AI · FAQ AI · 팝업 AI 등록 도우미 · 수강 후기 AI 등록 도우미가 함께 씁니다.
 * - 배경: 회색 바탕 + 위쪽 220px 에 연한 블루 → 연한 퍼플 그라데이션 — 펼침 · 접힘 모두 같은 배경
 * - 머리말: AI 아이콘 20px · 아이콘과 제목 사이 8px · 제목 15px semibold gray-900 · 설명 12px gray-500
 * - 접기 버튼: 32px 정사각, 회색 아이콘(hover 흰 바탕)
 * - 접힌 상태: 56px 너비 세로 띠에 AI 아이콘 + 펼침 아이콘
 */
export const AI_PANEL_BG_CLASS =
  'bg-ink-100 bg-[linear-gradient(to_bottom,transparent,var(--color-ink-50)_220px,var(--color-ink-100)),linear-gradient(to_right,var(--color-blue-100),var(--color-violet-100))]';

type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;

/** 머리말 — 아이콘 · 제목(· 설명 · 표시) · 오른쪽 버튼 */
export function AiPanelHeader({
  title,
  subtitle,
  badge,
  right,
}: {
  title: string;
  subtitle?: string;
  /** 제목 옆 작은 표시(기본 모드 등) */
  badge?: ReactNode;
  /** 오른쪽 — 사용량 · 접기 버튼 등 */
  right?: ReactNode;
}) {
  return (
    <header className="relative flex shrink-0 items-center gap-2 px-5 pt-5 pb-3">
      <AiIcon className="h-5 w-5 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="inline-flex min-w-0 items-center gap-1.5">
          <h3 className="truncate text-[15px] font-semibold text-ink-950">
            {title}
          </h3>
          {badge}
        </span>
        {subtitle ? (
          <span className="truncate text-[12px] text-ink-700">{subtitle}</span>
        ) : null}
      </div>
      {right ? (
        <span className="flex shrink-0 items-center gap-1">{right}</span>
      ) : null}
    </header>
  );
}

/** 접기 버튼 */
export function AiPanelCollapseButton({
  label,
  Icon,
  onClick,
}: {
  label: string;
  Icon: IconType;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${label} 접기`}
      title="접기"
      className="grid h-8 w-8 place-items-center rounded-lg text-ink-700 transition hover:bg-white hover:text-ink-950"
    >
      <Icon className="h-4 w-4" strokeWidth={1.75} />
    </button>
  );
}

/** 접힌 상태 — 세로 띠(아이콘 + 펼침 아이콘) */
export function AiPanelRail({
  label,
  ExpandIcon,
  onExpand,
  side = 'right',
  className = '',
}: {
  label: string;
  ExpandIcon: IconType;
  onExpand: () => void;
  /** 패널이 놓인 쪽 — 테두리 방향 */
  side?: 'left' | 'right';
  className?: string;
}) {
  return (
    <aside
      aria-label={`${label} (접힘)`}
      className={`flex w-14 shrink-0 flex-col items-center pt-3 ${
        side === 'left' ? 'border-r' : 'border-l'
      } border-ink-300 ${AI_PANEL_BG_CLASS} ${className}`}
    >
      <button
        type="button"
        onClick={onExpand}
        aria-label={`${label} 펼치기`}
        title={`${label} 펼치기`}
        className="group flex w-10 flex-col items-center gap-2 rounded-lg py-3 text-ink-900 transition hover:bg-white/80 hover:text-ink-950"
      >
        <AiIcon className="h-5 w-5" />
        <ExpandIcon
          className="h-4 w-4 text-ink-500 transition group-hover:text-ink-900"
          strokeWidth={1.75}
        />
      </button>
    </aside>
  );
}
