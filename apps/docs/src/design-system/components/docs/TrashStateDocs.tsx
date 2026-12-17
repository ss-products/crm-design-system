'use client';

import { useState } from 'react';
import { MessagesSquare, Trash2 } from 'lucide-react';
import { Button } from '@ss-products/crm-design-system/components/Button';
import { TrashTitleBadge } from '@ss-products/crm-design-system/components/TrashTitleBadge';
import { TrashTabButton, TrashViewNotice } from '@ss-products/crm-design-system/components/TrashView';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

export function TrashViewDoc() {
  const [isArchivedView, setIsArchivedView] = useState(false);

  return (
    <>
      <DocHeader
        title="TrashTabButton · TrashViewNotice"
        description="ListTabsPanel 을 쓰지 않는 탭 줄에서 휴지통 보기를 직접 붙일 때 씁니다. ListTabsPanel 의 archive 를 쓰면 둘 다 자동으로 들어갑니다."
      />

      <DocSection
        title="전환"
        description="탭 줄 오른쪽 끝의 '휴지통 N' 을 누르면 빨간 밑줄이 붙고, 탭 줄 바로 아래에 안내 띠가 뜹니다."
      >
        <Preview
          className="!block !p-0"
          code={`<div className="flex items-center border-b border-[#f0f1f3]">
  {/* 탭들 */}
  <div className="ml-auto">
    <TrashTabButton isArchivedView={isArchivedView} count={archivedCount} onToggle={toggle} />
  </div>
</div>
{isArchivedView ? <TrashViewNotice onBack={toggle} /> : null}`}
        >
          <div className="pt-4">
            <div className="flex items-center gap-4 border-b border-[#f0f1f3] px-8">
              <span
                className={`border-b-2 py-2 text-[14px] ${
                  isArchivedView
                    ? 'text-ink-800 border-transparent font-medium'
                    : 'border-ink-950 text-ink-950 font-semibold'
                }`}
              >
                전체 12
              </span>
              <div className="ml-auto pr-3">
                <TrashTabButton
                  isArchivedView={isArchivedView}
                  count={3}
                  onToggle={() => setIsArchivedView((v) => !v)}
                />
              </div>
            </div>
            {isArchivedView ? (
              <TrashViewNotice onBack={() => setIsArchivedView(false)} />
            ) : (
              <p className="text-ink-700 px-8 py-6 text-sm">
                휴지통 버튼을 눌러 보세요.
              </p>
            )}
          </div>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            'TrashTabButton 은 탭 줄 오른쪽 끝, TrashViewNotice 는 탭 줄 바로 아래에 둡니다.',
            "'목록으로 이동' 은 안내 띠 맨 오른쪽에만 있습니다. 타이틀 옆에는 두지 않습니다.",
            'count 는 휴지통 항목 수입니다. 모르면 넘기지 않아 숫자를 숨깁니다.',
            '휴지통 행에서는 복원과 완전 삭제만 둡니다(RowIconActions 문서 참고).',
          ]}
        />
      </DocSection>
    </>
  );
}

export function TrashTitleBadgeDoc() {
  return (
    <>
      <DocHeader
        title="TrashTitleBadge"
        description="휴지통 보기 · 휴지통 항목 상세에서 타이틀 바로 옆에 붙이는 회색 '휴지통' 배지입니다. Props 는 없습니다."
      />

      <DocSection title="기본">
        <Preview
          code={`<Header
  title="교육과정"
  titleRight={isArchivedView ? <TrashTitleBadge /> : undefined}
/>`}
        >
          <span className="text-ink-950 inline-flex items-center gap-1 text-[20px] font-semibold">
            교육과정
            <TrashTitleBadge />
          </span>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '타이틀 글자는 바꾸지 않습니다("교육과정 / 휴지통" 금지). 배지만 붙입니다.',
            'Header · ListPageShell 의 titleRight 에 넣습니다.',
            '목록으로 돌아가는 버튼은 배지 옆이 아니라 TrashViewNotice 에 둡니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function ArchivedEditNoticeDoc() {
  return (
    <>
      <DocHeader
        title="ArchivedEditNotice"
        description="휴지통에 있는 항목을 수정 주소로 열었을 때 양식 대신 보여 주는 안내입니다. 휴지통 항목은 수정할 수 없습니다."
      />

      <DocSection
        title="모양"
        description="실제 컴포넌트는 화면 전체에 고정(fixed)되므로, 아래는 같은 클래스로 만든 예시입니다."
      >
        <Preview
          className="!block !p-0"
          code={`if (work.isArchived)
  return (
    <ArchivedEditNotice
      label="결과물"
      primary={{ label: '휴지통 목록으로', href: '/student-works?view=trash' }}
      secondary={{ label: '목록으로', href: '/student-works' }}
    />
  );`}
        >
          <div className="relative grid h-[300px] place-items-center bg-white px-6">
            <div className="flex max-w-[420px] flex-col items-center gap-3 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-rose-50 text-rose-500">
                <Trash2 className="h-6 w-6" strokeWidth={1.75} aria-hidden />
              </span>
              <p className="text-ink-950 text-[16px] font-semibold">
                휴지통에 있는 결과물은 수정할 수 없어요.
              </p>
              <p className="text-ink-700 text-[13px] leading-[1.6]">
                휴지통에서 복원한 뒤 수정해 주세요.
              </p>
              <div className="mt-2 flex items-center gap-2">
                <Button variant="secondary" size="md">
                  목록으로
                </Button>
                <Button size="md">휴지통 목록으로</Button>
              </div>
            </div>
          </div>
        </Preview>
      </DocSection>

      <DocSection title="Props · 규칙">
        <RuleList
          items={[
            'label — 항목 이름(예: 교육과정, 수강 후기). 문구 "휴지통에 있는 {label}은 수정할 수 없어요." 에 들어갑니다.',
            'primary 는 파란 버튼, secondary(선택)는 그 왼쪽 회색 버튼입니다. 둘 다 { label, href } 입니다.',
            '수정 화면의 page 진입점에서 항목이 휴지통에 있으면 양식 대신 이 컴포넌트만 그립니다. 메뉴마다 따로 만들지 않습니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
