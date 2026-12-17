'use client';

import { create } from 'zustand';
import { Toast } from './Toast';

/**
 * 어느 화면에서나 띄우는 공용 토스트입니다.
 * 자체 토스트가 없는 화면(상세 패널 · 메모 영역 등)에서 showGlobalToast('…')로 부릅니다.
 * 화면 틀(AuthGate)에 GlobalToastHost 가 한 번 놓여 있습니다.
 */
type ToastOptions = {
  description?: string;
  /** 오른쪽 액션 버튼(예: 되돌리기) */
  actionLabel?: string;
  onAction?: () => void;
  duration?: number;
};

const useGlobalToastStore = create<{
  message: string | null;
  options: ToastOptions;
  key: number;
  show: (message: string, options?: ToastOptions) => void;
  clear: () => void;
}>((set) => ({
  message: null,
  options: {},
  key: 0,
  show: (message, options = {}) =>
    set((state) => ({ message, options, key: state.key + 1 })),
  clear: () => set({ message: null, options: {} }),
}));

export const showGlobalToast = (message: string, options?: ToastOptions) =>
  useGlobalToastStore.getState().show(message, options);

/**
 * 불러오기 공통 토스트 — "불러왔습니다." 와 되돌리기 버튼.
 * undo 에는 불러오기 전 상태로 되돌리는 함수를 넘깁니다(되돌리면 "되돌렸습니다." 를 띄웁니다).
 */
/**
 * 휴지통 공통 토스트 — 복원 · 완전 삭제 뒤에 모든 메뉴가 같은 문구로 띄웁니다(디자인 시스템 규칙).
 * 화면 이동(상세 → 목록) 뒤에도 보이도록 공용 토스트로 띄웁니다.
 */
export const showTrashResultToast = (
  action: 'restore' | 'delete',
  result: { ok: boolean; count?: number } = { ok: true },
) => {
  const count = result.count ?? 1;
  const target = count > 1 ? `${count}개 항목을 ` : '';
  if (action === 'restore')
    showGlobalToast(
      result.ok
        ? `${target}복원했어요. 목록에서 다시 볼 수 있어요.`
        : '복원하지 못했어요. 잠시 뒤 다시 시도해 주세요.',
    );
  else
    showGlobalToast(
      result.ok
        ? `${target}완전히 삭제했어요.`
        : '완전히 삭제하지 못했어요. 잠시 뒤 다시 시도해 주세요.',
    );
};

export const showLoadedToast = (undo: () => void, message = '불러왔습니다.') =>
  showGlobalToast(message, {
    actionLabel: '되돌리기',
    duration: 6000,
    onAction: () => {
      undo();
      showGlobalToast('불러오기 전으로 되돌렸습니다.');
    },
  });

export function GlobalToastHost() {
  const message = useGlobalToastStore((state) => state.message);
  const options = useGlobalToastStore((state) => state.options);
  const key = useGlobalToastStore((state) => state.key);
  const clear = useGlobalToastStore((state) => state.clear);
  if (!message) return null;
  return (
    <Toast
      key={key}
      message={message}
      description={options.description}
      actionLabel={options.actionLabel}
      onAction={options.onAction}
      duration={options.duration}
      onClose={clear}
    />
  );
}
