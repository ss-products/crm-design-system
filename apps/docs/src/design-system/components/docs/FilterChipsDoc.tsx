'use client';

import { useState } from 'react';
import { FilterChips } from '@ss-products/crm-design-system/components/FilterChips';
import {
  DocHeader,
  DocSection,
  Preview,
  PropTable,
  RuleList,
} from '../DocPage';

const STATUS_OPTIONS = [
  { value: 'failed', label: '실패', count: 3 },
  { value: 'stalled', label: '멈춤', count: 1 },
  { value: 'running', label: '처리 중', count: 12 },
  { value: 'done', label: '완료' },
];

const REVIEW_TYPE_OPTIONS = [
  { value: 'intern', label: '인턴후기', count: 0 },
  { value: 'complete', label: '수료후기', count: 8 },
  { value: 'job', label: '취업후기', count: 3 },
];

/** FilterChips — 여러 개를 함께 켜고 끄는 필터 칩 */
export function FilterChipsDoc() {
  const [multi, setMulti] = useState<string[]>(['failed']);
  const [withAll, setWithAll] = useState<string[]>(['failed']);
  const [soft, setSoft] = useState<string[]>([]);

  return (
    <>
      <DocHeader
        title="FilterChips"
        description='여러 개를 함께 켜고 끄는 필터 칩입니다. role="group" 안의 버튼마다 aria-pressed 로 눌림을 알립니다. 꺼짐은 회색 면, 눌린 칩은 메인 블루 면 + 흰 글자이고 건수는 이름 옆에 한 단계 약하게 붙습니다. 컴포넌트는 value · onChange 만 다루고, URL 쿼리 동기화는 쓰는 화면이 맡습니다.'
      />

      <DocSection
        title="다중 선택"
        description="고른 순서와 상관없이 옵션 순서대로 onChange 에 넘어와 URL 이 늘 같은 모양이 됩니다."
      >
        <Preview
          code={`/* 화면: ?status=failed,stalled 와 맞춘다 */
const router = useRouter();
const params = useSearchParams();
const value = params.get('status')?.split(',').filter(Boolean) ?? [];
const onChange = (next: string[]) => {
  const q = new URLSearchParams(params);
  next.length ? q.set('status', next.join(',')) : q.delete('status');
  router.replace(\`?\${q}\`, { scroll: false });
};

<FilterChips label="작업 상태" options={STATUS_OPTIONS} value={value} onChange={onChange} />`}
        >
          <FilterChips
            label="작업 상태"
            options={STATUS_OPTIONS}
            value={multi}
            onChange={setMulti}
          />
        </Preview>
      </DocSection>

      <DocSection
        title="전체 칩"
        description="all 을 주면 맨 앞에 '전체' 칩이 생깁니다. 아무것도 고르지 않았을 때 눌려 있고, 누르면 고른 값을 모두 풉니다. 전체 수는 칩 수를 더하지 말고 따로 센 값을 넘깁니다(겹치는 상태가 있으면 두 번 세어집니다)."
      >
        <Preview
          code={`<FilterChips
  label="작업 상태"
  all={{ count: 18 }}
  options={STATUS_OPTIONS}
  value={value}
  onChange={onChange}
/>`}
        >
          <FilterChips
            label="작업 상태"
            all={{ count: 18 }}
            options={STATUS_OPTIONS}
            value={withAll}
            onChange={setWithAll}
          />
        </Preview>
      </DocSection>

      <DocSection
        title='variant="soft"'
        description="크기·글자·라운드·꺼진 칩은 기본과 같고, 눌린 칩만 옅은 파랑 면 + 파란 글자입니다. 수강 후기 목록의 탭 아래 후기 유형 칩에 씁니다(selection 을 single 로 주어 하나만 고름)."
      >
        <Preview
          code={`<FilterChips
  label="후기 유형"
  variant="soft"
  selection="single"
  all={{ count: 11 }}
  options={REVIEW_TYPE_OPTIONS}
  value={value}
  onChange={onChange}
/>`}
        >
          <FilterChips
            label="후기 유형"
            variant="soft"
            selection="single"
            all={{ count: 11 }}
            options={REVIEW_TYPE_OPTIONS}
            value={soft}
            onChange={setSoft}
          />
        </Preview>
      </DocSection>

      <DocSection title="속성">
        <PropTable
          rows={[
            ['label', 'string', '묶음 이름 — 화면 읽기용(aria-label)'],
            [
              'options',
              '{ value, label, count? }[]',
              '칩 목록. count 가 있으면 이름 옆에 건수',
            ],
            [
              'value · onChange',
              'string[]',
              '눌린 값. 옵션 순서대로 정렬돼 넘어옴',
            ],
            ['all', '{ label?, count? }', "맨 앞 '전체' 칩 — 누르면 모두 풂"],
            [
              'variant',
              "'solid' | 'soft'",
              'solid: 메인 블루 면(기본) · soft: 옅은 파랑 면 + 파란 글자',
            ],
          ]}
        />
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '하나만 고르는 필터는 SegmentedFilter, 여러 개를 함께 고르는 필터는 FilterChips 를 씁니다.',
            '눌린 칩은 solid 메인 블루(blue-500 · 흰 글자), soft 옅은 파랑(blue-50 · 글자 blue-600)이고, 꺼진 칩은 둘 다 회색 면(ink-200)입니다. 크기·글자·라운드는 같습니다.',
            '건수가 0 인 칩도 숨기지 않고 0 으로 보여 줍니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
