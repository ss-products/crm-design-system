'use client';

import { ArrowLeft, Trash2 } from 'lucide-react';
import { Button } from './Button';
import { HoverTooltip } from './HoverTooltip';

/**
 * 목록 화면의 휴지통 보기 공통 규격(디자인 시스템).
 * - 탭 줄 오른쪽 끝: TrashTabButton — 평소엔 '휴지통 N', 휴지통 보기에선 선택된 탭처럼 밑줄이 붙습니다.
 * - 탭 줄 바로 아래: TrashViewNotice — 빨간 안내 띠 "휴지통에 있는 목록입니다." + 맨 오른쪽 '목록으로 이동'
 * - 타이틀 옆: TrashTitleBadge(회색 '휴지통' 배지). 타이틀 옆에는 '목록으로' 버튼을 두지 않습니다.
 */
export function TrashTabButton({
  isArchivedView,
  count,
  onToggle,
}: {
  isArchivedView: boolean;
  count?: number;
  onToggle: () => void;
}) {
  return (
    <HoverTooltip message={isArchivedView ? undefined : '휴지통으로 이동하기'}>
      <button
        type="button"
        aria-pressed={isArchivedView}
        onClick={onToggle}
        className={`-mr-3 inline-flex h-9 shrink-0 items-center gap-1.5 border-b-2 px-3 text-[14px] transition-colors ${
          isArchivedView
            ? 'relative z-20 -mb-0.5 border-rose-500 font-semibold text-rose-600'
            : 'border-transparent font-medium text-ink-800 hover:text-ink-950'
        }`}
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        휴지통
        {count !== undefined ? (
          <span
            className={`text-[13px] font-medium ${
              isArchivedView ? 'text-rose-400' : 'text-ink-500'
            }`}
          >
            {count.toLocaleString()}
          </span>
        ) : null}
      </button>
    </HoverTooltip>
  );
}

export function TrashViewNotice({ onBack }: { onBack: () => void }) {
  return (
    <div
      role="status"
      className="flex shrink-0 items-center gap-2 border-b border-rose-100 bg-rose-50 px-8 py-2 min-[1600px]:px-12"
    >
      <Trash2 className="h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />
      <p className="min-w-0 flex-1 truncate text-[13px] text-rose-700">
        <span className="font-semibold">휴지통에 있는 목록입니다.</span>{' '}
        <span className="text-rose-600/80">
          복원하면 목록으로 돌아가고, 완전히 삭제하면 되돌릴 수 없어요.
        </span>
      </p>
      <Button
        variant="secondary"
        size="sm"
        onClick={onBack}
        className="shrink-0"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        목록으로 이동
      </Button>
    </div>
  );
}
