'use client';

import type { ReactNode } from 'react';
import { ListSkeletonRows } from './ListPageSkeleton';
import {
  LIST_HEADER_CELL_CLASS,
  LIST_HEAD_BORDER_CLASS,
} from '../constants/list-table';

/**
 * 목록 표입니다. 남은 높이를 채우고 표 영역만 스크롤하며,
 * 스크롤해도 머리글은 위에 남습니다.
 *
 * 셀 스타일은 LIST_HEADER_CELL_CLASS · LIST_BODY_CELL_CLASS 를 씁니다.
 */
function ListTable({
  head,
  children,
  className = '',
  scroll = 'self',
}: {
  /** <tr> 한 줄 — <thead> 는 이 컴포넌트가 감쌉니다. */
  head: ReactNode;
  /** <tbody> */
  children: ReactNode;
  className?: string;
  /**
   * self: 표 영역만 스크롤(기본) · page: 화면 전체가 스크롤하고 머리글은 고정된 탭 바로 아래에 붙습니다
   * (ListPageShell stickyTabs 와 함께 씁니다).
   */
  scroll?: 'self' | 'page';
}) {
  if (scroll === 'page')
    return (
      <div className="min-w-0">
        <table className={`w-full table-fixed text-sm ${className}`.trim()}>
          <thead className="sticky top-[var(--sticky-tabs-h,0px)] z-20 bg-white">
            <tr className={`bg-white ${LIST_HEAD_BORDER_CLASS}`}>{head}</tr>
          </thead>
          {children}
        </table>
      </div>
    );
  return (
    /* 목록 표는 좌우로 스크롤하지 않습니다 — 넘치는 내용은 셀 안에서 줄이거나 줄바꿈합니다. */
    <div className="scrollbar-hidden min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
      <table className={`w-full table-fixed text-sm ${className}`.trim()}>
        <thead className="sticky top-0 z-10 bg-white">
          <tr className={`bg-white ${LIST_HEAD_BORDER_CLASS}`}>{head}</tr>
        </thead>
        {children}
      </table>
    </div>
  );
}

/** 불러오는 중 · 오류 · 결과 없음을 한 줄로 보여 줍니다. */
function ListTableEmptyRow({
  colSpan,
  children,
  tone = 'muted',
}: {
  colSpan: number;
  children: ReactNode;
  tone?: 'muted' | 'danger';
}) {
  return (
    <tr>
      <td
        colSpan={colSpan}
        className={`px-4 py-10 text-center ${
          tone === 'danger' ? 'text-rose-500' : 'text-ink-700'
        }`}
      >
        {children}
      </td>
    </tr>
  );
}

/** 불러오는 동안 표 본문 자리에 보여 주는 뼈대 줄 — "불러오는 중" 글자 대신 씁니다. */
function ListTableSkeletonRow({
  colSpan,
  rows = 6,
}: {
  colSpan: number;
  rows?: number;
}) {
  return (
    <tr aria-busy="true">
      <td colSpan={colSpan} className="px-4 py-0">
        <span className="sr-only">불러오는 중</span>
        <ListSkeletonRows rows={rows} />
      </td>
    </tr>
  );
}

export {
  ListTable,
  ListTableEmptyRow,
  ListTableSkeletonRow,
  LIST_HEADER_CELL_CLASS,
};
