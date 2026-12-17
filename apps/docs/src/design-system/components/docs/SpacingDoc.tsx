'use client';

import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

const RADIUS = [
  ['rounded (4px)', 'rounded', '체크박스'],
  ['rounded-md (6px)', 'rounded-md', '배지 · 높이 32~36px 버튼 · 아이콘 버튼'],
  [
    'rounded-lg (8px)',
    'rounded-lg',
    '모든 입력 필드(입력·검색·선택·날짜/시간·글 상자) · 필터 · 높이 40px 이상 버튼 · 스위치',
  ],
  ['rounded-xl (12px)', 'rounded-xl', '카드 · 드롭다운 메뉴 상자'],
  ['rounded-2xl (16px)', 'rounded-2xl', '모달 · 큰 카드'],
] as const;

const SPACING = [
  ['32px', '화면 좌우 여백 · 타이틀/탭/내용 기준선'],
  ['24px', '묶음 사이'],
  ['12px', '버튼 사이 · 폼 라벨과 입력 사이'],
  ['8px', '배지·아이콘 사이'],
] as const;

export function SpacingDoc() {
  return (
    <>
      <DocHeader
        title="간격 · 라운드 · 그림자"
        description="같은 역할에는 같은 간격과 모서리를 씁니다. 그림자는 떠 있는 요소에만 씁니다."
      />

      <DocSection title="간격">
        <Preview className="!flex-col !items-start !gap-4">
          {SPACING.map(([size, usage]) => (
            <div key={size} className="flex w-full items-center gap-4">
              <span className="text-ink-950 w-16 text-sm font-semibold">
                {size}
              </span>
              <span
                style={{ width: size }}
                className="h-3 rounded bg-blue-100"
              />
              <span className="text-ink-700 text-sm">{usage}</span>
            </div>
          ))}
        </Preview>
      </DocSection>

      <DocSection title="라운드">
        <Preview>
          {RADIUS.map(([name, className, usage]) => (
            <div key={name} className="w-[168px]">
              <div
                className={`border-ink-300 bg-ink-50 h-16 border ${className}`}
              />
              <p className="text-ink-950 mt-2 text-sm font-semibold">{name}</p>
              <p className="text-ink-700 text-xs">{usage}</p>
            </div>
          ))}
        </Preview>
      </DocSection>

      <DocSection title="그림자">
        <Preview>
          <div className="border-ink-300 text-ink-900 w-[200px] rounded-xl border bg-white p-4 text-sm">
            테두리만 — 카드 · 표
          </div>
          <div className="text-ink-900 w-[200px] rounded-2xl bg-white p-4 text-sm shadow-xl">
            shadow-xl — 모달 · 드롭다운
          </div>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '입력 필드 라운드 = 필터와 동일 rounded-lg(8px). 입력칸·검색창·선택 상자·날짜/시간 칸·글 상자는 높이와 상관없이 rounded-lg 를 씁니다(회원·기업 필터와 같은 값). rounded-md·rounded-xl·알약(rounded-full)은 입력 필드에 쓰지 않습니다.',
            '버튼은 높이로 라운드를 정합니다. 32~36px 은 6px(rounded-md), 40px 이상은 8px(rounded-lg)입니다.',
            '토글은 알약 모양(rounded-full)을 유지합니다. 라운드 규칙의 예외입니다.',
            '화면 안의 카드·표는 그림자 없이 테두리(ink-300)로 구분합니다.',
            '모달·드롭다운처럼 떠 있는 요소에만 그림자를 씁니다.',
            '표의 머리글 아래 선은 #F0F1F3, 행 사이 구분선은 더 연한 #F5F6F8 을 씁니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
