'use client';

import { useState } from 'react';
import { Field } from './FormField';
import { useUpload } from './UploadProvider';

type UploadedFile = {
  name: string;
  url: string;
};

type FileUploaderProps = {
  label: string;
  bucket: string;
  value: UploadedFile[];
  onChangeValue: (value: UploadedFile[]) => void;
  accept?: string;
  error?: string;
};

const getSafeFileName = (file: File) => {
  const extension = file.name.includes('.')
    ? file.name.split('.').pop()
    : 'bin';
  const uniqueId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${uniqueId}.${extension}`;
};

export function FileUploader({
  label,
  bucket,
  value,
  onChangeValue,
  accept,
  error,
}: FileUploaderProps) {
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const upload = useUpload();
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleUpload = async () => {
    if (!pendingFiles.length) return;
    setUploading(true);
    setUploadError('');

    const nextUploads: UploadedFile[] = [];
    for (const file of pendingFiles) {
      const filePath = getSafeFileName(file);
      try {
        const { publicUrl } = await upload(bucket, filePath, file);
        nextUploads.push({ name: file.name, url: publicUrl });
      } catch {
        setUploadError('업로드에 실패했습니다. 다시 시도해주세요.');
        setUploading(false);
        return;
      }
    }

    onChangeValue([...value, ...nextUploads]);
    setPendingFiles([]);
    setUploading(false);
  };

  const handleRemove = (index: number) => {
    const next = value.filter((_, idx) => idx !== index);
    onChangeValue(next);
  };

  return (
    <Field label={label}>
      <div
        aria-invalid={error ? true : undefined}
        className="space-y-3 rounded-lg border border-ink-300 p-3"
      >
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="file"
            multiple
            accept={accept}
            onChange={(event) => {
              const files = Array.from(event.target.files ?? []);
              setPendingFiles(files);
              setUploadError('');
            }}
            className="w-full max-w-xs text-sm text-ink-700 file:mr-3 file:rounded-md file:border-0 file:bg-ink-950 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
          />
          <button
            type="button"
            onClick={handleUpload}
            disabled={!pendingFiles.length || uploading}
            className={`rounded-md border px-4 py-2 text-xs font-semibold shadow-sm transition disabled:cursor-not-allowed disabled:opacity-50 ${
              pendingFiles.length && !uploading
                ? 'border-ink-950 bg-ink-950 text-white hover:bg-ink-900'
                : 'border-ink-300 text-ink-900 hover:border-ink-400'
            }`}
          >
            {uploading ? '업로드 중...' : '업로드'}
          </button>
        </div>

        {uploadError ? (
          <p className="text-xs text-rose-500">{uploadError}</p>
        ) : null}
        {error ? <p className="text-xs text-rose-500">{error}</p> : null}

        {value.length ? (
          <div className="space-y-2">
            {value.map((file, index) => (
              <div
                key={`${file.url}-${index}`}
                className="flex items-center justify-between rounded-md border border-ink-300 px-3 py-2 text-xs text-ink-800"
              >
                <span className="truncate">{file.name}</span>
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="text-ink-500 transition hover:text-ink-800"
                >
                  제거
                </button>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </Field>
  );
}
