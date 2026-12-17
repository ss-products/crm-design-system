'use client';

import { useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { MoreVertical } from 'lucide-react';

export type RowMoreMenuItem = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  /** 비활성 사유 등 hover 안내 문구 */
  title?: string;
  tone?: 'default' | 'danger';
};

const MENU_WIDTH = 128;
const ITEM_HEIGHT = 34;
const MENU_PADDING = 8;
const VIEWPORT_GAP = 8;

/**
 * 목록 행의 "더보기(⋮)" 메뉴입니다.
 * 메뉴를 body로 포탈해 표/스크롤 컨테이너의 overflow에 잘리지 않게 하고,
 * 버튼 위치를 기준으로 위/아래를 뒤집고 좌우도 화면 안으로 clamp 합니다.
 */
export function RowMoreMenu({
  items,
  ariaLabel,
  buttonClassName = 'flex h-8 w-8 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100 hover:text-ink-800',
  trigger,
}: {
  items: RowMoreMenuItem[];
  ariaLabel: string;
  buttonClassName?: string;
  /** ⋮ 대신 보여 줄 버튼 내용(예: 썸네일 이미지) */
  trigger?: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const menuHeight = items.length * ITEM_HEIGHT + MENU_PADDING;

  const toggle = () => {
    if (isOpen) {
      setIsOpen(false);
      return;
    }
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const fitsBelow =
        rect.bottom + menuHeight + VIEWPORT_GAP <= window.innerHeight;
      const top = fitsBelow
        ? rect.bottom + 4
        : Math.max(VIEWPORT_GAP, rect.top - menuHeight - 4);
      const left = Math.min(
        Math.max(rect.right - MENU_WIDTH, VIEWPORT_GAP),
        Math.max(VIEWPORT_GAP, window.innerWidth - MENU_WIDTH - VIEWPORT_GAP),
      );
      setPosition({ top, left });
    }
    setIsOpen(true);
  };

  return (
    <div className="relative inline-block">
      <button
        ref={buttonRef}
        type="button"
        className={buttonClassName}
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={(event) => {
          event.stopPropagation();
          toggle();
        }}
      >
        {trigger ?? <MoreVertical className="h-4 w-4" />}
      </button>

      {isOpen && position && typeof document !== 'undefined'
        ? createPortal(
            <>
              {/* 바깥 클릭 시 닫기 위한 투명 오버레이 */}
              <div
                data-scroll-lock="off"
                className="fixed inset-0 z-[var(--z-dialog)]"
                onClick={() => setIsOpen(false)}
              />
              <div
                className="fixed z-[calc(var(--z-dialog)+10)] w-32 overflow-hidden rounded-xl border border-ink-300 bg-white py-1 shadow-lg"
                style={{ top: position.top, left: position.left }}
                role="menu"
                onClick={(event) => event.stopPropagation()}
              >
                {items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    role="menuitem"
                    disabled={item.disabled}
                    title={item.title}
                    className={`w-full px-3 py-2 text-left text-xs disabled:cursor-not-allowed disabled:text-ink-400 disabled:hover:bg-transparent ${
                      item.tone === 'danger'
                        ? 'text-rose-500 hover:bg-rose-50'
                        : 'text-ink-950 hover:bg-ink-50'
                    }`}
                    onClick={() => {
                      item.onClick();
                      setIsOpen(false);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </>,
            document.body,
          )
        : null}
    </div>
  );
}
