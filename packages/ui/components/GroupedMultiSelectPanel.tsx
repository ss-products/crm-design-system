'use client';

import { Search, X } from 'lucide-react';
import { Checkbox } from './Checkbox';

type Group = {
  id: string;
  label: string;
  /** 이 묶음에서 고를 수 있는 값 */
  items: string[];
};

/**
 * 묶음이 있는 여러 개 선택 패널 — 디자인시스템 공용 컴포넌트입니다.
 * (예: 관심분야, 지원·수강 교육과정, 신청 분야)
 *
 * 위: 검색 / 가운데 2열: 1열 큰 카테고리 · 2열 세부 값 / 아래: 선택 수 · 초기화 · 적용
 * 2열 맨 위에는 언제나 "○○ 전체" 줄이 있어 그 카테고리를 한 번에 고르거나 풉니다.
 * 이 파일만 고치면 이 패널을 쓰는 모든 필터가 함께 바뀝니다.
 */
function GroupedMultiSelectPanel({
  label,
  groups,
  selected,
  searchQuery,
  activeGroupId,
  onSearchQueryChange,
  onActiveGroupChange,
  onChange,
  onApply,
  emptyLabel = '고를 수 있는 값이 없어요.',
}: {
  /** 화면 읽기용 이름 — "관심분야", "지원 교육과정" */
  label: string;
  groups: Group[];
  selected: string[];
  searchQuery: string;
  activeGroupId: string | null;
  onSearchQueryChange: (next: string) => void;
  onActiveGroupChange: (groupId: string) => void;
  /** 고른 값 전체를 새로 넘깁니다(하나씩 · 카테고리 전체 · 초기화 모두). */
  onChange: (next: string[]) => void;
  onApply: () => void;
  emptyLabel?: string;
}) {
  const keyword = searchQuery.trim().toLowerCase();
  const matches = (item: string) =>
    !keyword || item.toLowerCase().includes(keyword);

  // 검색 중에는 맞는 값이 있는 카테고리만 1열에 남깁니다.
  const visibleGroups = keyword
    ? groups.filter(
        (group) =>
          group.label.toLowerCase().includes(keyword) ||
          group.items.some(matches),
      )
    : groups;
  const activeGroup =
    visibleGroups.find((group) => group.id === activeGroupId) ??
    visibleGroups[0] ??
    null;
  const groupItems = activeGroup?.items ?? [];
  const shownItems =
    activeGroup && activeGroup.label.toLowerCase().includes(keyword)
      ? groupItems
      : groupItems.filter(matches);

  const countIn = (group: Group) =>
    group.items.filter((item) => selected.includes(item)).length;
  const activeCount = activeGroup ? countIn(activeGroup) : 0;
  const isAllSelected =
    groupItems.length > 0 && activeCount === groupItems.length;

  const toggle = (item: string) =>
    onChange(
      selected.includes(item)
        ? selected.filter((value) => value !== item)
        : [...selected, item],
    );
  /** 카테고리 전체 — 다 골라져 있으면 모두 풀고, 아니면 모두 고릅니다. */
  const toggleAll = () => {
    if (!activeGroup) return;
    const inGroup = new Set(activeGroup.items);
    onChange(
      isAllSelected
        ? selected.filter((value) => !inGroup.has(value))
        : [...new Set([...selected, ...activeGroup.items])],
    );
  };

  // 교육과정명처럼 긴 값도 자르지 않고 전부 보여 줍니다(여러 줄 허용).
  const rowClass =
    '!flex min-h-9 !w-full !items-start rounded-md px-2 py-[9px] text-[13px] leading-[18px] text-ink-900 hover:bg-ink-50';

  return (
    <div className="flex w-full flex-col">
      {/* 검색 */}
      <div className="p-3">
        <label className="flex h-9 items-center gap-2 rounded-lg border border-ink-400 bg-white px-3 transition focus-within:border-blue-400 hover:border-ink-500">
          <Search className="h-4 w-4 shrink-0 text-ink-800" />
          <input
            value={searchQuery}
            onChange={(event) => onSearchQueryChange(event.target.value)}
            placeholder={`${label} 검색`}
            aria-label={`${label} 검색`}
            className="min-w-0 flex-1 bg-transparent text-[13px] text-ink-950 outline-none placeholder:font-normal placeholder:text-ink-700"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchQueryChange('')}
              aria-label="검색어 지우기"
              className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-ink-800 hover:bg-ink-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </label>
      </div>

      {/* 2열 — 큰 카테고리 · 세부 값 */}
      <div className="grid h-[280px] grid-cols-[minmax(140px,0.8fr)_minmax(0,1.2fr)] border-t border-ink-100">
        <ul className="scrollbar-hidden overflow-y-auto border-r border-ink-100 bg-ink-50 p-1.5">
          {visibleGroups.length ? (
            visibleGroups.map((group) => {
              const isActive = group.id === activeGroup?.id;
              const count = countIn(group);
              return (
                <li key={group.id}>
                  <button
                    type="button"
                    onClick={() => onActiveGroupChange(group.id)}
                    className={`flex min-h-9 w-full items-start justify-between gap-2 rounded-md px-2.5 py-[9px] text-left text-[13px] leading-[18px] transition-colors ${
                      isActive
                        ? 'bg-white font-semibold text-ink-950 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                        : 'font-medium text-ink-950 hover:bg-white/70'
                    }`}
                  >
                    <span className="min-w-0 break-keep">{group.label}</span>
                    {count ? (
                      <span className="shrink-0 text-[12px] font-semibold text-blue-600">
                        {count}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })
          ) : (
            <li className="px-2 py-6 text-center text-[12px] text-ink-700">
              검색 결과가 없어요.
            </li>
          )}
        </ul>

        <ul className="scrollbar-hidden overflow-y-auto p-1.5">
          {activeGroup ? (
            <>
              {/* 카테고리 전체 — 언제나 맨 위에 둡니다. */}
              <li className="mb-1 border-b border-ink-100 pb-1">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={activeCount > 0 && !isAllSelected}
                  onChange={toggleAll}
                  className={rowClass}
                >
                  <span className="min-w-0 font-semibold break-keep">
                    {activeGroup.label} 전체
                  </span>
                </Checkbox>
              </li>
              {shownItems.length ? (
                shownItems.map((item) => (
                  <li key={item}>
                    <Checkbox
                      checked={selected.includes(item)}
                      onChange={() => toggle(item)}
                      className={rowClass}
                    >
                      <span className="min-w-0 break-keep">{item}</span>
                    </Checkbox>
                  </li>
                ))
              ) : (
                <li className="px-2 py-6 text-center text-[12px] text-ink-700">
                  {keyword ? '검색 결과가 없어요.' : emptyLabel}
                </li>
              )}
            </>
          ) : (
            <li className="px-2 py-6 text-center text-[12px] text-ink-700">
              {emptyLabel}
            </li>
          )}
        </ul>
      </div>

      {/* 선택 수 · 초기화 · 적용 */}
      <div className="flex items-center justify-between gap-2 border-t border-ink-100 px-3 py-2.5">
        <span className="text-[12px] text-ink-800">
          {selected.length ? (
            <>
              <strong className="font-semibold text-blue-600">
                {selected.length}
              </strong>
              개 선택
            </>
          ) : (
            '선택 안 함'
          )}
        </span>
        <span className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChange([])}
            disabled={!selected.length}
            className="h-8 rounded-md px-2.5 text-[13px] font-medium text-ink-900 transition hover:bg-ink-100 disabled:opacity-40"
          >
            초기화
          </button>
          <button
            type="button"
            onClick={onApply}
            className="h-8 rounded-md bg-blue-500 px-3 text-[13px] font-medium text-white transition hover:bg-blue-600"
          >
            적용
          </button>
        </span>
      </div>
    </div>
  );
}

export { GroupedMultiSelectPanel };
