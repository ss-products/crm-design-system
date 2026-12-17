/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from 'react';

/**
 * File 객체로부터 Object URL을 생성하고,
 * 의존성이 변경되거나 언마운트 시 자동으로 revoke 합니다.

 *
 * @export
 * @param {(File | null)} file
 * @returns {(string | null)} objectURL
 */

export function useObjectUrl(file: File | null): string | null {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  return url;
}
