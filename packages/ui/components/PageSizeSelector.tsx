'use client';

import { useEffect, useRef, useState } from 'react';
import { SelectChevron } from './SelectChevron';

type PageSizeSelectorProps = {
  pageSize: number;
  options?: number[];
  onChange: (size: number) => void;
};

export function PageSizeSelector({
  pageSize,
  options = [10, 30, 50, 100],
  onChange,
}: PageSizeSelectorProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="text-b3-r flex items-center gap-1.5 rounded-full border border-ink-300 bg-white py-1.5 pr-3.5 pl-3 text-ink-950 hover:bg-ink-50"
      >
        {pageSize}개씩 보기
        <SelectChevron isOpen={open} />
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-1 w-36 overflow-hidden rounded-xl border border-ink-300 bg-white shadow-lg">
          {options.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => {
                onChange(size);
                setOpen(false);
              }}
              className={`text-b3-r block w-full px-4 py-2 text-left hover:bg-ink-50 ${
                size === pageSize ? 'text-b3-sb text-blue-500' : 'text-ink-950'
              }`}
            >
              {size}개씩 보기
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
