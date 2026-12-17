'use client';

import type { ReactNode } from 'react';
import { useTabIndicator } from '../hooks/useTabIndicator';

type TabItem = {
  key: string;
  label: string;
  count?: number;
  tooltip?: string;
};

type TabsProps = {
  items: TabItem[];
  activeKey: string;
  onChange: (key: string) => void;
  right?: ReactNode;
};

export function Tabs({ items, activeKey, onChange, right }: TabsProps) {
  /* 밑줄 하나를 선택한 탭 아래로 미끄러지게 옮깁니다(디자인시스템 탭 인터랙션). */
  const { setContainer, setItemRef, indicatorStyle, isAnimated } =
    useTabIndicator(activeKey);
  return (
    <div className="px-10">
      <div ref={setContainer} className="relative flex items-center gap-6">
        <span
          aria-hidden="true"
          style={indicatorStyle}
          className={`pointer-events-none absolute left-0 z-10 h-0.5 bg-ink-950 motion-reduce:transition-none ${
            isAnimated
              ? 'transition-[transform,width,opacity] duration-300 ease-out'
              : ''
          }`}
        />
        {items.map((tab) => (
          <div
            key={tab.key}
            ref={setItemRef(tab.key)}
            className="group relative"
          >
            <button
              type="button"
              onClick={() => onChange(tab.key)}
              className={`text-b2-m h-10 border-b-2 border-transparent transition-colors duration-200 ${
                activeKey === tab.key
                  ? 'text-b2-sb text-ink-950'
                  : 'text-ink-900 hover:text-ink-950'
              }`}
            >
              {tab.label}
              {tab.count !== undefined ? (
                <span className="ml-1 text-blue-500">{tab.count}</span>
              ) : null}
            </button>
            {tab.tooltip ? (
              <div className="text-b2-m pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 rounded-lg bg-ink-950 px-3 py-1.5 whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                {tab.tooltip}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-ink-950" />
              </div>
            ) : null}
          </div>
        ))}
        {right ? (
          <div className="ml-auto flex items-center gap-3">{right}</div>
        ) : null}
      </div>
    </div>
  );
}
