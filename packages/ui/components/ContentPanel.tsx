'use client';

import type { ReactNode } from 'react';

type ContentPanelProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section';
};

const baseClassName =
  'rounded-[20px] bg-white px-6 py-5 shadow-[0_1px_0_rgba(15,23,42,0.04)]';

export function ContentPanel({
  children,
  className = '',
  as = 'div',
}: ContentPanelProps) {
  const Component = as;
  return (
    <Component className={`${baseClassName} ${className}`.trim()}>
      {children}
    </Component>
  );
}
