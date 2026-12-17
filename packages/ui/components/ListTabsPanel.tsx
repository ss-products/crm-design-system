'use client';

import { Fragment, type ReactNode } from 'react';
import { useTabIndicator } from '../hooks/useTabIndicator';
import { TrashTabButton, TrashViewNotice } from './TrashView';

type ListTab = {
  key: string;
  /** 문자열 외에 구분선 등 요소를 섞은 라벨도 받습니다. */
  label: ReactNode;
  /** 탭 라벨 우측에 옅게 붙는 건수입니다. */
  count?: number;
  /** 라벨 앞 아이콘(h-4 w-4) */
  icon?: ReactNode;
  /** true 면 앞에 세로 구분선을 둡니다(관리 성격의 탭을 나눌 때). */
  separated?: boolean;
};

type ArchiveToggle = {
  isArchivedView: boolean;
  count?: number;
  onToggle: () => void;
};

/**
 * 헤더 아래에 놓이는 밑줄 탭 패널입니다.
 * 배너·팝업 목록의 유형 탭과 같은 높이·간격·밑줄을 쓰고,
 * 가장 우측에서 휴지통 보기로 전환합니다.
 */
function ListTabsPanel({
  tabs,
  activeKey,
  onChange,
  ariaLabel,
  archive,
  right,
}: {
  tabs: ListTab[];
  activeKey: string;
  onChange: (key: string) => void;
  ariaLabel: string;
  archive?: ArchiveToggle;
  /** 휴지통 버튼 좌측에 더 둘 요소가 있을 때 씁니다. */
  right?: ReactNode;
}) {
  const isArchivedView = archive?.isArchivedView ?? false;
  /*
   * activeKey 가 탭 목록에 없을 때도(초기값·탭이 하나뿐인 화면 등)
   * 첫 탭을 선택 상태로 보여 줘, 기준선 위 밑줄이 비어 보이지 않게 합니다.
   */
  const resolvedKey = tabs.some((tab) => tab.key === activeKey)
    ? activeKey
    : (tabs[0]?.key ?? activeKey);
  /* 밑줄은 버튼마다 그리지 않고 하나를 선택한 탭 아래로 미끄러지게 옮깁니다(디자인시스템 탭 인터랙션). */
  const { setContainer, setItemRef, indicatorStyle, isAnimated } =
    useTabIndicator(isArchivedView ? null : resolvedKey);
  const itemClass = (isActive: boolean) =>
    `inline-flex h-9 shrink-0 items-center gap-1.5 border-b-2 border-transparent px-3 text-[15px] font-medium transition-colors duration-200 ${
      isActive
        ? 'relative z-20 -mb-0.5 font-semibold text-ink-950'
        : 'text-ink-900 hover:text-ink-950'
    }`;

  return (
    <>
      <div className="relative isolate flex shrink-0 items-center gap-3 px-8 pt-1 pb-0 after:absolute after:right-0 after:bottom-0 after:left-0 after:z-0 after:border-b after:border-[#f0f1f3] min-[1600px]:px-12">
        <nav
          aria-label={ariaLabel}
          ref={setContainer}
          className="scrollbar-hidden relative -ml-3 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto"
        >
          <span
            aria-hidden="true"
            style={indicatorStyle}
            className={`pointer-events-none absolute left-0 z-30 h-0.5 bg-ink-950 motion-reduce:transition-none ${
              isAnimated
                ? 'transition-[transform,width,opacity] duration-300 ease-out'
                : ''
            }`}
          />
          {tabs.map((tab) => {
            const isActive = !isArchivedView && resolvedKey === tab.key;
            return (
              <Fragment key={tab.key}>
                {tab.separated ? (
                  <span
                    aria-hidden="true"
                    className="mx-1 h-4 w-px shrink-0 bg-ink-300"
                  />
                ) : null}
                <button
                  ref={setItemRef(tab.key)}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onChange(tab.key)}
                  className={itemClass(isActive)}
                >
                  {tab.icon}
                  <span className="whitespace-nowrap">{tab.label}</span>
                  {tab.count !== undefined ? (
                    <span className="text-b4-m font-medium text-ink-500">
                      {tab.count.toLocaleString()}
                    </span>
                  ) : null}
                </button>
              </Fragment>
            );
          })}
        </nav>

        {right}

        {archive ? (
          <TrashTabButton
            isArchivedView={isArchivedView}
            count={archive.count}
            onToggle={archive.onToggle}
          />
        ) : null}
      </div>
      {/* 휴지통 보기 — 탭 아래 빨간 안내 띠(맨 오른쪽 '목록으로 이동') */}
      {archive && isArchivedView ? (
        <TrashViewNotice onBack={archive.onToggle} />
      ) : null}
    </>
  );
}

export { ListTabsPanel };
export type { ListTab };
