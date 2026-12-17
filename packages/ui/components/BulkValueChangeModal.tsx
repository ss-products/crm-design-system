'use client';

import type { ReactNode } from 'react';
import { CustomSelect } from './CustomSelect';
import { Button } from './Button';

/**
 * 목록에서 선택한 항목의 값 하나를 한 번에 바꾸는 모달입니다.
 * (예: 수강 후기 유형 일괄 변경 — FAQ·공지의 카테고리 일괄 변경과 같은 모양)
 */
function BulkValueChangeModal({
  open,
  title,
  label,
  value = '',
  options = [],
  field,
  saveDisabled = false,
  placeholder = '선택안함',
  saveLabel = '저장',
  onClose,
  onChange,
  onSave,
}: {
  open: boolean;
  title: string;
  label: string;
  value?: string;
  options?: { value: string; label: string }[];
  /** 기본 선택 상자 대신 넣을 입력(검색 드롭다운 등) */
  field?: ReactNode;
  saveDisabled?: boolean;
  placeholder?: string;
  saveLabel?: string;
  onClose: () => void;
  onChange?: (value: string) => void;
  onSave: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-lg">
        <div className="border-b border-ink-300 px-6 py-4 text-sm font-semibold text-ink-900">
          {title}
        </div>
        <div className="px-6 py-5">
          <p className="mb-2 font-semibold text-ink-950">{label}</p>
          {field ?? (
            <CustomSelect
              value={value}
              onChange={(next) => onChange?.(next)}
              options={options}
              placeholder={placeholder}
            />
          )}
        </div>
        <div className="flex items-center gap-3 px-6 pb-4">
          <Button variant="secondary" onClick={onClose} className="flex-1">
            닫기
          </Button>
          <Button onClick={onSave} disabled={saveDisabled} className="flex-1">
            {saveLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

export { BulkValueChangeModal };
