'use client';

import { useState } from 'react';
import { Checkbox } from '@ss-products/crm-design-system/components/Checkbox';
import { GroupedMultiSelectPanel } from '@ss-products/crm-design-system/components/GroupedMultiSelectPanel';
import { CustomSelect } from '@ss-products/crm-design-system/components/CustomSelect';
import FilterSelect from '@ss-products/crm-design-system/components/FilterSelect';
import { Radio } from '@ss-products/crm-design-system/components/Radio';
import { SearchInput } from '@ss-products/crm-design-system/components/SearchInput';
import { Toggle } from '@ss-products/crm-design-system/components/Toggle';
import { RequiredMark } from '@ss-products/crm-design-system/components/RequiredMark';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

const INPUT_CLASS =
  'h-12 w-full rounded-lg border border-ink-400 bg-white px-4 text-[15px] text-ink-950 transition outline-none placeholder:font-normal placeholder:text-ink-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15';

const CATEGORY_OPTIONS = [
  { value: 'notice', label: '안내' },
  { value: 'event', label: '이벤트' },
];

export function TextFieldDoc() {
  const [value, setValue] = useState('');
  const [search, setSearch] = useState('');

  return (
    <>
      <DocHeader
        title="TextField"
        description="라벨은 입력 위에 둡니다. 글자 수 제한이 있으면 오른쪽 안쪽에 현재/최대를 보여 줍니다."
      />

      <DocSection title="기본">
        <Preview
          className="!flex-col !items-stretch"
          code={`<input
  className="h-12 w-full rounded-lg border border-ink-400 px-4 text-[15px] ..."
  placeholder="제목을 입력하세요"
/>`}
        >
          <label className="text-ink-950 mb-2.5 block text-[15px] font-semibold">
            제목
            <RequiredMark />
          </label>
          <div className="relative">
            <input
              type="text"
              value={value}
              maxLength={100}
              onChange={(event) => setValue(event.target.value)}
              placeholder="제목을 입력하세요"
              className={`${INPUT_CLASS} pr-16`}
            />
            <span className="text-ink-500 pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-xs tabular-nums">
              {value.length}/100
            </span>
          </div>
        </Preview>
      </DocSection>

      <DocSection title="오류 · 비활성">
        <Preview className="!flex-col !items-stretch !gap-4">
          <div>
            <input
              className={`${INPUT_CLASS} border-rose-300 focus:border-rose-400 focus:ring-rose-500/15`}
              placeholder="제목을 입력하세요"
            />
            <p className="mt-1.5 text-xs text-rose-500">제목을 입력해주세요.</p>
          </div>
          <input
            disabled
            className={`${INPUT_CLASS} bg-ink-50 text-ink-500 cursor-not-allowed`}
            placeholder="수정할 수 없습니다"
          />
        </Preview>
      </DocSection>

      <DocSection
        title="SearchInput"
        description="목록 위 검색은 이 컴포넌트만 씁니다. 표 위에서는 variant='box' 입니다."
      >
        <Preview
          code={`<SearchInput value={value} onChange={setValue} placeholder="제목 검색" variant="box" wrapperClassName="w-64" />`}
        >
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="제목 검색"
            variant="box"
            wrapperClassName="w-64"
          />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '라벨은 입력 위, 도움말과 오류 문구는 입력 아래에 둡니다.',
            '필수 입력·필수 선택 등 모든 필수 표시는 라벨 바로 뒤 빨간 "*"(RequiredMark) 하나로 통일합니다. 선택 항목은 라벨 옆 회색 "선택" 으로 표시합니다.',
            '오류가 있으면 테두리를 빨강으로 바꾸고 아래에 한 줄로 이유를 적습니다.',
            'placeholder 는 굵기를 주지 않고(regular) 색은 ink-700 으로 둡니다. 입력값(ink-950)과 구분되면서도 읽히는 밝기입니다.',
            '빨간 점·"*필수"·"(필수)" 글자 등 다른 필수 표시는 쓰지 않습니다.',
            '입력 필드 라운드 = 필터와 동일 rounded-lg(8px). 입력칸·검색창·선택 상자·날짜/시간 칸·글 상자는 높이와 상관없이 rounded-lg 를 씁니다(회원·기업 필터와 같은 값). rounded-md·rounded-xl·알약(rounded-full)은 입력 필드에 쓰지 않습니다.',
            '입력칸·검색창·선택 상자의 테두리는 ink-400 입니다(hover ink-500, 포커스 blue-400). 카드·표의 테두리(ink-100~200)보다 한 단계 진해 입력할 자리가 구분됩니다.',
            '입력칸·글 상자의 배경은 흰색입니다. 회색 영역 위에 있어도 흰색으로 두어 입력할 자리가 또렷이 보이게 합니다. 입력할 수 없는 칸(비활성·읽기 전용)만 연한 회색(ink-50)으로 구분합니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function SelectDoc() {
  const [value, setValue] = useState('');
  const [filter, setFilter] = useState('전체');

  return (
    <>
      <DocHeader
        title="Select"
        description="폼 안에서는 CustomSelect, 목록 위 필터에는 FilterSelect 를 씁니다. 네이티브 select 는 쓰지 않습니다."
      />

      <DocSection
        title="CustomSelect"
        description="폼 입력용입니다. 관리 화면으로 가는 버튼을 메뉴 아래에 붙일 수 있습니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<CustomSelect
  value={value}
  onChange={setValue}
  options={options}
  placeholder="카테고리 선택"
/>`}
        >
          <CustomSelect
            value={value}
            onChange={setValue}
            options={CATEGORY_OPTIONS}
            placeholder="카테고리 선택"
          />
        </Preview>
      </DocSection>

      <DocSection
        title="FilterSelect"
        description="목록 컨트롤 줄에서 정렬·분류를 고를 때 씁니다."
      >
        <Preview
          code={`<FilterSelect label="정렬" value={value} options={['최신순', '오래된순']} onChange={setValue} />`}
        >
          <FilterSelect
            label="정렬"
            value={filter}
            options={['전체', '최신순', '오래된순']}
            onChange={setFilter}
            menuWidth={160}
          />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            'CustomSelect 메뉴는 body 로 포털되어 모달·스크롤 영역 안에서도 잘리지 않습니다.',
            '페이지를 스크롤하거나 창 크기가 바뀌면 메뉴가 닫히고, Escape · 바깥 클릭으로도 닫힙니다.',
            '아래 공간이 모자라면 위로 펼칩니다. 위치를 직접 계산하지 않습니다.',
            '모든 드롭다운의 화살표는 SelectChevron 하나로 씁니다(lucide ChevronDown · h-4 w-4 · 선 굵기 2 · ink-800). 직접 그린 svg · 브라우저 기본 화살표 · 배경 이미지 화살표는 쓰지 않습니다.',
            '화살표는 박스 오른쪽 모서리에서 14px 띄웁니다. 버튼형은 pr-3.5, 네이티브 select 는 appearance-none + pr-10 에 SelectChevron 을 absolute right-3.5 로 둡니다.',
            '메뉴가 열리면 화살표를 위로 뒤집습니다(isOpen).',
          ]}
        />
      </DocSection>
    </>
  );
}

export function CheckboxDoc() {
  const [checked, setChecked] = useState(true);
  return (
    <>
      <DocHeader
        title="Checkbox"
        description="여러 개를 함께 고를 때 씁니다. 표의 행 선택과 폼의 선택 항목이 같은 모양을 씁니다."
      />
      <DocSection title="상태">
        <Preview
          code={`<Checkbox checked={checked} onChange={setChecked}>상단 고정</Checkbox>`}
        >
          <Checkbox checked={checked} onChange={setChecked}>
            상단 고정
          </Checkbox>
          <Checkbox checked={false} onChange={() => undefined}>
            선택 안 함
          </Checkbox>
          <Checkbox checked indeterminate onChange={() => undefined}>
            일부 선택
          </Checkbox>
          <Checkbox checked={false} disabled onChange={() => undefined}>
            사용 불가
          </Checkbox>
        </Preview>
      </DocSection>
    </>
  );
}

export function RadioDoc() {
  const [value, setValue] = useState('always');
  return (
    <>
      <DocHeader
        title="Radio"
        description="둘 중 하나만 고르는 설정에 씁니다. 기본값을 항상 하나 선택해 둡니다."
      />
      <DocSection title="상태">
        <Preview
          code={`<Radio name="period" checked={value === 'always'} onChange={() => setValue('always')}>
  상시 노출
</Radio>`}
        >
          <Radio
            name="ds-period"
            checked={value === 'always'}
            onChange={() => setValue('always')}
          >
            상시 노출
          </Radio>
          <Radio
            name="ds-period"
            checked={value === 'range'}
            onChange={() => setValue('range')}
          >
            기간 설정
          </Radio>
          <Radio
            name="ds-disabled"
            checked={false}
            disabled
            onChange={() => undefined}
          >
            사용 불가
          </Radio>
        </Preview>
      </DocSection>
    </>
  );
}

export function ToggleDoc() {
  const [on, setOn] = useState(true);
  return (
    <>
      <DocHeader
        title="Toggle"
        description="켜면 바로 반영되는 설정에만 씁니다. 저장 버튼이 필요한 값에는 쓰지 않습니다."
      />
      <DocSection
        title="크기"
        description="표 안에서는 sm, 설정 패널에서는 기본 크기를 씁니다."
      >
        <Preview
          code={`<Toggle checked={on} onChange={setOn} size="sm" ariaLabel="공개 여부" />`}
        >
          <Toggle checked={on} onChange={setOn} ariaLabel="공개 여부" />
          <Toggle
            checked={on}
            onChange={setOn}
            size="sm"
            ariaLabel="공개 여부(작게)"
          />
          <Toggle checked={false} onChange={() => undefined} ariaLabel="꺼짐" />
          <Toggle
            checked
            disabled
            onChange={() => undefined}
            ariaLabel="사용 불가"
          />
        </Preview>
      </DocSection>
      <DocSection title="규칙">
        <RuleList
          items={[
            '드롭다운·날짜 선택처럼 펼쳐지는 메뉴는 useKeepInView 로 화면 모서리와 스크롤 영역 끝을 피합니다. 아래 공간이 모자라면 위로 펼치고, 옆으로 넘치면 안쪽으로 당깁니다.',
            '필터·드롭다운 메뉴의 글자는 또렷하게 씁니다: 메뉴 항목·선택된 값은 ink-950, 필터 앞 라벨(예: "대상")과 아이콘은 ink-800, 건수·보조 설명은 ink-700. ink-400~400 · ink-500 같은 흐린 색은 메뉴 글자에 쓰지 않습니다(비활성 항목만 예외).',
            '토글에는 항상 ariaLabel 을 줍니다.',
            '표 안의 토글은 size="sm" 으로 두고, 행 클릭이 함께 일어나지 않게 셀에서 클릭 전파를 막습니다.',
            '끄면 다른 값이 함께 꺼지는 경우(비공개 → 상단 고정 해제)에는 같이 처리합니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

const GROUP_SAMPLE = [
  { id: 'dev', label: '개발', items: ['프론트엔드', '백엔드', '데이터'] },
  { id: 'design', label: '디자인', items: ['UXUI 디자인', '영상 디자인'] },
  {
    id: 'marketing',
    label: '마케팅',
    items: ['퍼포먼스마케터', '콘텐츠마케터'],
  },
  {
    id: 'course',
    label: '국민내일배움카드',
    items: [
      '[KDT] 생성형 AI 활용 풀스택 웹 개발자 양성 과정 3기 (온·오프라인 병행)',
      '[재직자] 데이터 분석 실무 과정',
    ],
  },
];

export function GroupedSelectDoc() {
  const [selected, setSelected] = useState<string[]>(['백엔드']);
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string | null>('dev');

  return (
    <>
      <DocHeader
        title="GroupedMultiSelectPanel"
        description="묶음이 있는 값을 여러 개 고르는 필터 패널입니다(관심분야, 지원·수강 교육과정, 신청 분야). 이 컴포넌트를 고치면 쓰는 곳이 모두 함께 바뀝니다."
      />

      <DocSection
        title="기본"
        description="검색 → 2열(큰 카테고리 · 세부 값) → 선택 수 · 초기화 · 적용 순서입니다. 검색 중에는 맞는 값이 있는 카테고리만 1열에 남깁니다."
      >
        <Preview
          className="!items-start"
          code={`<GroupedMultiSelectPanel
  label="관심분야"
  groups={[{ id, label, items: [...] }]}
  selected={selected}
  searchQuery={query}
  activeGroupId={activeId}
  onSearchQueryChange={setQuery}
  onActiveGroupChange={setActiveId}
  onChange={setSelected}
  onApply={close}
/>`}
        >
          <div className="border-ink-300 w-[420px] overflow-hidden rounded-xl border bg-white shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
            <GroupedMultiSelectPanel
              label="관심분야"
              groups={GROUP_SAMPLE}
              selected={selected}
              searchQuery={query}
              activeGroupId={activeId}
              onSearchQueryChange={setQuery}
              onActiveGroupChange={setActiveId}
              onChange={setSelected}
              onApply={() => undefined}
            />
          </div>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '필터 드롭다운(MemberFilterDropdown) 안에 panelClassName="p-0" 으로 넣어 씁니다.',
            '1열은 큰 카테고리, 2열은 세부 값입니다. 2열 맨 위에는 언제나 "○○ 전체" 줄이 있습니다.',
            '1열 카테고리 옆 숫자는 그 카테고리에서 고른 개수입니다.',
            '교육과정명처럼 긴 값은 말줄임(…) 없이 전체를 보여 줍니다. 2줄이 넘어도 그대로 줄바꿈합니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
