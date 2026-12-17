'use client';

import type { ReactNode } from 'react';

/**
 * 표 바로 위의 컨트롤 한 줄입니다.
 *
 * 왼쪽에는 총 건수·정렬·필터를, 오른쪽에는 검색·페이지를 둡니다.
 * 행을 선택하면 왼쪽 자리에 일괄 작업 바(BulkSelectionBar)가 대신 들어옵니다.
 */
function ListToolbar({
  left,
  right,
  bulk,
}: {
  left: ReactNode;
  right?: ReactNode;
  /** 선택된 행이 있을 때 왼쪽 자리를 대신 차지할 일괄 작업 바 */
  bulk?: ReactNode;
}) {
  return (
    <div className="flex min-h-[48px] shrink-0 flex-wrap items-center gap-2.5 px-4 pt-4 pb-4">
      {bulk ?? left}
      {right ? (
        <div className="ml-auto flex shrink-0 items-center gap-2">{right}</div>
      ) : null}
    </div>
  );
}

export { ListToolbar };
