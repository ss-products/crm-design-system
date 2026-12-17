'use client';

import { RotateCcw } from 'lucide-react';

/**
 * 필터 카드의 '필터 초기화' 버튼 — 회원 관리 · 기업 관리 공통.
 * - 적용된 필터가 없으면: 흰 바탕 회색 글자
 * - 있으면: 옅은 파란 바탕 · 파란 글자 + 적용한 필터 수
 */
function FilterResetButton({
  applied,
  onClick,
}: {
  /** 필터마다 적용 여부 — 참인 것만 셉니다(여러 값을 골라도 필터 하나는 1). */
  applied: boolean[];
  onClick: () => void;
}) {
  const count = applied.filter(Boolean).length;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={count ? `필터 초기화, ${count}개 적용 중` : '필터 초기화'}
      className={`inline-flex h-9 min-h-9 items-center gap-1.5 rounded-lg border px-4 text-[13px] transition-colors ${
        count
          ? 'border-blue-200 bg-blue-50 font-semibold text-blue-700 hover:border-blue-300 hover:bg-blue-100'
          : 'border-ink-400 bg-white font-medium text-ink-900 hover:bg-ink-50'
      }`}
    >
      <RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      필터 초기화
      {count ? (
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-500 px-1.5 text-[11px] text-white tabular-nums">
          {count}
        </span>
      ) : null}
    </button>
  );
}

export { FilterResetButton };
