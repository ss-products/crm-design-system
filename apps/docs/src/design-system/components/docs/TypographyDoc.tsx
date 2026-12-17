'use client';

import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

const SCALE = [
  [
    '페이지 제목',
    'text-[20px] leading-[1.4] font-semibold',
    '목록 화면 타이틀',
  ],
  [
    '상단바 제목',
    'text-[16px] leading-[140%] font-semibold',
    '등록·수정·상세 상단바',
  ],
  ['문단 제목', 'text-[15px] font-semibold', '폼 라벨 · 묶음 제목'],
  ['본문', 'text-sm text-ink-900', '설명 · 표 내용'],
  ['보조', 'text-xs text-ink-700', '작성자 · 날짜 · 도움말'],
  ['아주 작게', 'text-[11px] font-semibold', '배지'],
] as const;

export function TypographyDoc() {
  return (
    <>
      <DocHeader
        title="타이포그래피"
        description="강조는 semibold 로만 합니다. bold 는 쓰지 않습니다."
      />

      <DocSection title="크기">
        <Preview className="!flex-col !items-start !gap-5">
          {SCALE.map(([label, className, usage]) => (
            <div key={label} className="w-full">
              <p className={className}>{label}</p>
              <p className="text-ink-500 mt-1 text-xs">
                {className} · {usage}
              </p>
            </div>
          ))}
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '강조는 font-semibold 로 합니다. font-bold 는 쓰지 않습니다.',
            '제목은 ink-950, 본문은 ink-900, 보조 설명은 ink-700 입니다. ink-500 보다 옅은 글자는 쓰지 않습니다.',
            '숫자가 바뀌는 칸(조회수·건수)은 tabular-nums 를 함께 둡니다.',
            '긴 제목은 truncate 또는 line-clamp-2 로 줄이고, 말줄임 전에 폭을 먼저 넓힙니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
