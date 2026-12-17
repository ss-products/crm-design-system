'use client';

import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';

/**
 * 오버레이를 body 최상위로 옮겨 쌓임 맥락(position:fixed / transform 등)을 탈출합니다.
 * 페이지 루트가 fixed인 화면에서는 이걸 거치지 않으면 오버레이가
 * 좌측 사이드바(z-20)·탭바(z-60) 뒤에 깔립니다.
 *
 * 공용 Modal/ConfirmModal은 자체적으로 포털하므로 이 컴포넌트가 필요 없습니다.
 * 직접 만든 `fixed inset-0` 오버레이에만 사용하세요.
 */
export function ModalPortal({ children }: { children: ReactNode }) {
  if (typeof document === 'undefined') return null;
  return createPortal(children, document.body);
}
