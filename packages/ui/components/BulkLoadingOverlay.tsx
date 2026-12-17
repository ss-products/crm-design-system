'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { LoadingSpinner } from './LoadingSpinner';

export function BulkLoadingOverlay({ message }: { message: string }) {
  const [dots, setDots] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setDots((prev) => (prev % 3) + 1);
    }, 500);
    return () => clearInterval(id);
  }, []);

  if (typeof document === 'undefined') return null;

  // 쌓임 맥락에 갇히지 않도록 body로 포털합니다.
  return createPortal(
    <div className="fixed inset-0 z-[var(--z-overlay-top)] flex flex-col items-center justify-center bg-black/50">
      <LoadingSpinner size="lg" variant="white" />
      <p className="mt-4 text-lg font-medium text-white">
        {message}
        {'.'.repeat(dots)}
      </p>
    </div>,
    document.body,
  );
}
