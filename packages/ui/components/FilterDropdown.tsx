'use client';

import type { ReactNode } from 'react';
import { SelectChevron } from './SelectChevron';

type FilterDropdownProps = {
  label: string;
  isActive: boolean;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
};

export function FilterDropdown({
  label,
  isActive,
  isOpen,
  onToggle,
  children,
}: FilterDropdownProps) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className={`text-b4-m flex items-center gap-1 rounded-full py-1.5 pr-3.5 pl-3 transition ${
          isActive
            ? 'bg-blue-500 text-white'
            : 'bg-ink-100 text-ink-950 hover:bg-ink-300'
        }`}
      >
        {label}
        <SelectChevron
          isOpen={isOpen}
          className={isActive ? '!text-white' : ''}
        />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 z-20 mt-1 min-w-max rounded-xl border border-ink-300 bg-white p-2 shadow-lg">
          {children}
        </div>
      )}
    </div>
  );
}
