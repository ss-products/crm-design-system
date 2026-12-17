'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { Download, Eye, Loader2 } from 'lucide-react';
import {
  CopyActionIcon,
  EditActionIcon,
  RestoreActionIcon,
  TrashActionIcon,
} from './action-icons';
import { HoverTooltip } from './HoverTooltip';

/**
 * 목록 행의 액션 버튼 묶음입니다.
 * 라벨 없는 32px 정사각 아이콘 버튼으로, 팝업·배너·FAQ 목록이 같은 모양을 씁니다.
 */

const BUTTON_CLASS =
  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition';
const NEUTRAL_CLASS = 'text-ink-800 hover:bg-ink-100 hover:text-ink-950';
const DANGER_CLASS = 'text-rose-500 hover:bg-rose-50 hover:text-rose-600';

function ActionButton({
  label,
  tooltip,
  onClick,
  tone = 'neutral',
  disabled,
  children,
}: {
  label: string;
  /** 툴팁에 라벨보다 많은 내용(주소 등)을 보여 줄 때 씁니다. 없으면 label 을 씁니다. */
  tooltip?: ReactNode;
  onClick: () => void;
  tone?: 'neutral' | 'danger';
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    /* 비활성 버튼은 마우스 이벤트를 받지 않으므로, 툴팁은 감싼 요소가 받게 합니다. */
    <HoverTooltip
      message={tooltip ?? label}
      className={disabled ? 'cursor-not-allowed' : ''}
    >
      <button
        type="button"
        aria-label={label}
        disabled={disabled}
        onClick={(event) => {
          event.stopPropagation();
          onClick();
        }}
        className={`${BUTTON_CLASS} ${
          tone === 'danger' ? DANGER_CLASS : NEUTRAL_CLASS
        } disabled:pointer-events-none disabled:text-ink-400 disabled:hover:bg-transparent`}
      >
        {children}
      </button>
    </HoverTooltip>
  );
}

function RowIconActions({
  onDownload,
  isDownloading = false,
  downloadLabel = '다운로드',
  downloadDisabledLabel,
  onCopy,
  copyLabel = '복사',
  copyTooltip,
  editHref,
  onEdit,
  onPreview,
  onDuplicate,
  onRestore,
  onDelete,
  deleteLabel = '삭제',
  editLabel = '편집',
  className = '',
}: {
  /** 넘기면 편집 버튼 왼쪽에 다운로드 버튼을 둡니다. */
  onDownload?: () => void;
  /** 다운로드 중에는 버튼을 막고 스피너를 보여 줍니다. */
  isDownloading?: boolean;
  /** 다운로드 버튼 툴팁 문구 */
  downloadLabel?: string;
  /** 넘기면 다운로드 버튼을 비활성화하고 이 문구를 툴팁으로 보여 줍니다. */
  downloadDisabledLabel?: string;
  /** 넘기면 복사 버튼을 둡니다(슬러그 · 주소 복사 등). 없애려면 넘기지 않습니다. */
  onCopy?: () => void;
  copyLabel?: string;
  /** 복사 버튼 툴팁 — 복사될 값을 함께 보여 줄 때 */
  copyTooltip?: ReactNode;
  /** 편집이 페이지 이동이면 href 를, 모달/드로어면 onEdit 을 넘깁니다. */
  editHref?: string;
  onEdit?: () => void;
  onPreview?: () => void;
  onDuplicate?: () => void;
  onRestore?: () => void;
  onDelete?: () => void;
  deleteLabel?: string;
  editLabel?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-end gap-0.5 ${className}`}>
      {onDownload ? (
        <ActionButton
          label={
            downloadDisabledLabel ??
            (isDownloading ? '내려받는 중' : downloadLabel)
          }
          onClick={onDownload}
          disabled={isDownloading || Boolean(downloadDisabledLabel)}
        >
          {isDownloading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
        </ActionButton>
      ) : null}
      {onCopy ? (
        <ActionButton label={copyLabel} tooltip={copyTooltip} onClick={onCopy}>
          <CopyActionIcon className="h-[18px] w-[18px]" />
        </ActionButton>
      ) : null}
      {editHref ? (
        <HoverTooltip message={editLabel}>
          <Link
            href={editHref}
            aria-label={editLabel}
            onClick={(event) => event.stopPropagation()}
            className={`${BUTTON_CLASS} ${NEUTRAL_CLASS}`}
          >
            <EditActionIcon className="h-[18px] w-[18px]" />
          </Link>
        </HoverTooltip>
      ) : null}
      {!editHref && onEdit ? (
        <ActionButton label={editLabel} onClick={onEdit}>
          <EditActionIcon className="h-[18px] w-[18px]" />
        </ActionButton>
      ) : null}
      {onPreview ? (
        <ActionButton label="미리보기" onClick={onPreview}>
          <Eye className="h-4 w-4" />
        </ActionButton>
      ) : null}
      {onDuplicate ? (
        <ActionButton label="복제" onClick={onDuplicate}>
          <CopyActionIcon className="h-[18px] w-[18px]" />
        </ActionButton>
      ) : null}
      {onRestore ? (
        <ActionButton label="복원" onClick={onRestore}>
          <RestoreActionIcon className="h-[18px] w-[18px]" />
        </ActionButton>
      ) : null}
      {onDelete ? (
        <ActionButton label={deleteLabel} onClick={onDelete} tone="danger">
          <TrashActionIcon className="h-[18px] w-[18px]" />
        </ActionButton>
      ) : null}
    </div>
  );
}

export { ActionButton as RowIconButton, RowIconActions };
