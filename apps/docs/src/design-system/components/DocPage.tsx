'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Check, ChevronDown, Copy } from 'lucide-react';
import { DESIGN_SYSTEM_MAIN_ID } from './DesignSystemShell';

/** 묶음 제목을 탭 이름으로 씁니다. */
const SECTION_ATTR = 'data-doc-section';

/**
 * 문서 머리 — 목록 화면과 같은 페이지 타이틀(20px semibold) + 설명,
 * 그 아래 문서 안 묶음(DocSection)으로 바로 가는 탭(목록 화면 탭과 같은 모양)입니다.
 * 스크롤해도 위에 붙어 있습니다.
 */
function DocHeader({
  title,
  description,
}: {
  title: string;
  description: ReactNode;
}) {
  const [sections, setSections] = useState<string[]>([]);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  /* 그려진 묶음 제목을 모아 탭으로 만들고, 스크롤 위치에 맞춰 선택 탭을 바꿉니다. */
  useEffect(() => {
    const main = document.getElementById(DESIGN_SYSTEM_MAIN_ID);
    if (!main) return;
    const readSections = () =>
      Array.from(main.querySelectorAll<HTMLElement>(`[${SECTION_ATTR}]`));
    const onScroll = () => {
      const headerBottom = main.getBoundingClientRect().top + 140;
      let current: string | null = null;
      for (const el of readSections()) {
        if (el.getBoundingClientRect().top <= headerBottom)
          current = el.getAttribute(SECTION_ATTR);
      }
      setActiveSection(
        current ?? readSections()[0]?.getAttribute(SECTION_ATTR) ?? null,
      );
    };
    /* 문서가 다 그려진 다음 프레임에 묶음을 읽습니다. */
    const raf = requestAnimationFrame(() => {
      setSections(
        readSections().map((el) => el.getAttribute(SECTION_ATTR) ?? ''),
      );
      onScroll();
    });
    main.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      main.removeEventListener('scroll', onScroll);
    };
  }, [title]);

  const moveTo = (name: string) => {
    const main = document.getElementById(DESIGN_SYSTEM_MAIN_ID);
    const target = main?.querySelector<HTMLElement>(
      `[${SECTION_ATTR}="${CSS.escape(name)}"]`,
    );
    if (!main || !target) return;
    /* scrollIntoView 는 바깥 틀·사이드바까지 함께 밀어 올리므로 본문 영역만 직접 스크롤합니다. */
    const top =
      target.getBoundingClientRect().top -
      main.getBoundingClientRect().top +
      main.scrollTop -
      140;
    main.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-30 mb-8 bg-white/95 backdrop-blur">
      <div className="px-8 pt-6 pb-2 min-[1600px]:px-12">
        <h1 className="text-ink-950 text-[20px] leading-[1.4] font-semibold">
          {title}
        </h1>
        <p className="text-ink-700 mt-1 max-w-[760px] text-[13.5px] leading-[1.6]">
          {description}
        </p>
      </div>
      {sections.length > 1 ? (
        <nav
          aria-label="문서 안 묶음"
          className="scrollbar-hidden relative isolate flex items-center overflow-x-auto px-8 after:absolute after:right-0 after:bottom-0 after:left-0 after:z-0 after:border-b after:border-[#f0f1f3] min-[1600px]:px-12"
        >
          {sections.map((name) => {
            const isActive = activeSection === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={isActive}
                onClick={() => moveTo(name)}
                className={`inline-flex h-9 shrink-0 items-center border-b-2 px-3 text-[15px] whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-ink-950 text-ink-950 relative z-20 font-semibold'
                    : 'text-ink-900 hover:text-ink-950 border-transparent font-medium'
                }`}
              >
                {name}
              </button>
            );
          })}
        </nav>
      ) : (
        <div className="border-b border-[#f0f1f3]" />
      )}
    </header>
  );
}

/** 문서 안의 한 묶음(variant·상태 등) — 제목이 위 탭 이름이 됩니다. */
function DocSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      {...{ [SECTION_ATTR]: title }}
      className="mb-12 scroll-mt-[140px] px-8 min-[1600px]:px-12"
    >
      <h2 className="text-ink-950 text-[16px] leading-[1.4] font-semibold">
        {title}
      </h2>
      {description ? (
        <p className="text-ink-700 mt-1 text-[13.5px] leading-[1.6]">
          {description}
        </p>
      ) : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** 미리보기 상자 + (선택) JSX 코드와 복사 버튼 */
function Preview({
  children,
  code,
  className = '',
}: {
  children: ReactNode;
  code?: string;
  className?: string;
}) {
  const [isCopied, setIsCopied] = useState(false);
  const [isCodeOpen, setIsCodeOpen] = useState(false);

  const copy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1500);
    } catch {
      /* 클립보드를 막아 둔 브라우저에서는 조용히 넘어갑니다. */
    }
  };

  return (
    <div className="rounded-xl border border-[#EEF0F3] bg-white">
      <div
        className={`flex flex-wrap items-center gap-3 p-5 ${code ? 'rounded-t-xl' : 'rounded-xl'} ${className}`}
      >
        {children}
      </div>

      {code ? (
        <>
          <div className="flex items-center justify-between border-t border-[#EEF0F3] px-5 py-2">
            <button
              type="button"
              aria-expanded={isCodeOpen}
              onClick={() => setIsCodeOpen((open) => !open)}
              className="text-ink-700 hover:text-ink-950 inline-flex items-center gap-1 text-[13px] font-medium transition"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform ${isCodeOpen ? 'rotate-180' : ''}`}
              />
              {isCodeOpen ? '코드 접기' : '코드 보기'}
            </button>
            <button
              type="button"
              onClick={() => void copy()}
              className="text-ink-700 hover:text-ink-950 inline-flex items-center gap-1.5 text-[13px] font-medium transition"
            >
              {isCopied ? (
                <Check className="h-4 w-4 text-blue-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {isCopied ? '복사됨' : '복사'}
            </button>
          </div>
          {isCodeOpen ? (
            <pre className="scrollbar-hidden text-ink-900 overflow-x-auto rounded-b-xl bg-[#F9F9FB] px-5 py-4 text-[13px] leading-[1.7]">
              <code>{code}</code>
            </pre>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

/** 규칙·주의 사항을 번호 없이 나열합니다. */
function RuleList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item, index) => (
        <li
          key={index}
          className="text-ink-900 flex gap-2.5 text-[14px] leading-[1.7]"
        >
          <span
            aria-hidden="true"
            className="bg-ink-500 mt-2.5 h-1 w-1 shrink-0 rounded-full"
          />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** 속성(props) 표 — 이름 · 값 · 설명 */
function PropTable({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#EEF0F3]">
      <table className="w-full text-left text-[13px]">
        <thead className="text-ink-700 bg-[#F9F9FB]">
          <tr>
            <th className="px-4 py-2 font-medium">속성</th>
            <th className="px-4 py-2 font-medium">값</th>
            <th className="px-4 py-2 font-medium">설명</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, value, note]) => (
            <tr key={name} className="border-t border-[#EEF0F3] align-top">
              <td className="text-ink-950 px-4 py-2 font-mono text-[12.5px]">
                {name}
              </td>
              <td className="px-4 py-2 font-mono text-[12.5px] text-blue-600">
                {value}
              </td>
              <td className="text-ink-800 px-4 py-2">{note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { DocHeader, DocSection, PropTable, Preview, RuleList };
