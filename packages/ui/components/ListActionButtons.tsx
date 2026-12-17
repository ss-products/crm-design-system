'use client';

import type { ReactNode } from 'react';

type ListActionButtonsProps = {
  onSmsClick: () => void;
  onDownloadClick: () => void;
  smsDisabled?: boolean;
  downloadDisabled?: boolean;
  isDownloading?: boolean;
  smsLabel?: string;
  downloadLabel?: string;
  smsCount?: number;
  className?: string;
  smsButtonClassName?: string;
  downloadButtonClassName?: string;
  downloadIcon?: ReactNode;
};

function DefaultDownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M8 2.5V9M8 9L5.5 6.5M8 9L10.5 6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 11.5V13.5H12.5V11.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ListActionButtons({
  onSmsClick,
  onDownloadClick,
  smsDisabled = false,
  downloadDisabled = false,
  isDownloading = false,
  smsLabel = '문자 보내기',
  downloadLabel = '엑셀 다운받기',
  smsCount,
  className = '',
  smsButtonClassName = '',
  downloadButtonClassName = '',
  downloadIcon,
}: ListActionButtonsProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`.trim()}>
      <button
        type="button"
        onClick={onSmsClick}
        disabled={smsDisabled}
        className={`text-b3-m rounded-lg border border-ink-400 bg-white px-4 py-2 text-ink-900 hover:bg-ink-50 disabled:cursor-not-allowed disabled:opacity-50 ${smsButtonClassName}`.trim()}
      >
        {smsLabel}
        {typeof smsCount === 'number' && smsCount > 0 ? ` (${smsCount})` : ''}
      </button>
      <button
        type="button"
        onClick={onDownloadClick}
        disabled={downloadDisabled}
        className={`text-b3-m flex items-center gap-1.5 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50 ${downloadButtonClassName}`.trim()}
      >
        {downloadIcon ?? <DefaultDownloadIcon />}
        {isDownloading ? '다운로드 중...' : downloadLabel}
      </button>
    </div>
  );
}

export default ListActionButtons;
