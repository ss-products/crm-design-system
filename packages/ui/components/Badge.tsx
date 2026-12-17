import type { ReactNode } from 'react';

/**
 * 상태·분류를 한 단어로 보여 주는 배지입니다.
 *
 * - `tone` 은 뜻으로 고릅니다: brand(공개·활성), neutral(비공개·분류),
 *   success(완료 — 메인 블루), warning(주의 — 빨강), danger(삭제·오류 — 빨강),
 *   upcoming(게시 예정·초안 — 초록), caution(미등록·확인 필요 — 앰버)
 * - `variant` 는 강조 정도입니다: soft(기본) · solid(가장 강함) · outline(테두리만)
 * - 색만으로 뜻을 전하지 않도록 반드시 텍스트를 함께 둡니다.
 */
type BadgeTone =
  | 'neutral'
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger'
  | 'upcoming'
  | 'caution';
type BadgeVariant = 'soft' | 'solid' | 'outline';
type BadgeSize = 'sm' | 'md';

const SOFT: Record<BadgeTone, string> = {
  neutral: 'bg-ink-100 text-ink-800',
  brand: 'bg-blue-50 text-blue-600',
  success: 'bg-blue-50 text-blue-600',
  warning: 'bg-rose-50 text-rose-600',
  danger: 'bg-rose-100 text-rose-700',
  upcoming: 'bg-amber-50 text-amber-700',
  caution: 'bg-amber-100 text-amber-800',
};

const SOLID: Record<BadgeTone, string> = {
  neutral: 'bg-ink-800 text-white',
  brand: 'bg-blue-500 text-white',
  success: 'bg-blue-500 text-white',
  warning: 'bg-rose-500 text-white',
  danger: 'bg-rose-600 text-white',
  upcoming: 'bg-amber-500 text-white',
  caution: 'bg-amber-500 text-white',
};

const OUTLINE: Record<BadgeTone, string> = {
  neutral: 'border border-ink-300 text-ink-800',
  brand: 'border border-blue-200 text-blue-600',
  success: 'border border-blue-200 text-blue-600',
  warning: 'border border-rose-200 text-rose-600',
  danger: 'border border-rose-300 text-rose-700',
  upcoming: 'border border-amber-200 text-amber-700',
  caution: 'border border-amber-200 text-amber-700',
};

const DOT: Record<BadgeTone, string> = {
  neutral: 'bg-ink-700',
  brand: 'bg-blue-500',
  success: 'bg-blue-500',
  warning: 'bg-rose-500',
  danger: 'bg-rose-600',
  upcoming: 'bg-amber-500',
  caution: 'bg-amber-500',
};

const SIZE: Record<BadgeSize, string> = {
  sm: 'px-1.5 py-0.5 text-[11px]',
  md: 'px-2 py-0.5 text-xs',
};

function Badge({
  children,
  tone = 'neutral',
  variant = 'soft',
  size = 'sm',
  dot = false,
  className = '',
}: {
  children: ReactNode;
  tone?: BadgeTone;
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** 색 앞에 작은 점을 둬 색약 사용자도 구분할 수 있게 합니다. */
  dot?: boolean;
  className?: string;
}) {
  const toneClass =
    variant === 'solid'
      ? SOLID[tone]
      : variant === 'outline'
        ? OUTLINE[tone]
        : SOFT[tone];

  return (
    <span
      className={`inline-flex max-w-full items-center gap-1 truncate rounded-md font-semibold whitespace-nowrap ${SIZE[size]} ${toneClass} ${className}`}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            variant === 'solid' ? 'bg-white/80' : DOT[tone]
          }`}
        />
      ) : null}
      {children}
    </span>
  );
}

export { Badge };
export type { BadgeSize, BadgeTone, BadgeVariant };
