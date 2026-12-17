'use client';

import { Pagination } from './Pagination';

type ListPaginationFooterProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
};

export function ListPaginationFooter({
  page,
  totalPages,
  onChange,
  className = 'px-6 pb-6',
}: ListPaginationFooterProps) {
  if (totalPages <= 1) return null;

  return (
    <div className={className}>
      <Pagination page={page} totalPages={totalPages} onChange={onChange} />
    </div>
  );
}
