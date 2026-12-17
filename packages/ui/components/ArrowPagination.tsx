'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

/** 목록 툴바 우측에 들어가는 화살표 + 현재/전체 페이지 표기입니다(배너·후기 공통). */
function ArrowPagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  const safeTotalPages = Math.max(1, totalPages);
  const arrowClass =
    'inline-flex h-7 w-7 items-center justify-center rounded-md border border-ink-300 bg-white text-ink-800 transition enabled:hover:border-ink-400 enabled:hover:bg-ink-50 disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <div className="flex items-center gap-2" aria-label="페이지 이동">
      <button
        type="button"
        aria-label="이전 페이지"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className={arrowClass}
      >
        <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
      <span className="text-b4-m flex items-baseline gap-1">
        <strong className="text-ink-950">{page}</strong>
        <span className="text-ink-500">/ {safeTotalPages}</span>
      </span>
      <button
        type="button"
        aria-label="다음 페이지"
        disabled={page >= safeTotalPages}
        onClick={() => onChange(page + 1)}
        className={arrowClass}
      >
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
    </div>
  );
}

export { ArrowPagination };
