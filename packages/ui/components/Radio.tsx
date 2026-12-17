'use client';

/**
 * 네이티브 radio를 sr-only로 숨기고 원을 직접 그리는 커스텀 라디오.
 * 키보드 포커스·스크린리더 동작은 네이티브 input이 그대로 담당한다.
 * (Checkbox.tsx와 동일한 구조 — 시각 요소만 원형으로 다름)
 */
export function Radio({
  checked,
  onChange,
  name,
  disabled,
  children,
  className = '',
}: {
  checked: boolean;
  onChange: () => void;
  name?: string;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    /* relative: sr-only input 의 기준을 label 로 묶습니다. (Checkbox.tsx 주석 참고) */
    <label
      className={`group relative inline-flex w-fit items-center gap-2 text-sm transition select-none ${
        disabled
          ? 'cursor-not-allowed text-ink-500'
          : 'cursor-pointer text-ink-800 hover:text-ink-950'
      } ${className}`}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-ink-400 bg-white transition group-hover:border-ink-500 peer-checked:border-blue-500 peer-checked:group-hover:border-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500/30 peer-focus-visible:ring-offset-1 peer-disabled:border-ink-300 peer-disabled:bg-ink-100 [&>span]:scale-0 peer-checked:[&>span]:scale-100"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-blue-500 transition-transform" />
      </span>
      {children}
    </label>
  );
}
