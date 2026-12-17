/**
 * 목록 화면 모양의 뼈대입니다(타이틀 · 탭 · 컨트롤 · 표).
 * 메뉴를 누른 뒤 새 화면이 뜨기 전까지 콘텐츠 자리를 덮어, 누른 순간 바로 반응하게 합니다.
 * 이전 화면의 고정 탭 막대(교육과정 상세 탭 z-50 등)가 비쳐 보이지 않도록 그보다 위(z-[60])에 둡니다.
 * (상단바 · 사이드바와는 겹치지 않는 자리라 가리지 않습니다.)
 */
const BLOCK = 'animate-pulse rounded-md bg-ink-100';

export function ListPageSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div
      role="status"
      aria-label="화면을 불러오는 중"
      className="fixed inset-x-0 top-[var(--app-top)] bottom-0 z-[60] flex flex-col overflow-hidden bg-white md:left-60"
    >
      <div className="flex items-center justify-between px-8 pt-6 pb-2.5 min-[1600px]:px-12">
        <div className={`${BLOCK} h-7 w-36`} />
        <div className="flex gap-2">
          <div className={`${BLOCK} h-8 w-24`} />
          <div className={`${BLOCK} h-8 w-28`} />
        </div>
      </div>

      <div className="flex gap-4 border-b border-[#f0f1f3] px-8 pt-2 pb-2.5 min-[1600px]:px-12">
        <div className={`${BLOCK} h-5 w-12`} />
        <div className={`${BLOCK} h-5 w-16`} />
        <div className={`${BLOCK} h-5 w-14`} />
      </div>

      <div className="flex min-h-0 flex-1 flex-col px-8 pt-4 min-[1600px]:px-12">
        <div className="flex items-center justify-between pb-4">
          <div className="flex gap-2">
            <div className={`${BLOCK} h-9 w-20`} />
            <div className={`${BLOCK} h-9 w-28`} />
          </div>
          <div className={`${BLOCK} h-9 w-64`} />
        </div>
        <ListSkeletonRows rows={rows} />
      </div>
    </div>
  );
}

/** 표 본문 자리의 뼈대 줄 — 표 안의 "불러오는 중" 대신에도 씁니다. */
export function ListSkeletonRows({ rows = 8 }: { rows?: number }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: rows }, (_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 border-b border-[#f5f6f8] py-5"
        >
          <div className={`${BLOCK} h-4 w-4`} />
          <div className={`${BLOCK} h-12 w-24`} />
          <div className="flex flex-1 flex-col gap-2">
            <div className={`${BLOCK} h-3 w-24`} />
            <div className={`${BLOCK} h-4 w-2/3`} />
          </div>
          <div className={`${BLOCK} h-6 w-16`} />
          <div className={`${BLOCK} h-6 w-20`} />
        </div>
      ))}
    </div>
  );
}
