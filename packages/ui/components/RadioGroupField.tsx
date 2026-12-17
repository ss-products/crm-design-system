'use client';

type RadioOption<T extends string> = {
  value: T;
  label: string;
  description?: string;
};

type RadioGroupFieldProps<T extends string> = {
  name: string;
  value: T | '';
  options: RadioOption<T>[];
  onChange: (value: T) => void;
  ariaLabel: string;
  disabled?: boolean;
  /** 한 줄에 몇 칸으로 깔지 (기본 1열) */
  columns?: 1 | 2;
  spacing?: 'default' | 'relaxed';
  className?: string;
};

/**
 * 라디오 그룹입니다.
 * 선택지를 카드로 감싸지 않고 동그라미 + 글자만 세워 둡니다.
 */
export function RadioGroupField<T extends string>({
  name,
  value,
  options,
  onChange,
  ariaLabel,
  disabled = false,
  columns = 1,
  spacing = 'default',
  className = '',
}: RadioGroupFieldProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={`grid gap-x-5 ${spacing === 'relaxed' ? 'gap-y-4' : 'gap-y-2.5'} ${
        columns === 2 ? 'grid-cols-2' : 'grid-cols-1'
      } ${className}`}
    >
      {options.map((option) => {
        const checked = value === option.value;
        return (
          /*
            relative: 숨긴 input(sr-only = position:absolute)의 기준을 이 label로 묶습니다.
            없으면 클릭할 때 브라우저가 바깥 고정 영역을 강제로 스크롤합니다.
          */
          <label
            key={option.value}
            className={`group relative flex w-fit items-start gap-2 ${
              disabled ? 'cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={checked}
              disabled={disabled}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border bg-white transition peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500/30 peer-focus-visible:ring-offset-1 ${
                checked
                  ? 'border-blue-500'
                  : 'border-ink-400 group-hover:border-ink-500'
              } ${disabled ? 'opacity-50' : ''}`}
            >
              {checked ? (
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
              ) : null}
            </span>
            <span className="min-w-0">
              <span
                className={`block text-sm ${
                  disabled
                    ? 'text-ink-500'
                    : checked
                      ? 'font-semibold text-ink-950'
                      : 'text-ink-800 group-hover:text-ink-950'
                }`}
              >
                {option.label}
              </span>
              {option.description ? (
                <span
                  className={`mt-0.5 block text-xs ${
                    disabled ? 'text-ink-400' : 'text-ink-700'
                  }`}
                >
                  {option.description}
                </span>
              ) : null}
            </span>
          </label>
        );
      })}
    </div>
  );
}

export type { RadioOption };
