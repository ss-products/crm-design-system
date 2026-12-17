import type { ReactNode } from 'react';
import { DesignSystemShell } from '@/design-system/components/DesignSystemShell';

/** 문서를 옮겨 다녀도 왼쪽 메뉴가 다시 그려지지 않게 레이아웃에 둡니다. */
export default function DesignSystemLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <DesignSystemShell>{children}</DesignSystemShell>;
}
