import { FileInput, type LucideProps } from 'lucide-react';

/**
 * "불러오기" 공용 아이콘 — 모든 메뉴의 불러오기 버튼은 이 아이콘만 씁니다.
 * (다른 교육과정·후기·배너 등에서 내용을 가져오는 동작)
 */
function LoadIcon({ className = 'h-4 w-4', ...props }: LucideProps) {
  return (
    <FileInput
      className={className}
      strokeWidth={1.75}
      aria-hidden
      {...props}
    />
  );
}

export { LoadIcon };
