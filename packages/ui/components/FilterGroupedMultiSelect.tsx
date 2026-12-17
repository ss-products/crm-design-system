'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { Checkbox } from './Checkbox';
import { useKeepInView } from '../hooks/useKeepInView';
import { SelectChevron } from './SelectChevron';

export type GroupedOption = {
  value: string;
  label: string;
  /** 옵션 오른쪽에 보여 줄 건수 */
  count: number;
};

export type OptionGroup = {
  key: string;
  label: string;
  options: GroupedOption[];
};

/**
 * 목록 툴바용 "묶음 복수 선택" 필터입니다.
 * 왼쪽에서 묶음(예: 교육과정 유형)을 고르면, 오른쪽에 그 묶음 전체 선택 + 항목 목록이 나옵니다.
 * 아무것도 고르지 않으면 "전체"로 봅니다. 버튼 모양은 FilterSelect 와 같습니다.
 */
export function FilterGroupedMultiSelect({
  label,
  values,
  groups,
  onChange,
  defaultGroupKey,
  searchPlaceholder = '검색',
  emptyText = '항목이 없습니다.',
}: {
  label: string;
  values: string[];
  groups: OptionGroup[];
  onChange: (values: string[]) => void;
  /** 메뉴를 열 때 먼저 보여 줄 묶음 */
  defaultGroupKey?: string;
  searchPlaceholder?: string;
  emptyText?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  // 화면 모서리·스크롤 영역 끝에 가려지지 않게 펼치는 방향을 고칩니다.
  const popupRef = useRef<HTMLDivElement>(null);
  useKeepInView(popupRef, isOpen);
  const [keyword, setKeyword] = useState('');
  const [pickedGroup, setPickedGroup] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node))
        setIsOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  /* 고른 묶음 → 기본 묶음 → 첫 묶음 순으로 왼쪽 선택을 정합니다. */
  const activeGroup =
    groups.find((group) => group.key === pickedGroup) ??
    groups.find((group) => group.key === defaultGroupKey) ??
    groups[0];

  const normalized = keyword.trim().toLowerCase();
  /* 검색 중에는 모든 묶음에서 찾은 항목을 오른쪽에 모아 보여 줍니다. */
  const searchResults = useMemo(
    () =>
      normalized
        ? groups.flatMap((group) =>
            group.options
              .filter((option) =>
                option.label.toLowerCase().includes(normalized),
              )
              .map((option) => ({ ...option, groupLabel: group.label })),
          )
        : [],
    [groups, normalized],
  );

  const selected = new Set(values);
  const toggle = (value: string) =>
    onChange(
      selected.has(value)
        ? values.filter((item) => item !== value)
        : [...values, value],
    );

  /** 묶음 전체를 한 번에 켜고 끕니다. */
  const toggleGroup = (group: OptionGroup, checked: boolean) => {
    const groupValues = group.options.map((option) => option.value);
    onChange(
      checked
        ? [...new Set([...values, ...groupValues])]
        : values.filter((value) => !groupValues.includes(value)),
    );
  };

  const sumOf = (group: OptionGroup) =>
    group.options.reduce((sum, option) => sum + option.count, 0);
  const pickedInGroup = (group: OptionGroup) =>
    group.options.filter((option) => selected.has(option.value)).length;

  const allLabels = groups.flatMap((group) => group.options);
  const firstLabel =
    allLabels.find((option) => option.value === values[0])?.label ?? values[0];
  const summary = !values.length
    ? '전체'
    : values.length === 1
      ? firstLabel
      : `${firstLabel} 외 ${values.length - 1}`;

  const optionRow = (option: GroupedOption & { groupLabel?: string }) => (
    /* Checkbox 가 label 을 그리므로 줄 전체를 Checkbox 로 감쌉니다(label 중첩 방지). */
    <Checkbox
      key={`${option.groupLabel ?? ''}-${option.value}`}
      checked={selected.has(option.value)}
      onChange={() => toggle(option.value)}
      className="!flex !w-full items-start rounded-lg px-2.5 py-2 hover:bg-ink-50"
    >
      <span className="min-w-0 flex-1">
        {option.groupLabel ? (
          <span className="block text-[11px] text-ink-700">
            {option.groupLabel}
          </span>
        ) : null}
        <span className="block text-[13px] leading-[1.45] text-ink-900">
          {option.label}
        </span>
      </span>
      <span
        className={`shrink-0 text-[12px] tabular-nums ${
          option.count ? 'font-medium text-ink-900' : 'text-ink-500'
        }`}
      >
        {option.count}
      </span>
    </Checkbox>
  );

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`text-b4-m flex h-9 max-w-[280px] items-center gap-1.5 rounded-lg border bg-white pr-3.5 pl-3 transition ${
          isOpen
            ? 'border-blue-500 ring-2 ring-blue-500/15'
            : 'border-ink-300 hover:border-ink-400'
        }`}
      >
        <span className="shrink-0 text-ink-800">{label}</span>
        <span
          className={`min-w-0 truncate font-medium ${
            values.length ? 'text-blue-600' : 'text-ink-950'
          }`}
        >
          {summary}
        </span>
        <SelectChevron isOpen={isOpen} />
      </button>

      {isOpen ? (
        <div
          ref={popupRef}
          role="listbox"
          aria-multiselectable="true"
          className="absolute top-[calc(100%+4px)] left-0 z-[var(--z-floating)] w-[600px] max-w-[calc(100vw-32px)] overflow-hidden rounded-xl border border-ink-300 bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12)]"
        >
          <div className="border-b border-ink-100 p-2">
            <div className="flex h-8 items-center gap-1.5 rounded-lg bg-ink-50 px-2.5">
              <Search className="h-3.5 w-3.5 shrink-0 text-ink-800" />
              <input
                autoFocus
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder={searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-[13px] text-ink-950 placeholder:font-normal placeholder:text-ink-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex h-[340px]">
            {/* 왼쪽: 묶음(유형) */}
            <div className="scrollbar-hidden w-[200px] shrink-0 overflow-y-auto border-r border-ink-100 p-1.5">
              {groups.map((group) => {
                const isActive = !normalized && group.key === activeGroup?.key;
                const picked = pickedInGroup(group);
                return (
                  <button
                    key={group.key}
                    type="button"
                    onClick={() => {
                      setPickedGroup(group.key);
                      setKeyword('');
                    }}
                    className={`flex w-full items-center gap-1.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition ${
                      isActive
                        ? 'bg-blue-50 font-semibold text-blue-700'
                        : 'text-ink-950 hover:bg-ink-50'
                    }`}
                  >
                    <span className="min-w-0 flex-1 truncate">
                      {group.label}
                    </span>
                    {picked ? (
                      <span className="shrink-0 rounded-full bg-blue-500 px-1.5 text-[10px] leading-4 font-semibold text-white">
                        {picked}
                      </span>
                    ) : null}
                    <span className="shrink-0 text-[12px] text-ink-700 tabular-nums">
                      {sumOf(group)}
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink-800" />
                  </button>
                );
              })}
            </div>

            {/* 오른쪽: 유형 전체 + 교육과정 목록 */}
            <div className="scrollbar-hidden min-w-0 flex-1 overflow-y-auto p-1.5">
              {normalized ? (
                searchResults.length ? (
                  searchResults.map(optionRow)
                ) : (
                  <p className="px-3 py-10 text-center text-[12px] text-ink-500">
                    검색 결과가 없습니다.
                  </p>
                )
              ) : activeGroup && activeGroup.options.length ? (
                <>
                  <Checkbox
                    checked={
                      pickedInGroup(activeGroup) === activeGroup.options.length
                    }
                    indeterminate={
                      pickedInGroup(activeGroup) > 0 &&
                      pickedInGroup(activeGroup) < activeGroup.options.length
                    }
                    onChange={(checked) =>
                      toggleGroup(
                        activeGroup,
                        pickedInGroup(activeGroup) ===
                          activeGroup.options.length
                          ? false
                          : checked,
                      )
                    }
                    className="!flex !w-full items-center rounded-lg px-2.5 py-2 hover:bg-ink-50"
                  >
                    <span className="min-w-0 flex-1 text-[13px] font-semibold text-ink-950">
                      {activeGroup.label} 전체
                    </span>
                    <span className="shrink-0 text-[12px] font-semibold text-ink-900 tabular-nums">
                      {sumOf(activeGroup)}
                    </span>
                  </Checkbox>
                  <div className="mx-2.5 my-1 border-t border-ink-100" />
                  {activeGroup.options.map((option) => optionRow(option))}
                </>
              ) : (
                <p className="px-3 py-10 text-center text-[12px] text-ink-500">
                  {emptyText}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-ink-100 px-3 py-2">
            <span className="text-[12px] text-ink-700">
              {values.length ? `${values.length}개 선택` : '전체'}
            </span>
            <button
              type="button"
              disabled={!values.length}
              onClick={() => onChange([])}
              className="text-[12px] font-medium text-ink-800 hover:text-ink-950 disabled:text-ink-400"
            >
              초기화
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
