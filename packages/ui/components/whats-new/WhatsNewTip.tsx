'use client';

import { useSyncExternalStore } from 'react';
import { X } from 'lucide-react';
import { SpotlightBubble } from './SpotlightBubble';
import { useSpotlightRect } from './SpotlightMask';

/**
 * 업데이트 후 처음 들어간 화면에서 한 번만 띄우는 말풍선 툴팁.
 * [업데이트 하기]를 누르면 보여 줄 툴팁 목록을 남기고, 닫거나 버튼을 누르면 지웁니다.
 */
export type WhatsNewTipKey = 'student-work-ai';

/** 이번 업데이트에서 새로 알릴 툴팁들 */
const UPDATE_TIPS: WhatsNewTipKey[] = ['student-work-ai'];

const STORAGE_KEY = 'crm-whats-new-tips';
const CHANGE_EVENT = 'whats-new-tips:change';

function readTips(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function writeTips(keys: string[]) {
  try {
    if (keys.length) window.localStorage.setItem(STORAGE_KEY, keys.join(','));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 저장소를 쓸 수 없는 환경이면 툴팁 없이 넘어갑니다.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** 업데이트 직후 — 새로 알릴 툴팁을 모두 "보여 줄 차례"로 둡니다. */
export function markWhatsNewTipsPending() {
  writeTips(UPDATE_TIPS);
}

export function dismissWhatsNewTip(key: WhatsNewTipKey) {
  writeTips(
    readTips()
      .split(',')
      .filter((item) => item && item !== key),
  );
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function useWhatsNewTip(key: WhatsNewTipKey): boolean {
  const tips = useSyncExternalStore(subscribe, readTips, () => '');
  return tips.split(',').includes(key);
}

/**
 * 대상 요소(data-guide 표식) 위에 뜨는 툴팁 — 딤 없이 말풍선만 보여 줍니다.
 */
export function WhatsNewTip({
  tipKey,
  target,
  message,
}: {
  tipKey: WhatsNewTipKey;
  /** 말풍선을 붙일 요소 선택자 — 예: [data-guide="student-work-ai"] */
  target: string;
  message: string;
}) {
  const isPending = useWhatsNewTip(tipKey);
  const rect = useSpotlightRect(target, isPending);
  if (!isPending) return null;

  return (
    <SpotlightBubble
      rect={rect}
      placement="top"
      gap={12}
      width="w-max max-w-[260px]"
      label="새 기능 안내"
      tone="dark"
    >
      <div className="-my-1 flex items-center gap-2">
        <p className="text-[13px] font-semibold text-white">{message}</p>
        <button
          type="button"
          onClick={() => dismissWhatsNewTip(tipKey)}
          aria-label="안내 닫기"
          className="grid h-6 w-6 shrink-0 place-items-center rounded-lg text-ink-500 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      </div>
    </SpotlightBubble>
  );
}
