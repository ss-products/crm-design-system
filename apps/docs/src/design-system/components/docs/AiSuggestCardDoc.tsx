'use client';

import { PanelRightClose, PanelRightOpen, RotateCw } from 'lucide-react';
import { AiIcon } from '@ss-products/crm-design-system/components/AiIcon';
import { AiSuggestCard } from '@ss-products/crm-design-system/components/AiSuggestCard';
import {
  AI_PANEL_BG_CLASS,
  AiPanelCollapseButton,
  AiPanelHeader,
  AiPanelRail,
} from '@ss-products/crm-design-system/components/ai-panel/AiPanel';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

/** AI 아이콘 · AI 추천 카드 — AI 가 무언가를 제안하는 자리의 공용 규격입니다. */
export function AiSuggestCardDoc() {
  return (
    <>
      <DocHeader
        title="AI 추천 카드"
        description="AI 가 값을 추천하는 자리는 모두 AiSuggestCard 하나를 씁니다. 크기 변형이 없어 어느 화면(등록·상세)에서도 모양이 같습니다."
      />

      <DocSection
        title="누르면 적용 — 내용 전체가 버튼"
        description="추천이 하나일 때. 마우스를 올리면 바탕이 한 단계 진해지고 글자가 파랑이 됩니다."
      >
        <Preview
          code={`<AiSuggestCard title="AI 추천 제목" onClick={apply} hint="AI 추천 제목 적용">
  {suggestion}
</AiSuggestCard>`}
        >
          <div className="w-full max-w-[520px]">
            <AiSuggestCard title="AI 추천 제목" onClick={() => {}}>
              AI 콘텐츠마케팅 인턴형 프로그램 | AI, 콘텐츠, 마케팅
            </AiSuggestCard>
          </div>
        </Preview>
      </DocSection>

      <DocSection
        title="입력칸 아래 추천 — 누르면 그 칸에 적용"
        description="파일·자료에서 읽어 낸 값을 입력칸 바로 아래에 둡니다(결과물명 · 세부 내용 등). 지금 값과 같아지면 카드가 사라집니다. 긴 글은 4줄까지 보여 줍니다."
      >
        <Preview
          code={`<input value={title} ... />
{suggested && suggested !== title ? (
  <AiSuggestCard title="AI 추천 결과물명" onClick={apply} hint="AI 추천 결과물명 적용" className="mt-2">
    {suggested}
  </AiSuggestCard>
) : null}`}
        >
          <div className="flex w-full max-w-[520px] flex-col">
            <input
              readOnly
              value="팀 프로젝트 결과물"
              className="border-ink-400 text-ink-950 h-9 w-full rounded-lg border bg-white px-3 text-[13px]"
            />
            <AiSuggestCard
              title="AI 추천 결과물명"
              onClick={() => {}}
              className="mt-2"
            >
              AI 기반 맛집 추천 앱 — 위치·취향 분석 서비스
            </AiSuggestCard>
          </div>
        </Preview>
      </DocSection>

      <DocSection
        title="후보 여러 개 — 칩 + 액션"
        description="후보를 하나씩 고를 때. 액션 버튼(다른 추천 등)은 머리말 바로 옆에 둡니다."
      >
        <Preview
          code={`<AiSuggestCard title="AI 추천 슬러그" action={<RetryButton />}>
  <span className="flex flex-wrap gap-1.5">{chips}</span>
</AiSuggestCard>`}
        >
          <div className="w-full max-w-[520px]">
            <AiSuggestCard
              title="AI 추천 슬러그"
              action={
                <button
                  type="button"
                  className="text-ink-700 hover:bg-ink-100 hover:text-ink-900 inline-flex h-5 shrink-0 items-center gap-1 rounded-full px-1.5 text-[11px] font-medium transition"
                >
                  <RotateCw className="h-3 w-3" />
                  다른 추천
                </button>
              }
            >
              <span className="flex flex-wrap gap-1.5">
                {['intern-aicontents-8', 'intern-aimarketing-8'].map((slug) => (
                  <button
                    key={slug}
                    type="button"
                    className="ai-suggest-chip text-ink-900 h-7 rounded-full px-2.5 font-mono text-[12px] hover:text-violet-700"
                  >
                    {slug}
                  </button>
                ))}
              </span>
            </AiSuggestCard>
          </div>
        </Preview>
      </DocSection>

      <DocSection
        title="AI 아이콘"
        description="AI 가 들어간 버튼·패널·카드는 모두 AiIcon 을 씁니다."
      >
        <Preview
          code={`<AiIcon className="h-4 w-4" />  <AiIcon tone="current" />`}
        >
          <AiIcon className="h-4 w-4" />
          <AiIcon className="h-5 w-5" />
          <span className="bg-ink-950 inline-flex rounded-md p-1.5 text-white">
            <AiIcon tone="current" className="h-4 w-4" />
          </span>
        </Preview>
      </DocSection>

      <DocSection
        title="AI 패널"
        description="교육과정 AI · FAQ AI · 팝업 · 수강 후기 AI 등록 도우미는 모두 같은 배경 · 머리말 · 접힘 띠를 씁니다(crm-design-system/components/ai-panel/AiPanel)."
      >
        <Preview
          className="!items-stretch"
          code={`<aside className={\`flex flex-col \${AI_PANEL_BG_CLASS}\`}>
  <AiPanelHeader title="AI 등록 도우미" right={<AiPanelCollapseButton label="AI 등록 도우미" Icon={PanelRightClose} onClick={close} />} />
  …
</aside>
// 접혔을 때
<AiPanelRail label="AI 등록 도우미" ExpandIcon={PanelRightOpen} onExpand={open} />`}
        >
          <div className="ring-ink-300 flex h-[200px] w-full max-w-[460px] overflow-hidden rounded-xl ring-1">
            <div
              className={`flex min-w-0 flex-1 flex-col ${AI_PANEL_BG_CLASS}`}
            >
              <AiPanelHeader
                title="AI 등록 도우미"
                subtitle="설명이 필요할 때만 한 줄"
                right={
                  <AiPanelCollapseButton
                    label="AI 등록 도우미"
                    Icon={PanelRightClose}
                    onClick={() => {}}
                  />
                }
              />
            </div>
            <AiPanelRail
              label="AI 등록 도우미"
              ExpandIcon={PanelRightOpen}
              onExpand={() => {}}
            />
          </div>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '머리말: AI 아이콘 14px + 12px semibold 파랑→보라 그라데이션 글자. 이름은 "AI 추천 ○○"(AI 추천 제목, AI 추천 슬러그, AI 추천 결과물명).',
            '"PDF 추천" 같은 출처 이름 대신 항상 "AI 추천 ○○"으로 부르고, 파란 배경 + "적용" 버튼 같은 별도 모양을 만들지 않습니다.',
            '내용: 왼쪽 2px 파랑→보라 막대 + 아주 연한 파랑→보라 바탕, 13px 진한 회색 글자, 왼쪽 정렬.',
            '크기 변형을 만들지 않습니다. 좁은 자리에서도 같은 카드를 씁니다.',
            'AI 가 추천을 못 만들면 내용 자리에 이유와 "다시 시도"를 보여 줍니다.',
            'AI 패널 배경은 회색(ink-50 → ink-100) 바탕에 위쪽 220px 만 연한 블루 → 연한 퍼플 그라데이션(AI_PANEL_BG_CLASS) 하나로, 펼침 · 접힘 모두 같습니다. 다른 바탕색을 쓰지 않습니다.',
            'AI 패널 머리말: AI 아이콘 20px, 아이콘과 제목 사이 8px, 제목 15px semibold ink-950, 설명 12px ink-700. 접기 버튼은 32px 회색 아이콘입니다.',
            'AI 패널이 접히면 56px 세로 띠에 AI 아이콘과 펼침 아이콘만 둡니다(글자 없음).',
          ]}
        />
      </DocSection>
    </>
  );
}
