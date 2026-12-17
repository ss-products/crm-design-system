'use client';

import Link from 'next/link';
import { DOC_COMPONENTS } from './docs/registry';

/** slug 에 해당하는 문서를 공통 틀 안에서 보여 줍니다. */
export function DesignSystemDoc({ slug }: { slug: string }) {
  const Doc = DOC_COMPONENTS[slug];

  return (
    <>
      {Doc ? (
        <Doc />
      ) : (
        <div className="px-8 py-20 text-center">
          <p className="text-ink-950 text-lg font-semibold">
            문서를 찾을 수 없습니다.
          </p>
          <Link
            href="/design-system"
            className="mt-3 inline-block text-sm font-medium text-blue-600 hover:underline"
          >
            처음으로 돌아가기
          </Link>
        </div>
      )}
    </>
  );
}
