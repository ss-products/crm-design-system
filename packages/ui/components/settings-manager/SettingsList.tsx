'use client';

import type { DragEvent, ReactNode } from 'react';
import { GripVertical, Plus } from 'lucide-react';
import { RowIconButton } from '../RowIconActions';
import { EditActionIcon, TrashActionIcon } from '../action-icons';

/**
 * 설정 모달 좌측 목록 — 교육과정 유형·직무 분야 설정이 같은 모양을 씁니다.
 * 회색 배경 위 둥근 행으로 보여 주고, 선택 행은 흰 배경으로 띄웁니다.
 * 수정·삭제 아이콘과 드래그 손잡이는 호버·포커스 시에만 보여 줍니다.
 */
function SettingsListHeader({
  title,
  count,
  hint,
  addLabel = '추가',
  onAdd,
  addDisabled,
}: {
  title: string;
  count: number;
  hint?: string;
  addLabel?: string;
  /** 없으면 추가 버튼을 숨깁니다(보기 전용). */
  onAdd?: () => void;
  addDisabled?: boolean;
}) {
  return (
    <div className="shrink-0 px-4 pt-4 pb-2">
      <div className="flex h-7 items-center justify-between gap-2">
        <p className="text-[13px] font-semibold text-ink-900">
          {title}
          <span className="ml-1 font-medium text-ink-500">{count}</span>
        </p>
        {onAdd ? (
          <button
            type="button"
            onClick={onAdd}
            disabled={addDisabled}
            className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-[13px] font-semibold text-blue-600 transition hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:outline-none disabled:cursor-not-allowed disabled:text-ink-400 disabled:hover:bg-transparent"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {addLabel}
          </button>
        ) : null}
      </div>
      {hint ? <p className="mt-0.5 text-xs text-ink-500">{hint}</p> : null}
    </div>
  );
}

/** 목록 본문 — 스크롤 영역과 행 간격을 맞춥니다. */
function SettingsListBody({ children }: { children: ReactNode }) {
  return (
    <div className="scrollbar-hidden min-h-0 flex-1 overflow-y-auto px-2 pb-3">
      {children}
    </div>
  );
}

type RowDragHandlers = {
  draggable: boolean;
  isDragging: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
  onDragOver: (event: DragEvent<HTMLDivElement>) => void;
  onDrop: (event: DragEvent<HTMLDivElement>) => void;
};

function SettingsListRow({
  title,
  description,
  count,
  countLabel,
  badge,
  depth = 0,
  selected = false,
  onSelect,
  onEdit,
  onDelete,
  deleteDisabledReason,
  actionsDisabled = false,
  editLabel,
  deleteLabel,
  drag,
}: {
  title: string;
  /** 행에 호버하면 툴팁으로 보여 줄 보조 정보(슬러그 등)입니다. */
  description?: string;
  /** 연결 교육과정 수 — 행 오른쪽에 작은 회색 숫자로 보여 줍니다. */
  count?: number;
  /** 스크린리더용 개수 설명입니다. 예: "연결 교육과정 3개" */
  countLabel?: string;
  /** 제목 옆 작은 표시(예: 작성 중)입니다. */
  badge?: string;
  depth?: number;
  selected?: boolean;
  onSelect: () => void;
  /** 없으면 수정 버튼을 숨깁니다. */
  onEdit?: () => void;
  /** 없으면 삭제 버튼을 숨깁니다. */
  onDelete?: () => void;
  /** 값이 있으면 삭제 버튼을 막고 이 문구를 툴팁으로 보여 줍니다. */
  deleteDisabledReason?: string | null;
  actionsDisabled?: boolean;
  editLabel: string;
  deleteLabel: string;
  /** 넘기면 드래그 정렬과 손잡이를 켭니다. */
  drag?: RowDragHandlers;
}) {
  const isChild = depth > 0;
  const hasActions = Boolean(onEdit || onDelete);
  const canDrag = Boolean(drag?.draggable);

  const row = (
    <div
      draggable={drag?.draggable}
      onDragStart={drag?.onDragStart}
      onDragEnd={drag?.onDragEnd}
      onDragOver={drag?.onDragOver}
      onDrop={drag?.onDrop}
      title={description}
      /* 호버 때 글자가 밀리지 않도록 드래그 손잡이 자리는 처음부터 비워 두고, 배경만 은은하게 바꿉니다. */
      className={`group relative flex items-center gap-1.5 rounded-lg pr-2 transition-[background-color,box-shadow] duration-300 ease-out ${
        isChild ? 'h-9' : 'h-10'
      } ${canDrag ? 'pl-7' : 'pl-3'} ${
        selected
          ? 'bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06),0_0_0_1px_rgba(15,23,42,0.04)]'
          : 'hover:bg-white/60'
      } ${drag?.isDragging ? 'opacity-40' : ''}`}
    >
      {drag ? (
        <GripVertical
          className={`absolute top-1/2 left-2 h-3.5 w-3.5 -translate-y-1/2 text-ink-400 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 ${
            drag.draggable ? 'cursor-grab' : 'hidden'
          }`}
          aria-hidden="true"
        />
      ) : null}
      <button
        type="button"
        onClick={onSelect}
        aria-current={selected ? 'true' : undefined}
        className="flex h-full min-w-0 flex-1 items-center gap-1.5 rounded-md text-left focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:outline-none"
      >
        <span
          className={`truncate ${isChild ? 'text-[13px]' : 'text-sm'} ${
            selected
              ? 'font-semibold text-ink-950'
              : isChild
                ? 'text-ink-800'
                : 'font-medium text-ink-900'
          }`}
        >
          {title}
        </span>
        {badge ? (
          <span className="shrink-0 rounded bg-blue-50 px-1.5 py-0.5 text-[11px] font-medium text-blue-600">
            {badge}
          </span>
        ) : null}
      </button>
      {/* 건수 ↔ 수정·삭제 아이콘을 같은 자리에서 서서히 바꿔 보여 줍니다(자리 이동 없음). */}
      <div
        className={`relative flex shrink-0 items-center justify-end ${
          hasActions ? (onEdit && onDelete ? 'min-w-16' : 'min-w-8') : ''
        }`}
      >
        {count !== undefined ? (
          <span
            className={`text-xs text-ink-500 tabular-nums transition-opacity duration-300 ease-out ${
              hasActions
                ? selected
                  ? 'opacity-0'
                  : 'group-focus-within:opacity-0 group-hover:opacity-0'
                : ''
            }`}
            aria-label={countLabel}
          >
            {count}
          </span>
        ) : null}
        {hasActions ? (
          <div
            className={`flex items-center transition-opacity duration-300 ease-out ${
              count !== undefined
                ? 'absolute top-1/2 right-0 -translate-y-1/2'
                : ''
            } ${
              selected
                ? 'opacity-100'
                : 'pointer-events-none opacity-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100'
            }`}
          >
            {onEdit ? (
              <RowIconButton
                label={editLabel}
                onClick={onEdit}
                disabled={actionsDisabled}
              >
                <EditActionIcon className="h-4 w-4" />
              </RowIconButton>
            ) : null}
            {onDelete ? (
              <RowIconButton
                label={deleteLabel}
                tooltip={deleteDisabledReason ?? deleteLabel}
                onClick={onDelete}
                tone="danger"
                disabled={actionsDisabled || Boolean(deleteDisabledReason)}
              >
                <TrashActionIcon className="h-4 w-4" />
              </RowIconButton>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );

  if (!isChild) return <div className="py-px">{row}</div>;
  // 하위 항목은 부모 아래 들여쓰고 얇은 세로 안내선을 이어 그립니다.
  return (
    <div className="ml-5 border-l border-ink-300 py-px pl-1.5">{row}</div>
  );
}

function SettingsListEmpty({ children }: { children: ReactNode }) {
  return (
    <p className="mx-2 mt-1 rounded-lg border border-dashed border-ink-300 bg-ink-50 px-4 py-8 text-center text-[13px] text-ink-500">
      {children}
    </p>
  );
}

export {
  SettingsListBody,
  SettingsListEmpty,
  SettingsListHeader,
  SettingsListRow,
};
export type { RowDragHandlers };
