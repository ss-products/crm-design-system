import { GripVertical, Trash2 } from 'lucide-react';
import { EditIcon } from './RowActionMenu';
import { Button } from './Button';
import { LoadingSpinner } from './LoadingSpinner';
import type {
  DraggableAttributes,
  DraggableSyntheticListeners,
} from '@dnd-kit/core';

type CategoryLogMeta = {
  createdAt: string | null;
  updatedAt: string | null;
  authorName: string | null;
  authorTeam: string | null;
};

export function formatCategoryLog(meta: CategoryLogMeta) {
  const date = meta.updatedAt ?? meta.createdAt ?? new Date().toISOString();
  const label = meta.updatedAt ? '업데이트' : '등록';
  const name = meta.authorName ?? '-';
  const team = meta.authorTeam ? `(${meta.authorTeam})` : '';
  const d = new Date(date);
  const dateStr = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  const timeStr = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  return `${dateStr} ${timeStr} ${label} · ${name}${team}`;
}

type Props = {
  name: string;
  log: string;
  /** 이 카테고리에 연결된 항목 수 — 주면 수정 버튼 앞에 늘 보입니다(예: "FAQ 3개"). */
  count?: number;
  /** count 앞에 붙일 이름(기본 "항목") */
  countLabel?: string;
  isEditing: boolean;
  editingName: string;
  onEditingNameChange: (value: string) => void;
  onStartEdit: () => void;
  onSave: () => void;
  onCancelEdit: () => void;
  onDelete: () => void;
  isSaving: boolean;
  dragHandleAttributes?: DraggableAttributes;
  dragHandleListeners?: DraggableSyntheticListeners;
  isDragging?: boolean;
};

export function CategoryListItem({
  name,
  log,
  count,
  countLabel = '항목',
  isEditing,
  editingName,
  onEditingNameChange,
  onStartEdit,
  onSave,
  onCancelEdit,
  onDelete,
  isSaving,
  dragHandleAttributes,
  dragHandleListeners,
  isDragging,
}: Props) {
  /* 수정 중 — 같은 줄에서 이름만 바꿉니다(Enter 저장 · Esc 취소). */
  if (isEditing) {
    return (
      <div className="flex items-center gap-2 py-1.5 pr-1 pl-7">
        <input
          type="text"
          value={editingName}
          onChange={(e) => onEditingNameChange(e.target.value)}
          aria-label="카테고리 이름"
          className="h-9 min-w-0 flex-1 rounded-lg border border-blue-400 bg-white px-3 text-sm text-ink-950 focus:ring-2 focus:ring-blue-500/15 focus:outline-none"
          autoFocus
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.nativeEvent.isComposing) onSave();
            if (e.key === 'Escape') onCancelEdit();
          }}
        />
        <Button
          size="sm"
          onClick={onSave}
          disabled={isSaving || !editingName.trim()}
        >
          {isSaving && <LoadingSpinner />}
          저장
        </Button>
        <Button variant="ghost" size="sm" onClick={onCancelEdit}>
          취소
        </Button>
      </div>
    );
  }

  /* 기본 — 손잡이 · 이름 · (마우스를 올리면) 기록과 수정·삭제 */
  return (
    <div
      className={`group flex h-11 items-center gap-2 rounded-lg pr-1 pl-1 transition-colors hover:bg-ink-50 ${isDragging ? 'bg-white opacity-60 shadow-sm' : ''}`}
    >
      <button
        type="button"
        aria-label="순서 변경"
        className="grid h-7 w-6 shrink-0 cursor-grab touch-none place-items-center text-ink-400 transition-colors group-hover:text-ink-700 active:cursor-grabbing"
        {...dragHandleAttributes}
        {...dragHandleListeners}
      >
        <GripVertical size={16} />
      </button>
      <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink-950">
        {name}
      </span>
      <span className="hidden shrink-0 text-[12px] whitespace-nowrap text-ink-700 group-hover:inline">
        {log}
      </span>
      {count !== undefined ? (
        <span
          className={`inline-flex h-6 shrink-0 items-center rounded-md px-2 text-[12px] font-medium whitespace-nowrap tabular-nums ${
            count ? 'bg-blue-50 text-blue-600' : 'bg-ink-100 text-ink-700'
          }`}
          title={`연결된 ${countLabel} ${count}개`}
        >
          {countLabel} {count}개
        </span>
      ) : null}
      <button
        type="button"
        onClick={onStartEdit}
        aria-label="이름 수정"
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-ink-700 transition hover:bg-ink-300 hover:text-ink-950"
      >
        <EditIcon />
      </button>
      <button
        type="button"
        onClick={onDelete}
        aria-label="삭제"
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-ink-700 transition hover:bg-rose-50 hover:text-rose-500"
      >
        <Trash2 className="h-4 w-4" strokeWidth={1.75} />
      </button>
    </div>
  );
}
