'use client';

import { useState } from 'react';
import { useObjectUrl } from '../hooks/useObjectUrl';
import { Field } from './FormField';
import { LoadingSpinner } from './LoadingSpinner';
import { useUpload } from './UploadProvider';

type ImageUploaderProps = {
  label: string;
  bucket: string;
  value: string;
  onChangeValue: (value: string) => void;
  required?: boolean;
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

export function ImageUploader({
  label,
  bucket,
  value,
  onChangeValue,
  required,
  error,
}: ImageUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const preview = useObjectUrl(file);
  const upload = useUpload();
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setUploaded(false);
    setUploadError('');

    const filePath = getSafeFileName(file);
    try {
      const { publicUrl } = await upload(bucket, filePath, file);
      onChangeValue(publicUrl);
    } catch (uploadError) {
      setUploadError('업로드에 실패했습니다. 다시 시도해주세요.');
      console.error('Image upload error:', uploadError);
      setUploading(false);
      return;
    }
    setUploaded(true);
    setUploading(false);
  };

  return (
    <Field label={label}>
      <div
        className={`space-y-3 rounded-lg border p-3 transition ${
          file ? 'border-ink-950 bg-ink-50' : 'border-ink-300'
        }`}
      >
        <input
          type="text"
          placeholder="https://..."
          value={value}
          onChange={(event) => onChangeValue(event.target.value)}
          aria-invalid={error ? true : undefined}
          className="h-11 w-full rounded-lg border border-ink-400 px-3 text-sm text-ink-900 shadow-sm focus:border-ink-500 focus:outline-none"
          required={required}
        />
        {error ? <p className="text-xs text-rose-500">{error}</p> : null}

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="file"
            accept="image/*"
            onChange={(event) => {
              const nextFile = event.target.files?.[0] ?? null;
              setFile(nextFile);
              setUploaded(false);
              setUploadError('');
            }}
            className="w-full max-w-xs text-sm text-ink-700 file:mr-3 file:rounded-md file:border-0 file:bg-ink-950 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
          />
          <button
            type="button"
            onClick={handleUpload}
            disabled={!file || uploading}
            className={`rounded-md border px-4 py-2 text-xs font-semibold shadow-sm transition disabled:cursor-not-allowed disabled:opacity-50 ${
              file && !uploading
                ? 'border-ink-950 bg-ink-950 text-white hover:bg-ink-900'
                : 'border-ink-300 text-ink-900 hover:border-ink-400'
            }`}
          >
            {uploading ? (
              <span className="inline-flex items-center gap-2">
                <LoadingSpinner size="xs" />
                업로드 중...
              </span>
            ) : uploadError ? (
              '재시도'
            ) : (
              '업로드'
            )}
          </button>
          {uploaded ? (
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-700">
              업로드 완료
            </span>
          ) : null}
        </div>

        {uploadError ? (
          <p className="text-xs text-rose-500">{uploadError}</p>
        ) : null}

        {preview ? (
          <img
            src={preview}
            alt="업로드 미리보기"
            className="h-28 rounded-lg border border-ink-300 object-cover"
          />
        ) : null}
      </div>
    </Field>
  );
}
