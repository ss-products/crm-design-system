'use client';

import type { Ref } from 'react';
import { Check, Minus } from 'lucide-react';

/**
 * 네이티브 checkbox를 sr-only로 숨기고 박스를 직접 그리는 커스텀 체크박스.
 * 키보드 포커스·스크린리더 동작은 네이티브 input이 그대로 담당한다.
 */
export function Checkbox({
  checked,
  onChange,
  disabled,
  indeterminate = false,
  children,
  className = '',
  ariaLabel,
  inputRef,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  /** 일부만 선택된 상태 — 체크 대신 '−'를 보여줍니다. */
  indeterminate?: boolean;
  children?: React.ReactNode;
  className?: string;
  /** 글자 없이 박스만 쓸 때의 접근성 이름입니다. */
  ariaLabel?: string;
  /** indeterminate 등 네이티브 input 속성을 제어해야 할 때 사용합니다. */
  inputRef?: Ref<HTMLInputElement>;
}) {
  return (
    /*
      relative: 숨긴 input(sr-only = position:absolute)의 기준을 이 label로 묶습니다.
      없으면 기준이 스크롤 영역을 건너뛴 바깥 positioned 조상(예: 고정된 <main>)이 되어,
      클릭 시 브라우저가 포커스된 input을 보이게 하려고 그 조상을 강제로 스크롤합니다.
      (overflow-hidden 이어도 스크롤됨 → 화면 전체가 위로 밀리고 아래가 비는 증상)
    */
    <label
      className={`group relative inline-flex w-fit items-center gap-2 text-sm transition select-none ${
        disabled
          ? 'cursor-not-allowed text-ink-500'
          : 'cursor-pointer text-ink-800 hover:text-ink-950'
      } ${className}`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        ref={inputRef}
        aria-label={ariaLabel}
        aria-checked={indeterminate ? 'mixed' : checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border bg-white text-white transition peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500/30 peer-focus-visible:ring-offset-1 peer-disabled:border-ink-300 peer-disabled:bg-ink-100 ${
          indeterminate
            ? 'border-blue-500 bg-blue-500 group-hover:border-blue-600 group-hover:bg-blue-600'
            : 'border-ink-400 group-hover:border-ink-500 peer-checked:border-blue-500 peer-checked:bg-blue-500 peer-checked:group-hover:border-blue-600 peer-checked:group-hover:bg-blue-600 [&_svg]:opacity-0 peer-checked:[&_svg]:opacity-100'
        }`}
      >
        {indeterminate ? (
          <Minus className="h-3 w-3" strokeWidth={3.5} />
        ) : (
          <Check className="h-3 w-3 transition-opacity" strokeWidth={3.5} />
        )}
      </span>
      {children}
    </label>
  );
}
