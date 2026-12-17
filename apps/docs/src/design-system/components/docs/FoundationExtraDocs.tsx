'use client';

import { MessageCircleQuestion, SearchX, Trash2 } from 'lucide-react';
import {
  DocHeader,
  DocSection,
  Preview,
  PropTable,
  RuleList,
} from '../DocPage';

const LAYERS: { name: string; value: string; use: string }[] = [
  {
    name: '--z-overlay-top',
    value: '4300',
    use: '가이드 말풍선(SpotlightBubble)',
  },
  { name: '--z-dialog', value: '4200', use: '모달 · 확인 창' },
  { name: '--z-tooltip', value: '4100', use: '툴팁' },
  { name: '--z-floating', value: '4000', use: '토스트 · 떠 있는 바' },
  {
    name: 'z-[60]',
    value: '60',
    use: '목록 이동 중 스켈레톤(ListPageSkeleton) · 탭 줄',
  },
  { name: 'z-20', value: '20', use: '사이드바' },
];

/** 레이어(z-index) · 모션 · 스크롤 규칙 */
export function LayerMotionDoc() {
  return (
    <>
      <DocHeader
        title="레이어 · 모션 · 스크롤"
        description="화면 위에 겹쳐 뜨는 순서, 화면이 열릴 때의 움직임, 스크롤 동작을 맞춥니다. 값은 globals.css 에 있습니다."
      />

      <DocSection
        title="레이어 순서"
        description="숫자가 클수록 위에 뜹니다. 새 값을 만들지 말고 아래 변수만 씁니다."
      >
        <div className="flex flex-col gap-1.5">
          {LAYERS.map((layer, index) => (
            <div
              key={layer.name}
              className="flex items-center gap-4 rounded-lg bg-[#F7F8FA] px-4 py-2.5"
              style={{ marginLeft: index * 12 }}
            >
              <span className="text-ink-950 w-[150px] font-mono text-[12.5px]">
                {layer.name}
              </span>
              <span className="w-12 font-mono text-[12.5px] text-blue-600">
                {layer.value}
              </span>
              <span className="text-ink-800 text-[13px]">{layer.use}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection title="모달 · 오버레이">
        <RuleList
          items={[
            '모달은 공용 Modal · ConfirmModal 을 씁니다. 직접 만든 fixed inset-0 오버레이는 ModalPortal 로 감싸 body 로 옮깁니다. 감싸지 않으면 사이드바(z-20)·탭 줄(z-60) 아래로 깔립니다.',
            '모달이 떠 있는 동안 배경 스크롤은 ModalScrollLock 이 자동으로 막습니다.',
            '화면 전체를 덮지만 투명한 클릭 받이(드롭다운 바깥 클릭 등)에는 data-scroll-lock="off" 를 붙여 잠금에서 뺍니다.',
            '화면 일부만 덮는 오버레이를 모달로 취급하려면 data-modal-overlay 를 붙입니다.',
            '모달 안 스크롤바는 숨깁니다.',
          ]}
        />
      </DocSection>

      <DocSection title="모션">
        <PropTable
          rows={[
            [
              '.page-enter',
              'PageEnterTransition',
              '등록·수정 화면이 열릴 때 살짝 떠오르며 나타남. 바깥은 투명도만, 움직임(transform)은 안쪽 요소에만 줍니다.',
            ],
            ['.floating-bar-in', '저장 바', '아래에서 위로 미끄러져 올라옴'],
            [
              'grid-rows 0fr → 1fr',
              '펼침 행',
              '높이를 재지 않고 부드럽게 펼침',
            ],
            ['탭 밑줄', 'useTabIndicator', '0.3초 동안 새 탭으로 미끄러짐'],
            [
              '.logo-shine · .band-shine',
              '로딩 · 업데이트 띠',
              '반사광이 한 번 지나감',
            ],
          ]}
        />
        <div className="mt-4">
          <RuleList
            items={[
              '움직임은 0.2~0.3초 안에 끝냅니다. 정보를 가리는 긴 애니메이션은 쓰지 않습니다.',
              '기기에서 "동작 줄이기"를 켠 사용자에게는 움직임 없이 바로 바뀝니다.',
            ]}
          />
        </div>
      </DocSection>

      <DocSection title="스크롤">
        <RuleList
          items={[
            '페이지 전체 스크롤바는 숨기고(scrollbar-hidden), 목록·패널 안쪽은 얇은 스크롤바(scrollbar-thin)를 씁니다.',
            '넓은 표는 가로 스크롤바만 보이게(scrollbar-x-only) 하고, 마우스로 끌어서도 움직일 수 있습니다(TableDragScroll). 끌기에서 빼려면 data-no-drag-scroll 을 붙입니다.',
            '가로로 넘치는 것을 자를 때는 overflow-x: clip 을 씁니다. hidden 을 쓰면 sticky 머리글이 붙지 않습니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

const EMPTY_SAMPLES = [
  {
    Icon: MessageCircleQuestion,
    title: '등록된 FAQ가 없어요',
    note: '첫 FAQ를 추가해 보세요.',
  },
  {
    Icon: SearchX,
    title: '검색 결과가 없어요',
    note: '다른 검색어로 찾아보세요.',
  },
  { Icon: Trash2, title: '휴지통이 비어 있어요', note: '' },
];

/** 빈 상태 — 데이터가 없을 때 */
export function EmptyStateDoc() {
  return (
    <>
      <DocHeader
        title="빈 상태"
        description="목록·표에 보여 줄 데이터가 없을 때의 모양입니다. 그림 파일 대신 회색 원 안의 아이콘과 짧은 문구를 씁니다."
      />

      <DocSection title="모양">
        <Preview
          className="justify-around !py-10"
          code={`<div className="flex flex-col items-center gap-3 py-16 text-center">
  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-100 text-ink-500">
    <MessageCircleQuestion className="h-6 w-6" />
  </span>
  <p className="text-[14px] font-semibold text-ink-900">등록된 FAQ가 없어요</p>
  <p className="text-[13px] text-ink-700">첫 FAQ를 추가해 보세요.</p>
</div>`}
        >
          {EMPTY_SAMPLES.map(({ Icon, title, note }) => (
            <div
              key={title}
              className="flex flex-col items-center gap-3 text-center"
            >
              <span className="bg-ink-100 text-ink-500 flex h-12 w-12 items-center justify-center rounded-full">
                <Icon className="h-6 w-6" />
              </span>
              <p className="text-ink-900 text-[14px] font-semibold">{title}</p>
              {note ? (
                <p className="text-ink-700 -mt-2 text-[13px]">{note}</p>
              ) : null}
            </div>
          ))}
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '아이콘은 그 메뉴를 나타내는 lucide 아이콘을 쓰고, 휴지통 보기에서는 Trash2 를 씁니다.',
            '원은 h-12 w-12 · bg-ink-100, 아이콘은 h-6 w-6 · text-ink-500 입니다.',
            '문구는 "~가 없어요" 한 줄, 필요하면 다음 행동을 한 줄 더 적습니다.',
            '표 안의 빈 상태는 ListTable 의 EmptyRow 자리에 넣습니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
