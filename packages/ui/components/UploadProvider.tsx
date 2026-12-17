'use client';

import { createContext, useContext, type ReactNode } from 'react';

/** 파일 하나를 올리고 공개 주소를 돌려주는 함수 — 저장소(Supabase 등)는 쓰는 서비스가 정합니다. */
type UploadFile = (
  bucket: string,
  path: string,
  file: File,
) => Promise<{ publicUrl: string }>;

const UploadContext = createContext<UploadFile | null>(null);

/**
 * 업로드 연결 — FileUploader · ImageUploader 가 실제로 파일을 올릴 때 이 함수를 씁니다.
 * 디자인 시스템은 저장소를 모르므로, 서비스 최상단에서 한 번 감싸 줍니다.
 */
function UploadProvider({
  upload,
  children,
}: {
  upload: UploadFile;
  children: ReactNode;
}) {
  return (
    <UploadContext.Provider value={upload}>{children}</UploadContext.Provider>
  );
}

function useUpload(): UploadFile {
  const upload = useContext(UploadContext);
  if (!upload)
    throw new Error(
      'UploadProvider 가 없습니다. 서비스 최상단을 UploadProvider 로 감싸 주세요.',
    );
  return upload;
}

export { UploadProvider, useUpload };
export type { UploadFile };
