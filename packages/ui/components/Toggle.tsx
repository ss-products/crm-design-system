'use client';

type ToggleSize = 'sm' | 'md';

const SIZE_CLASS: Record<
  ToggleSize,
  { track: string; knob: string; on: string; off: string }
> = {
  sm: {
    track: 'h-[18px] w-8',
    knob: 'h-3.5 w-3.5',
    on: 'translate-x-[16px]',
    off: 'translate-x-[2px]',
  },
  md: {
    track: 'h-5 w-9',
    knob: 'h-4 w-4',
    on: 'translate-x-[18px]',
    off: 'translate-x-[2px]',
  },
};

export function Toggle({
  checked,
  onChange,
  disabled,
  ariaLabel,
  size = 'md',
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  ariaLabel?: string;
  size?: ToggleSize;
}) {
  const sizeClass = SIZE_CLASS[size];
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex shrink-0 items-center rounded-full transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:ring-offset-1 ${
        sizeClass.track
      } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${
        checked
          ? 'bg-blue-500 hover:bg-blue-600'
          : 'bg-ink-300 hover:bg-ink-400'
      }`}
    >
      <span
        className={`absolute block rounded-full bg-white shadow-[0_1px_2px_rgba(15,23,42,0.2)] transition-transform duration-200 ${
          sizeClass.knob
        } ${checked ? sizeClass.on : sizeClass.off}`}
      />
    </button>
  );
}
