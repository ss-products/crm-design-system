'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';

/**
 * 화면 공통 버튼입니다.
 *
 * - `variant`: primary(주요 행동) · secondary(흰 바탕 테두리) · ghost(배경 없음) · danger(삭제) · ai(AI 로 채우기 — 파랑→보라 그라데이션)
 * - `size`: sm(상단바·행 안) · md(목록 헤더의 등록 버튼) · lg(폼 하단)
 * - `href` 를 주면 같은 모양의 링크로 렌더링합니다.
 */
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'ai';
type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-blue-500 text-white hover:bg-blue-600',
  secondary:
    'border border-ink-300 bg-white text-ink-950 hover:border-ink-400 hover:bg-ink-50',
  ghost: 'text-ink-900 hover:bg-ink-100 hover:text-ink-950',
  danger:
    'border border-rose-200 bg-white text-rose-500 hover:border-rose-300 hover:bg-rose-50',
  ai: 'bg-gradient-to-r from-blue-500 to-violet-500 text-white hover:from-blue-600 hover:to-violet-600',
};

const SIZE: Record<ButtonSize, string> = {
  sm: 'h-8 rounded-md px-3 text-[14px]',
  md: 'h-10 rounded-lg px-4 text-sm',
  lg: 'h-12 rounded-lg px-5 text-[15px]',
};

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 버튼을 가로 전체로 늘립니다(폼 하단 등). */
  block?: boolean;
  className?: string;
};

type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

type LinkProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  'aria-label'?: string;
  onClick?: () => void;
};

const baseClass = (
  variant: ButtonVariant,
  size: ButtonSize,
  block: boolean,
  className: string,
) =>
  `inline-flex shrink-0 items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
    SIZE[size]
  } ${VARIANT[variant]} ${block ? 'w-full' : ''} ${className}`;

function Button(props: ButtonProps | LinkProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    block = false,
    className = '',
  } = props;
  const classes = baseClass(variant, size, block, className);

  if ('href' in props && props.href !== undefined) {
    const { href, target, rel, onClick } = props;
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={props['aria-label']}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  /* 스타일 전용 props 는 DOM 으로 넘기지 않습니다. */
  const { type = 'button', ...rest } = props as ButtonProps;
  delete (rest as Record<string, unknown>).children;
  delete (rest as Record<string, unknown>).variant;
  delete (rest as Record<string, unknown>).size;
  delete (rest as Record<string, unknown>).block;
  delete (rest as Record<string, unknown>).className;
  delete (rest as Record<string, unknown>).href;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export { Button };
export type { ButtonSize, ButtonVariant };
