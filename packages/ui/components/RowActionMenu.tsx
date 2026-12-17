'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import {
  CopyActionIcon,
  EditActionIcon,
  RestoreActionIcon,
  TrashActionIcon,
} from './action-icons';

type RowActionMenuProps = {
  editHref?: string;
  onEdit?: () => void;
  onDuplicate?: () => void;
  onPreview?: () => void;
  onRestore?: () => void;
  onDelete?: () => void;
  /** 메뉴 하단에 구분선과 함께 붙는 부가 정보 (담당자·업데이트 일시 등) */
  meta?: { label: string; value: string }[];
  variant?: 'default' | 'banner';
};

export function RowActionMenu({
  editHref,
  onEdit,
  onDuplicate,
  onPreview,
  onRestore,
  onDelete,
  meta,
  variant = 'default',
}: RowActionMenuProps) {
  const metaRows = meta?.filter((row) => row.value) ?? [];
  const [isOpen, setIsOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<{
    top?: number;
    bottom?: number;
    right: number;
  } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (isOpen) {
      setIsOpen(false);
      setMenuPos(null);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    // 부가 정보가 붙으면 메뉴가 그만큼 길어지므로 위/아래 배치 판단에 함께 반영합니다.
    const MENU_HEIGHT =
      variant === 'banner'
        ? 172
        : 124 + (metaRows.length ? metaRows.length * 32 + 12 : 0);
    const spaceBelow = window.innerHeight - rect.bottom;
    setMenuPos(
      spaceBelow >= MENU_HEIGHT
        ? { top: rect.bottom + 4, right: window.innerWidth - rect.right }
        : {
            bottom: window.innerHeight - rect.top + 4,
            right: window.innerWidth - rect.right,
          },
    );
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setMenuPos(null);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        close();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        aria-label="행 작업 메뉴"
        onClick={handleToggle}
        className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-ink-100"
      >
        ⋯
      </button>

      {isOpen && menuPos && (
        <div
          ref={menuRef}
          style={{
            position: 'fixed',
            top: menuPos.top ?? 'auto',
            bottom: menuPos.bottom ?? 'auto',
            right: menuPos.right,
          }}
          className={
            variant === 'banner'
              ? 'z-50 w-56 rounded-xl border border-ink-300 bg-white p-2 shadow-lg'
              : `z-50 rounded-lg border border-ink-300 bg-white p-1 shadow-lg ${metaRows.length ? 'w-52' : 'w-28'}`
          }
        >
          {variant === 'banner' ? (
            <>
              {onDuplicate ? (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDuplicate();
                    close();
                  }}
                  className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-ink-900 hover:bg-ink-50"
                >
                  <CopyActionIcon className="h-4.5 w-4.5 text-ink-700" />
                  배너 복제
                </button>
              ) : null}
              {onPreview ? (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onPreview();
                    close();
                  }}
                  className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-ink-900 hover:bg-ink-50"
                >
                  <Eye
                    className="h-4.5 w-4.5 text-ink-800"
                    aria-hidden="true"
                  />
                  미리보기
                </button>
              ) : null}
              {onDelete ? (
                <div className="mt-2 border-t border-ink-100 pt-2">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onDelete();
                      close();
                    }}
                    className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-rose-500 hover:bg-rose-50"
                  >
                    <TrashActionIcon className="h-4.5 w-4.5" />
                    휴지통으로 이동
                  </button>
                </div>
              ) : null}
            </>
          ) : (
            <>
              {editHref ? (
                <Link
                  href={editHref}
                  onClick={close}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-ink-950 hover:bg-ink-100"
                >
                  <EditIcon />
                  수정
                </Link>
              ) : onEdit ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit();
                    close();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-ink-950 hover:bg-ink-100"
                >
                  <EditIcon />
                  수정
                </button>
              ) : null}

              {onDuplicate && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDuplicate();
                    close();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-ink-950 hover:bg-ink-100"
                >
                  <CopyIcon />
                  복제
                </button>
              )}

              {onRestore && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRestore();
                    close();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-ink-950 hover:bg-ink-100"
                >
                  <RestoreIcon />
                  복원
                </button>
              )}

              {onDelete && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                    close();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-500 hover:bg-ink-100"
                >
                  <RemoveIcon />
                  삭제
                </button>
              )}

              {/* 교육과정 목록 더보기 메뉴와 동일한 형태의 부가 정보 영역입니다. */}
              {metaRows.length ? (
                <div className="-mx-1 mt-1 -mb-1 flex flex-col items-start gap-1 rounded-b-lg border-t border-ink-100 bg-ink-50/60 px-4 py-2.5 text-left text-[11px] text-ink-500">
                  {metaRows.map((row) => (
                    <span key={row.label} className="truncate">
                      {row.label} {row.value}
                    </span>
                  ))}
                </div>
              ) : null}
            </>
          )}
        </div>
      )}
    </>
  );
}

/* 액션 아이콘은 사이드바 메뉴와 같은 스타일을 쓰는 공용 아이콘을 그대로 내보냅니다. */
export const EditIcon = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <EditActionIcon className={className} />
);
export const CopyIcon = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <CopyActionIcon className={className} />
);
export const RemoveIcon = ({
  className = 'h-4 w-4',
}: {
  className?: string;
}) => <TrashActionIcon className={className} />;
export const RestoreIcon = ({
  className = 'h-4 w-4',
}: {
  className?: string;
}) => <RestoreActionIcon className={className} />;
