'use client';

import { Checkbox } from './Checkbox';

/** 일괄 작업 버튼 하나 — tone 으로 위험 동작을 구분합니다. */
type BulkAction = {
  label: string;
  onClick: () => void;
  tone?: 'neutral' | 'danger';
  disabled?: boolean;
};

/**
 * 목록에서 행을 선택했을 때 필터 영역 자리에 뜨는 일괄 작업 바입니다.
 * FAQ·팝업 등 목록 화면이 같은 모양을 쓰도록 공유합니다.
 */
function BulkSelectionBar({
  count,
  allChecked,
  indeterminate,
  onToggleAll,
  actions,
}: {
  count: number;
  allChecked: boolean;
  indeterminate: boolean;
  onToggleAll: (checked: boolean) => void;
  actions: BulkAction[];
}) {
  return (
    <>
      <span className="shrink-0 text-sm font-medium text-blue-500">
        {count}개 선택됨
      </span>
      <div className="flex items-center gap-2">
        <Checkbox
          checked={allChecked}
          indeterminate={indeterminate}
          onChange={onToggleAll}
        >
          <span className="text-xs font-medium">전체 선택</span>
        </Checkbox>
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            onClick={action.onClick}
            disabled={action.disabled}
            className={`inline-flex h-8 items-center rounded-lg px-2.5 text-xs font-medium transition disabled:opacity-40 ${
              action.tone === 'danger'
                ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                : 'bg-ink-100 text-ink-900 hover:bg-ink-300'
            }`}
          >
            {action.label}
          </button>
        ))}
      </div>
    </>
  );
}

export { BulkSelectionBar };
export type { BulkAction };
