'use client';

import { RequiredMark } from './RequiredMark';
import { useState, type ReactNode } from 'react';

type FieldProps = {
  label: string;
  helpText?: string;
  required?: boolean;
  children: ReactNode;
};

export function Field({ label, helpText, required, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-2.5">
      <span className="inline-flex items-center gap-0.5 text-[15px] font-semibold text-ink-950">
        {label}
        {required ? <RequiredMark /> : null}
      </span>
      {children}
      {helpText ? (
        <p className="-mt-1 text-xs font-normal text-ink-700">{helpText}</p>
      ) : null}
    </label>
  );
}

export function TextInput({
  placeholder,
  type = 'text',
  invalid = false,
}: {
  placeholder?: string;
  type?: string;
  invalid?: boolean;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      aria-invalid={invalid || undefined}
      className={`h-12 w-full rounded-lg border bg-white px-4 text-[15px] text-ink-950 transition outline-none placeholder:font-normal placeholder:text-ink-700 focus:ring-2 disabled:cursor-not-allowed disabled:bg-ink-50 disabled:text-ink-500 ${
        invalid
          ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-500/15'
          : 'border-ink-400 focus:border-blue-500 focus:ring-blue-500/15'
      }`}
    />
  );
}

export function FileInput() {
  const [fileName, setFileName] = useState('선택된 파일 없음');

  return (
    <label className="relative flex h-12 w-full cursor-pointer items-center gap-3 rounded-lg border border-dashed border-ink-400 bg-white px-4 text-[15px] text-ink-700 transition hover:border-ink-500">
      <input
        type="file"
        className="sr-only"
        onChange={(event) => {
          const selected = event.target.files?.[0];
          setFileName(selected ? selected.name : '선택된 파일 없음');
        }}
      />
      <span className="rounded-md bg-ink-950 px-3 py-1.5 text-xs font-semibold text-white">
        파일 선택
      </span>
      <span className="truncate">{fileName}</span>
    </label>
  );
}
