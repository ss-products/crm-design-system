/** 새로고침 중 카드 내용 자리에 깔리는 회색 블록입니다. */
export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <span
      className={`block animate-pulse rounded-md bg-ink-100 ${className}`}
    />
  );
}

/** 목록형 카드에서 여러 줄을 한 번에 그릴 때 씁니다. */
export function SkeletonRows({
  rows = 3,
  className = '',
}: {
  rows?: number;
  className?: string;
}) {
  return (
    <span className={`flex flex-col gap-2 ${className}`}>
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} className="h-9 w-full" />
      ))}
    </span>
  );
}
