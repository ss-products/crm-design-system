'use client';

import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { Badge } from '@ss-products/crm-design-system/components/Badge';
import { Button } from '@ss-products/crm-design-system/components/Button';
import { DropdownSelect } from '@ss-products/crm-design-system/components/DropdownSelect';
import { FilterResetButton } from '@ss-products/crm-design-system/components/FilterResetButton';
import { Header } from '@ss-products/crm-design-system/components/Header';
import { LoadIcon } from '@ss-products/crm-design-system/components/LoadIcon';
import { RadioGroupField } from '@ss-products/crm-design-system/components/RadioGroupField';
import { RowMoreMenu } from '@ss-products/crm-design-system/components/RowMoreMenu';
import {
  ViewModeSwitch,
  type ViewMode,
} from '@ss-products/crm-design-system/components/ViewModeSwitch';
import {
  DocHeader,
  DocSection,
  Preview,
  PropTable,
  RuleList,
} from '../DocPage';

const noop = () => undefined;

/** RowMoreMenu — 행 ⋮ 더보기 */
export function RowMoreMenuDoc() {
  return (
    <>
      <DocHeader
        title="RowMoreMenu"
        description="행 오른쪽 ⋮ 버튼으로 여는 메뉴입니다. 아이콘 액션(RowIconActions)이 3개를 넘을 때 나머지를 여기에 넣습니다."
      />
      <DocSection title="기본">
        <Preview
          code={`<RowMoreMenu
  ariaLabel="더보기"
  items={[
    { label: '문자 보내기', onClick: send },
    { label: '삭제', onClick: remove, tone: 'danger' },
  ]}
/>`}
        >
          <RowMoreMenu
            ariaLabel="더보기"
            items={[
              { label: '문자 보내기', onClick: noop },
              {
                label: '엑셀로 받기',
                onClick: noop,
                disabled: true,
                title: '선택한 항목이 없어요',
              },
              { label: '삭제', onClick: noop, tone: 'danger' },
            ]}
          />
        </Preview>
      </DocSection>
      <DocSection title="규칙">
        <RuleList
          items={[
            '메뉴는 화면 끝에서 잘리지 않도록 위·아래로 뒤집혀 뜹니다(포털).',
            '삭제처럼 위험한 항목은 tone="danger" 로 맨 아래에 둡니다.',
            '못 쓰는 항목은 숨기지 말고 disabled + title 로 이유를 알려 줍니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function DropdownSelectDoc() {
  const [sort, setSort] = useState('recent');
  return (
    <>
      <DocHeader
        title="DropdownSelect"
        description="툴바·카드 안에 두는 작은 선택 상자입니다. 목록은 화면 위에 떠서 잘리지 않습니다."
      />
      <DocSection title="DropdownSelect">
        <Preview
          code={`<DropdownSelect
  value={sort}
  onChange={setSort}
  options={[
    { value: 'recent', label: '최신순' },
    { value: 'name', label: '이름순' },
  ]}
/>`}
        >
          <DropdownSelect
            value={sort}
            onChange={setSort}
            options={[
              { value: 'recent', label: '최신순' },
              { value: 'name', label: '이름순' },
            ]}
          />
        </Preview>
      </DocSection>
    </>
  );
}

/** ProgramSelectDropdown — CRM 전용(교육과정 데이터) */
export function RadioGroupDoc() {
  const [value, setValue] = useState<'all' | 'pre' | 'formal'>('all');
  return (
    <>
      <DocHeader
        title="RadioGroupField"
        description="카드 없이 동그라미와 글자만 있는 라디오 묶음입니다. 선택지가 짧고 폼 안에 들어갈 때 씁니다. 카드형은 Radio 문서를 보세요."
      />
      <DocSection title="기본">
        <Preview
          className="!block"
          code={`<RadioGroupField
  name="type"
  ariaLabel="지원 유형"
  value={value}
  onChange={setValue}
  options={[
    { value: 'all', label: '전체' },
    { value: 'pre', label: '사전지원' },
    { value: 'formal', label: '정식지원' },
  ]}
/>`}
        >
          <RadioGroupField
            name="doc-radio-group"
            ariaLabel="지원 유형"
            value={value}
            onChange={setValue}
            options={[
              { value: 'all', label: '전체' },
              {
                value: 'pre',
                label: '사전지원',
                description: '모집 전 관심 등록',
              },
              { value: 'formal', label: '정식지원' },
            ]}
          />
        </Preview>
      </DocSection>
    </>
  );
}

/** Header — 화면 맨 위 타이틀 줄 */
export function PageHeaderDoc() {
  return (
    <>
      <DocHeader
        title="Header"
        description="모든 화면 맨 위 타이틀 줄입니다. 타이틀 옆에는 상태 배지, 오른쪽에는 기간 선택·주요 버튼을 둡니다."
      />
      <DocSection title="기본">
        <Preview
          className="!block !p-0"
          code={`<Header
  title="웹사이트 분석"
  titleIcon={<TrendingUp className="h-5 w-5" />}
  titleRight={<Badge tone="caution" size="md">임시 데이터</Badge>}
  right={<Button>내보내기</Button>}
/>`}
        >
          <Header
            title="웹사이트 분석"
            titleIcon={
              <TrendingUp className="text-ink-900 h-5 w-5" strokeWidth={1.75} />
            }
            titleRight={
              <Badge tone="caution" size="md">
                임시 데이터
              </Badge>
            }
            right={<Button variant="secondary">내보내기</Button>}
          />
        </Preview>
      </DocSection>
      <DocSection title="규칙">
        <RuleList
          items={[
            '타이틀은 20px semibold, 좌우 여백은 탭·본문과 같게(32px, 1600px 이상 48px) 둡니다.',
            '타이틀 글자는 바꾸지 않고, 상태(휴지통 · 임시 데이터)는 타이틀 옆 배지로만 알립니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

/** FilterResetButton · ViewModeSwitch · LoadIcon */
export function ListExtrasDoc() {
  const [mode, setMode] = useState<ViewMode>('table');
  return (
    <>
      <DocHeader
        title="FilterReset · ViewModeSwitch"
        description="목록 툴바에 함께 놓는 작은 컨트롤입니다."
      />
      <DocSection
        title="FilterResetButton"
        description="필터가 없으면 흰 바탕 회색, 걸려 있으면 연한 파랑과 적용 개수를 보여 줍니다."
      >
        <Preview
          code={`<FilterResetButton applied={[!!status, !!brand]} onClick={reset} />`}
        >
          <FilterResetButton applied={[false, false]} onClick={noop} />
          <FilterResetButton applied={[true, true, false]} onClick={noop} />
        </Preview>
      </DocSection>
      <DocSection
        title="ViewModeSwitch"
        description="카드로 보기 · 테이블로 보기. 검색창 옆에 아이콘만 둡니다."
      >
        <Preview code={`<ViewModeSwitch value={mode} onChange={setMode} />`}>
          <ViewModeSwitch value={mode} onChange={setMode} />
        </Preview>
      </DocSection>
      <DocSection
        title="LoadIcon"
        description='"불러오기" 버튼에는 이 아이콘만 씁니다.'
      >
        <Preview
          code={`<Button variant="secondary"><LoadIcon /> 불러오기</Button>`}
        >
          <Button variant="secondary">
            <LoadIcon /> 불러오기
          </Button>
        </Preview>
      </DocSection>
    </>
  );
}
