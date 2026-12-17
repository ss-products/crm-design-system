import type { ReactNode } from 'react';

/**
 * 등록·편집 화면으로 넘어올 때 화면이 끊기지 않고 부드럽게 나타나게 합니다.
 * 각 등록·편집 경로의 template.tsx 에서 감쌉니다. (template 은 이동할 때마다 새로 그려져 매번 재생됩니다)
 * 움직임 정의는 globals.css 의 .page-enter 에 있습니다.
 */
function PageEnterTransition({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}

export { PageEnterTransition };
