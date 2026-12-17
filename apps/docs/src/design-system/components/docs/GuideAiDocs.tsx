'use client';

import { Lightbulb, Send } from 'lucide-react';
import { AiIcon } from '@ss-products/crm-design-system/components/AiIcon';
import {
  DocHeader,
  DocSection,
  Preview,
  PropTable,
  RuleList,
} from '../DocPage';

/** SpotlightBubble 과 같은 모양을 그린 정적 미리보기(실제 컴포넌트는 대상 위치를 따라 뜹니다) */
function BubbleSample({ tone }: { tone: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className={`absolute top-[22px] -left-[7px] border-y-[4px] border-r-[7px] border-y-transparent ${
          dark ? 'border-r-ink-950' : 'border-r-white'
        }`}
      />
      <div
        className={`w-[260px] rounded-xl px-4 py-3 ${
          dark
            ? 'bg-ink-950 text-white shadow-[0_12px_32px_rgba(15,23,42,0.35)]'
            : 'bg-white shadow-[0_12px_32px_rgba(15,23,42,0.18)]'
        }`}
      >
        <p className="flex items-center gap-1.5 text-[13px] font-semibold">
          <Lightbulb
            className={`h-4 w-4 ${dark ? 'text-amber-300' : 'text-amber-500'}`}
          />
          {dark ? 'AI로 한번에 등록하세요!' : '교육과정 등록이 쉬워졌어요'}
        </p>
        <p
          className={`mt-1 text-[12.5px] leading-[1.6] ${dark ? 'text-ink-400' : 'text-ink-800'}`}
        >
          {dark
            ? '파일을 올리면 내용을 채워 드려요.'
            : '말로 알려 주면 AI가 입력칸을 채워 줘요.'}
        </p>
      </div>
    </div>
  );
}

/** 가이드 말풍선 — 새 기능 안내 · 단계 가이드 */
export function GuideBubbleDoc() {
  return (
    <>
      <DocHeader
        title="가이드 말풍선"
        description="업데이트 뒤 새 기능을 짚어 주거나, 단계별 가이드를 보여 줄 때 씁니다. crm-design-system/components/whats-new 에 있습니다."
      />

      <DocSection
        title="tone"
        description="바탕이 밝은 곳은 dark, 어두운 딤 위에서는 light 를 씁니다."
      >
        <Preview
          className="gap-12 bg-[#F7F8FA] !py-10 pl-10"
          code={`<SpotlightBubble rect={rect} tone="dark" placement="right">
  ...
</SpotlightBubble>`}
        >
          <BubbleSample tone="light" />
          <BubbleSample tone="dark" />
        </Preview>
      </DocSection>

      <DocSection title="구성 요소">
        <PropTable
          rows={[
            [
              'SpotlightBubble',
              'tone · placement · align',
              "꼬리 달린 말풍선. placement 'right' | 'left' | 'top', align 'start' | 'center'",
            ],
            [
              'SpotlightMask',
              'useSpotlightRect',
              '대상만 뚫린 딤. 클릭은 아래로 통과합니다',
            ],
            [
              'WhatsNewSpotlight',
              'data-guide="…"',
              '업데이트 뒤 사이드바 버튼을 한 번 짚어 줌',
            ],
            [
              'WhatsNewTip',
              'tip key',
              '한 번만 보이는 짧은 툴팁 — 본 뒤에는 다시 안 뜸',
            ],
            [
              'whats-new-guide',
              'localStorage',
              '가이드 단계(등록 · AI 사용법)를 기억',
            ],
          ]}
        />
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '가이드·팁 말풍선 제목 앞 아이콘은 전구(Lightbulb)로 통일합니다. 반짝임 아이콘은 AI 전용입니다.',
            '말풍선은 --z-overlay-top(4300), 딤은 모달(--z-dialog) 위·말풍선 아래에 둡니다.',
            '사용자가 직접 눌러 봐야 하는 단계는 딤을 뚫고 실제 버튼을 누르게 합니다.',
            '가이드가 끝나면 가이드 중 채운 입력값을 원래대로 되돌립니다.',
            '같은 안내는 한 번만 띄우고, 본 기록은 localStorage 에 남깁니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

/** 로딩 화면 — 앱 첫 로딩 · 목록 이동 중 · 등록 화면 진입 */
export function LoadingScreenDoc() {
  return (
    <>
      <DocHeader
        title="로딩 화면"
        description="화면 전체가 기다리는 순간의 모양입니다. 부분 로딩은 Skeleton · Spinner 문서를 보세요."
      />

      <DocSection
        title="AppLoadingScreen"
        description="앱을 처음 열어 로그인을 확인하는 동안 솔루션 로고 심볼 위로 반사광이 지나갑니다. 로딩 바·문구는 쓰지 않습니다."
      >
        <Preview
          className="bg-ink-50 justify-center !py-12"
          code={`<AppLoadingScreen />`}
        >
          <div aria-hidden="true" className="relative h-16 w-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logo-symbol.png"
              alt=""
              className="h-full w-full object-contain"
            />
            <div className="logo-shine-mask absolute inset-0 overflow-hidden">
              <span className="logo-shine absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
            </div>
          </div>
        </Preview>
      </DocSection>

      <DocSection title="그 밖의 로딩">
        <PropTable
          rows={[
            [
              'ListPageSkeleton',
              'rows',
              '메뉴를 누른 뒤 목록이 뜨기 전까지 목록 모양 스켈레톤(z-[60])',
            ],
            ['ListSkeletonRows', 'rows', '표 안에서 행만 스켈레톤으로'],
            [
              'PageEnterTransition',
              '—',
              '등록·수정 화면이 열릴 때 .page-enter 효과',
            ],
            [
              'BulkLoadingOverlay',
              'message',
              '일괄 작업이 끝날 때까지 화면을 덮는 안내',
            ],
            [
              'AppUpdateBand',
              '?update-demo=1',
              '새 버전이 배포되면 상단바 위 "업데이트 하기" 띠(반사광)',
            ],
          ]}
        />
      </DocSection>
    </>
  );
}

/** AI 표시 모음 — AI 상태 버튼 · AI 입력 테두리 · 말풍선 · 추천 칩 */
export function AiExtrasDoc() {
  return (
    <>
      <DocHeader
        title="AI 표시 모음"
        description="AI 가 들어간 곳은 파랑→보라 그라데이션과 AiIcon 으로 알아볼 수 있게 합니다. 클래스는 globals.css 에 있습니다."
      />

      <DocSection title="AI 입력 · 말풍선 · 추천 칩">
        <Preview
          className="items-start gap-6"
          code={`<div className="ai-gradient-border rounded-xl">
  <div className="rounded-[11px] bg-white">…</div>
</div>
<div className="ai-bubble rounded-2xl">…</div>
<button className="ai-suggest-chip rounded-full">…</button>`}
        >
          <div className="ai-gradient-border w-[280px] rounded-xl">
            <div className="flex items-center gap-2 rounded-[11px] bg-white px-3 py-2.5">
              <span className="text-ink-700 flex-1 text-[13px]">
                AI에게 말로 알려 주세요
              </span>
              <Send className="h-4 w-4 text-blue-500" />
            </div>
          </div>
          <div className="ai-bubble text-ink-900 max-w-[240px] rounded-2xl px-3.5 py-2.5 text-[13px]">
            과정명과 일정을 채웠어요. 확인해 주세요.
          </div>
          <button
            type="button"
            className="ai-suggest-chip text-ink-900 rounded-full px-3 py-1.5 text-[13px]"
          >
            무료 직무 교육
          </button>
        </Preview>
      </DocSection>

      <DocSection
        title="AiStatusButton"
        description="상단바 AI 아이콘입니다. 연결된 AI · 남은 사용량을 보여 주기만 하고 설정은 바꾸지 않습니다."
      >
        <Preview code={`<AiStatusButton />`}>
          <span className="hover:bg-ink-100 flex h-9 w-9 items-center justify-center rounded-lg">
            <AiIcon className="h-5 w-5" />
          </span>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            'AI 아이콘은 AiIcon 하나만 씁니다(그라데이션 기본, 색 띠 위에서는 tone="current").',
            'AI 결과는 바로 반영하지 말고 추천(AiSuggestCard · 추천 칩 · 표의 추천 행)으로 보여 준 뒤 사용자가 골라 넣게 합니다.',
            'AI 는 무료 등급만 씁니다. 사용량이 다 떨어지면 안내 문구를 보여 줍니다.',
            'AI 에 개인정보(이름·연락처·이메일)를 보내지 않습니다. 보내기 전에 가립니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
