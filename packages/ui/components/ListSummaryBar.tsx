import type { ReactNode } from 'react';

type ListSummaryBarProps = {
  left: ReactNode;
  right?: ReactNode;
  className?: string;
};

export function ListSummaryBar({
  left,
  right,
  className = '',
}: ListSummaryBarProps) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 py-3.5 ${className}`}
    >
      <div className="flex flex-wrap items-center gap-3">{left}</div>
      <div className="flex flex-wrap items-center gap-4">{right ?? null}</div>
    </div>
  );
}
