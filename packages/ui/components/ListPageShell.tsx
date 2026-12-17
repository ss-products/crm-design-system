'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { Header } from './Header';

/**
 * 목록 화면의 고정 틀입니다.
 *
 * 타이틀 · 탭 · 내용이 같은 좌우 여백(32px, 1600px 이상 48px)을 쓰도록 한 곳에서 잡아 주고,
 * 화면 전체는 뷰포트에 고정해 문서가 스크롤되지 않게 합니다(내용 영역만 스크롤).
 *
 * 쓰는 순서: 타이틀(Header) → 탭(ListTabsPanel) → 컨트롤(ListToolbar) → 표(ListTable)
 */
function ListPageShell({
  title,
  description,
  titleIcon,
  titleRight,
  right,
  tabs,
  aboveTabs,
  toolbar,
  stickyTabs = false,
  children,
  titleClassName = 'text-[20px] leading-[1.4] !font-semibold',
}: {
  title: string;
  description?: string;
  titleIcon?: ReactNode;
  titleRight?: ReactNode;
  /** 타이틀 우측 버튼들 (등록 · 설정 등) */
  right?: ReactNode;
  /** ListTabsPanel */
  tabs?: ReactNode;
  /** 타이틀과 탭 사이에 둘 영역 (AI 추천 등) */
  aboveTabs?: ReactNode;
  /** ListToolbar — 총 건수·필터 / 검색·페이지 */
  toolbar?: ReactNode;
  /** 표 영역 — 기본은 이 부분만 스크롤합니다. */
  children: ReactNode;
  /**
   * 화면 전체를 스크롤하고 탭을 위에 고정합니다(회원 관리와 같은 방식).
   * 타이틀 아래 영역(AI 추천 등)이 커서 표 자리가 좁아지는 화면에서 씁니다.
   * 표는 ListTable scroll="page" 로 함께 씁니다.
   */
  stickyTabs?: boolean;
  /** 목록 타이틀은 20px semibold 로 통일합니다. 바꿀 일이 있을 때만 넘깁니다. */
  titleClassName?: string;
}) {
  /* 고정된 탭의 높이 — 표 머리글이 탭 바로 아래에 붙도록 CSS 변수로 알려 줍니다. */
  const mainRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!stickyTabs) return;
    const tabsEl = tabsRef.current;
    const mainEl = mainRef.current;
    if (!tabsEl || !mainEl) return;
    const update = () =>
      mainEl.style.setProperty('--sticky-tabs-h', `${tabsEl.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(tabsEl);
    return () => observer.disconnect();
  }, [stickyTabs]);

  if (stickyTabs)
    return (
      <main
        ref={mainRef}
        className="scrollbar-hidden fixed inset-x-0 top-[var(--app-top)] bottom-0 overflow-y-auto overscroll-contain bg-white text-ink-950 md:left-60"
      >
        <Header
          title={title}
          description={description}
          titleIcon={titleIcon}
          titleRight={titleRight}
          right={right}
          titleClassName={titleClassName}
          className="!px-8 !pt-6 !pb-2.5 min-[1600px]:!px-12"
        />
        {aboveTabs}
        <div
          ref={tabsRef}
          data-sticky-tabs
          className="sticky top-0 z-30 bg-white"
        >
          {tabs}
        </div>
        <div className="flex flex-col px-4 pt-1 pb-10 min-[1600px]:px-8">
          {toolbar}
          {children}
        </div>
      </main>
    );

  return (
    <main className="fixed inset-x-0 top-[var(--app-top)] bottom-0 flex flex-col overflow-hidden bg-white text-ink-950 md:left-60">
      <Header
        title={title}
        description={description}
        titleIcon={titleIcon}
        titleRight={titleRight}
        right={right}
        titleClassName={titleClassName}
        className="!px-8 !pt-6 !pb-2.5 min-[1600px]:!px-12"
      />

      {aboveTabs}
      {tabs}

      {/* 표의 셀 좌우 패딩(px-4)까지 더해 타이틀·탭과 같은 선에 맞춥니다. */}
      <div className="flex min-h-0 flex-1 flex-col px-4 pt-1 pb-2.5 min-[1600px]:px-8">
        {toolbar}
        {children}
      </div>
    </main>
  );
}

export { ListPageShell };
