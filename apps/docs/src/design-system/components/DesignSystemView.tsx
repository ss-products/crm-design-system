'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Badge } from '@ss-products/crm-design-system/components/Badge';
import {
  DESIGN_SYSTEM_VERSION,
  DOC_GROUPS,
  DOC_SCOPE_LABEL,
  type DocGroup,
  type DocScope,
} from '../constants/doc-nav';

/** 새 화면을 만들 때 가장 먼저 확인할 규칙 — 자세한 내용은 "화면 구성 규칙" 문서 */
const KEY_RULES = [
  '같은 상황에는 같은 공용 컴포넌트를 씁니다. 없으면 이 저장소(packages/ui)에 만들고 이 문서에 등록합니다.',
  '메인 색은 blue-500(#3b82f6)입니다. 성공도 메인 블루, 빨강은 주의·위험에만 씁니다.',
  '강조는 font-semibold 로 합니다. bold 는 쓰지 않습니다.',
  '색만으로 뜻을 전하지 않습니다. 배지·배너에는 글자를 함께 둡니다.',
  '작업 결과는 오른쪽 위 토스트로 알립니다. 화면에 토스트가 없으면 showGlobalToast 를 씁니다.',
  '모달이 떠 있는 동안 뒤 배경은 스크롤되지 않습니다.',
  '되돌리기 어려운 작업은 ConfirmModal 로 한 번 더 묻습니다.',
  '입력칸·검색창·선택 상자의 모서리는 rounded-lg(8px)로 맞춥니다.',
  'AI 기능에는 AiIcon, 가이드·팁 말풍선에는 전구(Lightbulb) 아이콘을 씁니다.',
  '화면 문구는 "태그" 대신 "체크"라고 씁니다.',
];

const SCOPES: DocScope[] = ['common'];

const NEW_COUNT = DOC_GROUPS.flatMap((group) => group.items).filter(
  (item) => item.isNew,
).length;

/**
 * 디자인 시스템 첫 화면 — 핵심 규칙 요약 + 묶음별 문서 목록(한 줄 설명).
 * 새 화면은 여기 있는 컴포넌트를 그대로 쓰고, 없으면 shared 로 만든 뒤 등록합니다.
 */
export function DesignSystemView() {
  return (
    <>
      <div className="px-8 pt-8 min-[1600px]:px-12">
        <div className="flex items-center gap-2">
          <h1 className="text-ink-950 text-[22px] leading-[1.4] font-semibold">
            디자인 시스템
          </h1>
          <Badge tone="neutral">{DESIGN_SYSTEM_VERSION}</Badge>
          {NEW_COUNT > 0 ? (
            <Badge tone="brand">새 문서 {NEW_COUNT}개</Badge>
          ) : null}
        </div>
        <p className="text-ink-700 mt-1 text-[14px] leading-[1.6]">
          운영 화면에서 쓰는 공통 기준입니다. 만들기 전에 여기서 먼저 찾아
          보세요.
        </p>

        <section className="mt-8 rounded-xl bg-[#F7F8FA] px-6 py-5">
          <div className="flex items-center justify-between">
            <h2 className="text-ink-950 text-[15px] font-semibold">
              꼭 지킬 규칙
            </h2>
            <Link
              href="/design-system/rules"
              className="text-ink-700 hover:text-ink-950 flex items-center gap-0.5 text-[13px] font-medium"
            >
              전체 규칙 보기
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <ol className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 max-[1100px]:grid-cols-1">
            {KEY_RULES.map((rule, index) => (
              <li
                key={rule}
                className="text-ink-900 flex gap-2.5 text-[13.5px] leading-[1.6]"
              >
                <span className="mt-px w-4 shrink-0 text-right text-[12px] font-semibold text-blue-500 tabular-nums">
                  {index + 1}
                </span>
                <span className="min-w-0">{rule}</span>
              </li>
            ))}
          </ol>
        </section>

        {SCOPES.map((scope) => (
          <ScopeSection
            key={scope}
            scope={scope}
            groups={DOC_GROUPS.filter((group) => group.scope === scope)}
          />
        ))}
      </div>
    </>
  );
}

/** 공용 / CRM 전용 큰 묶음 — 제목·설명 아래 묶음별 문서 목록 */
function ScopeSection({
  scope,
  groups,
}: {
  scope: DocScope;
  groups: DocGroup[];
}) {
  const label = DOC_SCOPE_LABEL[scope];
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);
  return (
    <section className="border-ink-300 mt-12 border-t pt-8 pb-4">
      <div className="flex items-center gap-2">
        <h2 className="text-ink-950 text-[18px] font-semibold">
          {label.title}
        </h2>
        <Badge tone={scope === 'common' ? 'brand' : 'neutral'}>
          문서 {count}개
        </Badge>
      </div>
      <p className="text-ink-700 mt-1 max-w-[760px] text-[13.5px] leading-[1.6]">
        {label.description}
      </p>

      <div className="mt-6 flex flex-col gap-9">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="text-ink-700 mb-2 text-[13px] font-semibold">
              {group.title}
            </h3>
            <ul className="border-ink-100 grid grid-cols-2 gap-x-6 border-t max-[1100px]:grid-cols-1">
              {group.items.map((item) => (
                <li key={item.slug} className="border-ink-100 border-b">
                  <Link
                    href={`/design-system/${item.slug}`}
                    className="group flex items-center gap-3 rounded-md px-2 py-2.5 transition-colors hover:bg-[#F7F8FA]"
                  >
                    <span className="text-ink-950 w-[210px] shrink-0 truncate text-[14px] font-semibold">
                      {item.label}
                    </span>
                    <span className="text-ink-700 min-w-0 flex-1 truncate text-[13px]">
                      {item.summary}
                    </span>
                    {item.isNew ? (
                      <Badge tone="brand" size="sm">
                        NEW
                      </Badge>
                    ) : null}
                    <ChevronRight className="text-ink-400 group-hover:text-ink-800 h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
