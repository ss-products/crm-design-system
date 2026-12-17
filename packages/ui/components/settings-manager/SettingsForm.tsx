'use client';

import type { ReactNode } from 'react';
import { AlertCircle, Check } from 'lucide-react';
import { Button } from '../Button';
import { RequiredMark } from '../RequiredMark';

/**
 * 디자인 시스템 TextField(FormDocs) 규격을 모달 밀도에 맞춘 입력 클래스입니다.
 * 오류 상태는 aria-invalid 로 표시합니다(globals.css 공통 빨간 테두리).
 */
const SETTINGS_INPUT_CLASS =
  'h-10 w-full rounded-lg border border-ink-400 bg-white px-3 text-sm text-ink-950 transition outline-none placeholder:font-normal placeholder:text-ink-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 disabled:cursor-not-allowed disabled:bg-ink-50 disabled:text-ink-500';
/** 설정 폼 라벨 클래스 — SettingsField 밖에서 라벨만 쓸 때 맞춰 씁니다. */
const SETTINGS_LABEL_CLASS =
  'mb-1.5 block text-[13px] font-medium text-ink-800';
/** CustomSelect(h-11 고정) 트리거를 입력 높이(h-10)에 맞추는 래퍼 클래스입니다. */
const SETTINGS_SELECT_WRAPPER_CLASS = 'min-w-0 [&>div>button:first-child]:h-10';

function SettingsField({
  label,
  required = false,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string | null;
  children: ReactNode;
}) {
  return (
    <label className="block min-w-0">
      <span className={SETTINGS_LABEL_CLASS}>
        {label}
        {required ? <RequiredMark /> : null}
      </span>
      {children}
      {error ? (
        <span className="mt-1.5 block text-xs text-rose-500">{error}</span>
      ) : null}
    </label>
  );
}

/** 저장 결과·검증 오류를 패널 상단에 한 줄로 보여 줍니다. */
function SettingsNotice({
  error,
  success,
}: {
  error?: string | null;
  success?: string | null;
}) {
  if (!error && !success) return null;
  const isError = Boolean(error);
  const Icon = isError ? AlertCircle : Check;
  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={`mb-5 flex items-start gap-2 rounded-lg px-3.5 py-2.5 text-sm ${
        isError ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-700'
      }`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{error ?? success}</span>
    </div>
  );
}

function SettingsSectionTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-4">
      <h3 className="text-[15px] font-semibold text-ink-950">{title}</h3>
      {description ? (
        <p className="mt-0.5 text-xs text-ink-500">{description}</p>
      ) : null}
    </div>
  );
}

/** 패널 하단 고정 버튼 영역입니다. 보기 전용이면 닫기만 둡니다. */
function SettingsFooter({
  canEdit,
  isBusy,
  saveDisabled,
  onCancel,
  onSave,
}: {
  canEdit: boolean;
  isBusy: boolean;
  saveDisabled?: boolean;
  onCancel: () => void;
  onSave: () => void;
}) {
  return (
    <div className="flex shrink-0 items-center justify-end gap-2 border-t border-ink-100 px-6 py-4">
      <Button
        variant="secondary"
        size="md"
        onClick={onCancel}
        disabled={isBusy}
      >
        {canEdit ? '취소' : '닫기'}
      </Button>
      {canEdit ? (
        <Button
          variant="primary"
          size="md"
          onClick={onSave}
          disabled={isBusy || saveDisabled}
          className="min-w-[88px]"
        >
          {isBusy ? '저장 중...' : '저장'}
        </Button>
      ) : null}
    </div>
  );
}

export {
  SETTINGS_INPUT_CLASS,
  SETTINGS_LABEL_CLASS,
  SETTINGS_SELECT_WRAPPER_CLASS,
  SettingsField,
  SettingsFooter,
  SettingsNotice,
  SettingsSectionTitle,
};
