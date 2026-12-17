'use client';

import { useState } from 'react';
import { ExpandableListItem } from '@ss-products/crm-design-system/components/history/ExpandableListItem';
import {
  SegmentedFilter,
  SortToggle,
  type SortOrder,
} from '@ss-products/crm-design-system/components/history/SegmentedFilter';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

const chip = (label: string) => (
  <span className="bg-ink-100 text-ink-900 rounded-md px-2 py-0.5 text-[11px] font-medium">
    {label}
  </span>
);

/** 펼친 줄 안에 들어갈 예시 내용 */
const SampleDetail = ({ text }: { text: string }) => (
  <div className="text-ink-700 px-4 py-3 text-[13px]">{text}</div>
);

export function ExpandableListDoc() {
  const [openId, setOpenId] = useState<string | null>('a');
  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <>
      <DocHeader
        title="ExpandableListItem"
        description="목록을 떠나지 않고 그 자리에서 상세를 펼쳐 보는 줄입니다(회원 상세의 지원 이력 · 보낸 문자)."
      />
      <DocSection
        title="기본"
        description="앞 칩 · 제목(부제) · 오른쪽 정보 · 화살표 순서입니다. 펼치면 아래로 부드럽게 열립니다."
      >
        <Preview
          className="!items-stretch"
          code={`<ul>
  <ExpandableListItem
    leading={<Chip>정식 지원</Chip>}
    title="교육과정명 전체"
    trailing={<>단계 배지 · 날짜</>}
    expanded={openId === id}
    onToggle={() => toggle(id)}
  >
    상세 내용
  </ExpandableListItem>
</ul>`}
        >
          <ul className="w-full max-w-[640px]">
            <ExpandableListItem
              leading={chip('정식 지원')}
              title="[KDT] 생성형 AI 활용 풀스택 웹 개발자 양성 과정 3기 (온·오프라인 병행)"
              trailing={
                <>
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-600">
                    서류
                  </span>
                  <span className="text-ink-700 text-[12px]">2026.11.18</span>
                </>
              }
              expanded={openId === 'a'}
              onToggle={() => toggle('a')}
            >
              <SampleDetail text="서류 · 면접 평가 기록이 이곳에 펼쳐집니다." />
            </ExpandableListItem>
            <ExpandableListItem
              leading={chip('LMS')}
              title="[안내] 서류 합격 안내"
              subtitle="안녕하세요. 지원해 주신 교육과정의 서류 전형에 합격하셨습니다."
              trailing={
                <span className="text-ink-700 text-[12px]">2026.11.28</span>
              }
              expanded={openId === 'b'}
              onToggle={() => toggle('b')}
            >
              <SampleDetail text="보낸 문자 본문과 수신 결과가 이곳에 펼쳐집니다." />
            </ExpandableListItem>
          </ul>
        </Preview>
      </DocSection>
      <DocSection title="규칙">
        <RuleList
          items={[
            '한 번에 한 줄만 펼칩니다. 같은 줄을 다시 누르면 접힙니다.',
            '제목(교육과정명 등)은 자르지 않고 전부 보여 줍니다.',
            '펼친 줄은 회색 배경으로 구분합니다. 상세가 무거우면 펼칠 때 불러옵니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

/** 칩 필터 · 정렬 */
export function SegmentedFilterDoc() {
  const [type, setType] = useState('전체');
  const [order, setOrder] = useState<SortOrder>('desc');
  return (
    <>
      <DocHeader
        title="SegmentedFilter · SortToggle"
        description="목록 머리 오른쪽에 두는 작은 칩 필터와 최신순 · 오래된순 정렬입니다."
      />
      <DocSection title="기본">
        <Preview
          code={`<SegmentedFilter ariaLabel="지원 유형" options={[{ key, label, count }]} value={type} onChange={setType} />
<SortToggle value={order} onChange={setOrder} />`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <SegmentedFilter
              ariaLabel="지원 유형"
              options={[
                { key: '전체', label: '전체', count: 5 },
                { key: '정식 지원', label: '정식 지원', count: 3 },
                { key: '사전 지원', label: '사전 지원', count: 1 },
                { key: '오픈 알림', label: '오픈 알림', count: 1 },
              ]}
              value={type}
              onChange={setType}
            />
            <SortToggle value={order} onChange={setOrder} />
          </div>
        </Preview>
      </DocSection>
      <DocSection title="규칙">
        <RuleList
          items={[
            '개수는 그 칩에 해당하는 건수입니다. 0이면 칩을 만들지 않습니다.',
            '정렬은 최신순이 기본입니다. 정렬할 항목이 2개 이상일 때만 보여 줍니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

/** 평가 기록 */
