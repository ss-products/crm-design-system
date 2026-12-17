'use client';

import type { ReactNode } from 'react';

/** 목록 상세(펼침) 영역의 카드 배경 — 배너·팝업 상세가 같은 모양을 씁니다. */
const DETAIL_CARD_CLASS =
  'rounded-lg border border-white/90 bg-ink-100/60 backdrop-blur-xl';

/** 라벨 + 값으로 구성된 상세 카드 한 칸입니다. */
function DetailCard({
  label,
  children,
  className = '',
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-w-0 p-4 ${DETAIL_CARD_CLASS} ${className}`}>
      <p className="text-b4-m text-ink-500">{label}</p>
      <div className="text-b3-m mt-2 text-ink-900">{children}</div>
    </div>
  );
}

/**
 * 상세 카드 안의 한 줄 — 왼쪽 라벨(진한 회색) · 오른쪽 값.
 * 배너·팝업 목록의 펼침 상세가 같은 모양을 씁니다.
 */
function DetailInfoRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 py-2.5">
      <p className="w-24 shrink-0 text-sm font-medium text-ink-800">{label}</p>
      <div className="min-w-0 flex-1 text-sm text-ink-950">{children}</div>
    </div>
  );
}

export { DETAIL_CARD_CLASS, DetailCard, DetailInfoRow };
