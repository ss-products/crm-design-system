'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search } from 'lucide-react';
import { DOC_GROUPS } from '../constants/doc-nav';

/** 본문 스크롤 영역 id — 문서 안의 묶음 탭이 이 영역을 기준으로 스크롤합니다. */
const DESIGN_SYSTEM_MAIN_ID = 'design-system-main';

/**
 * 디자인 시스템 문서의 공통 틀 — 운영 화면과 같은 모양입니다.
 * 왼쪽: 앱 사이드바(Navigator)와 같은 240px 회색 메뉴(문서 검색 + 묶음 제목 + 메뉴)
 * 오른쪽: 목록 화면과 같은 여백(32px, 1600px 이상 48px)의 본문
 */
export function DesignSystemShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [query, setQuery] = useState('');

  const groups = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return DOC_GROUPS;
    return DOC_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        `${item.label} ${item.slug} ${item.keywords ?? ''}`
          .toLowerCase()
          .includes(keyword),
      ),
    })).filter((group) => group.items.length > 0);
  }, [query]);

  const navRef = useRef<HTMLElement>(null);

  /* 문서를 옮기면 본문은 맨 위로, 왼쪽 메뉴는 스크롤을 그대로 두고 선택한 항목만 보이게 합니다. */
  useEffect(() => {
    document.getElementById(DESIGN_SYSTEM_MAIN_ID)?.scrollTo({ top: 0 });
    /* scrollIntoView 는 바깥 틀까지 밀어 올리므로 메뉴 안에서만 직접 움직입니다. */
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !active) return;
    const navRect = nav.getBoundingClientRect();
    const itemRect = active.getBoundingClientRect();
    if (itemRect.top < navRect.top)
      nav.scrollTop -= navRect.top - itemRect.top + 8;
    else if (itemRect.bottom > navRect.bottom)
      nav.scrollTop += itemRect.bottom - navRect.bottom + 8;
  }, [pathname]);

  return (
    <div className="text-ink-950 fixed inset-x-0 top-[var(--app-top)] bottom-0 flex overflow-clip bg-white">
      {/* 왼쪽 메뉴 — 앱 사이드바와 같은 바탕 · 크기 · 활성 표시 */}
      <aside className="border-ink-100 flex w-60 shrink-0 flex-col border-r bg-[#F1F3F6]">
        <div className="flex shrink-0 flex-col gap-3 px-3 pt-5 pb-3">
          <div className="flex h-9 items-center gap-2 rounded-lg bg-white px-3 ring-1 ring-[#E4E7EB] transition focus-within:ring-2 focus-within:ring-blue-500/30">
            <Search className="text-ink-700 h-4 w-4 shrink-0" strokeWidth={2} />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="문서 검색"
              aria-label="문서 검색"
              className="placeholder:text-ink-700 min-w-0 flex-1 bg-transparent text-[13px] outline-none"
            />
          </div>
        </div>

        <nav
          ref={navRef}
          aria-label="디자인 시스템 문서"
          className="scrollbar-hidden min-h-0 flex-1 overflow-y-auto px-3 pb-6"
        >
          {groups.length === 0 ? (
            <p className="text-ink-700 px-3 py-2 text-sm">
              검색 결과가 없습니다.
            </p>
          ) : null}
          {groups.map((group, index) => (
            <div
              key={group.title ?? `group-${index}`}
              className="mt-4 first:mt-1"
            >
              {group.scope !== groups[index - 1]?.scope ? (
                <p
                  className={`mb-2 px-3 text-[11px] font-semibold tracking-wide ${
                    index === 0 ? '' : 'border-ink-300 mt-6 border-t pt-4'
                  } ${group.scope === 'crm' ? 'text-ink-700' : 'text-blue-600'}`}
                >
                  {group.scope === 'crm' ? 'CRM 전용' : '공용 디자인 시스템'}
                </p>
              ) : null}
              <p className="text-ink-700 mb-1 px-3 text-[12px] font-semibold">
                {group.title ?? '기본'}
              </p>
              <ul className="flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const href = `/design-system/${item.slug}`;
                  const isActive = pathname === href;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={href}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'text-ink-950 bg-white'
                            : 'text-ink-900 hover:bg-white/60'
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        {item.isNew ? (
                          <span
                            aria-label="새 문서"
                            className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* 본문 — 목록 화면과 같은 좌우 여백 */}
      <main
        id={DESIGN_SYSTEM_MAIN_ID}
        className="scrollbar-hidden min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain"
      >
        <div className="mx-auto w-full max-w-[1120px] pb-24">{children}</div>
      </main>
    </div>
  );
}

export { DESIGN_SYSTEM_MAIN_ID };
