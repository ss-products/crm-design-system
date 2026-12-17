'use client';

import type { ReactNode } from 'react';

type FilterMatrixPairRow = {
  type: 'pair';
  leftLabel: string;
  left: ReactNode;
  rightLabel: string;
  right: ReactNode;
  leftAlign?: 'center' | 'start';
  rightAlign?: 'center' | 'start';
};

type FilterMatrixSingleRow = {
  type: 'single';
  label: string;
  content: ReactNode;
  contentAlign?: 'center' | 'start';
};

export type FilterMatrixRow = FilterMatrixPairRow | FilterMatrixSingleRow;

export function FilterMatrix({ rows }: { rows: FilterMatrixRow[] }) {
  return (
    <div className="overflow-visible border-y border-ink-100 bg-white">
      {rows.map((row, index) =>
        row.type === 'pair' ? (
          <div
            key={`${row.leftLabel}-${row.rightLabel}-${index}`}
            className={`grid grid-cols-1 lg:grid-cols-2 ${index > 0 ? 'border-t border-ink-100' : ''}`}
          >
            <FilterMatrixCell label={row.leftLabel}>
              {row.left}
            </FilterMatrixCell>
            <FilterMatrixCell
              label={row.rightLabel}
              isRightHalf
              contentAlign={row.rightAlign}
            >
              {row.right}
            </FilterMatrixCell>
          </div>
        ) : (
          <div
            key={`${row.label}-${index}`}
            className={`border-t border-ink-100 ${index === 0 ? 'border-t-0' : ''}`}
          >
            <FilterMatrixCell
              label={row.label}
              fullWidth
              contentAlign={row.contentAlign}
            >
              {row.content}
            </FilterMatrixCell>
          </div>
        ),
      )}
    </div>
  );
}

function FilterMatrixCell({
  label,
  children,
  fullWidth = false,
  isRightHalf = false,
  contentAlign = 'center',
}: {
  label: string;
  children: ReactNode;
  fullWidth?: boolean;
  isRightHalf?: boolean;
  contentAlign?: 'center' | 'start';
}) {
  const gridClass = fullWidth
    ? 'grid grid-cols-1 lg:grid-cols-[140px_minmax(0,1fr)]'
    : isRightHalf
      ? 'grid grid-cols-[140px_minmax(0,1fr)] lg:border-l lg:border-ink-100'
      : 'grid grid-cols-[140px_minmax(0,1fr)] border-b border-ink-100 lg:border-b-0';

  return (
    <div className={`${gridClass} min-h-[70px]`}>
      <div className="flex items-center border-r border-ink-100 bg-ink-50 px-4 py-3.5 text-sm font-semibold text-ink-700">
        {label}
      </div>
      <div
        className={`flex min-w-0 bg-white px-4 py-3.5 ${
          contentAlign === 'start' ? 'items-start' : 'items-center'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
