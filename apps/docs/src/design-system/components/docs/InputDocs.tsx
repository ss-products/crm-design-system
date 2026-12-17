'use client';

import { useState } from 'react';
import { MultiSelect } from '@ss-products/crm-design-system/components/MultiSelect';
import { TimeField } from '@ss-products/crm-design-system/components/TimeField';
import { DateField } from '@ss-products/crm-design-system/components/date-picker/DateField';
import { Calendar } from '@ss-products/crm-design-system/components/date-picker/Calendar';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

const MANAGER_OPTIONS = [
  { value: 'kim', label: '김담당', description: '팀장 · 010-1234-5678' },
  { value: 'lee', label: '이매니저', description: '매니저 · 010-2345-6789' },
  { value: 'park', label: '박코치', description: '코치 · 010-3456-7890' },
  { value: 'choi', label: '최강사', description: '강사 · 010-4567-8901' },
];

export function MultiSelectDoc() {
  const [values, setValues] = useState<string[]>(['kim']);
  const [empty, setEmpty] = useState<string[]>([]);

  return (
    <>
      <DocHeader
        title="MultiSelect"
        description="여러 명·여러 항목을 고르는 드롭다운입니다. 메뉴 안에서 검색하고 체크박스로 고릅니다."
      />

      <DocSection
        title="기본"
        description="옵션에 description 을 주면 라벨 아래에 작게 보조 정보를 붙입니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<MultiSelect
  values={values}
  onChange={setValues}
  options={[{ value: 'kim', label: '김담당', description: '팀장 · 010-1234-5678' }]}
  placeholder="담당자 선택"
/>`}
        >
          <MultiSelect
            values={values}
            onChange={setValues}
            options={MANAGER_OPTIONS}
            placeholder="담당자 선택"
          />
        </Preview>
      </DocSection>

      <DocSection title="오류">
        <Preview
          className="!flex-col !items-stretch"
          code={`<MultiSelect values={values} onChange={setValues} options={options} invalid />`}
        >
          <MultiSelect
            values={empty}
            onChange={setEmpty}
            options={MANAGER_OPTIONS}
            placeholder="담당자 선택"
            invalid
          />
          <p className="text-xs text-rose-500">
            담당자를 한 명 이상 골라주세요.
          </p>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '하나만 고르는 경우에는 CustomSelect 를 씁니다. MultiSelect 는 여러 개를 고를 때만 씁니다.',
            '필수값이 비면 invalid 로 테두리를 빨갛게 하고, 아래에 오류 문구를 한 줄 둡니다.',
            '메뉴는 화면 모서리에 가려지지 않게 펼치는 방향을 스스로 고칩니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function DateTimeDoc() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [calendarValue, setCalendarValue] = useState('');

  return (
    <>
      <DocHeader
        title="DateField · TimeField"
        description="날짜·시간 입력은 네이티브 input[type=date|time] 대신 이 두 필드를 씁니다. 값 형식은 YYYY-MM-DD, HH:mm 그대로입니다."
      />

      <DocSection
        title="DateField"
        description="달력에서 고르거나 2026.8.5 · 20260805 처럼 직접 입력해도 됩니다. min · max 로 고를 수 있는 범위를 막습니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<DateField
  value={date}
  onChange={setDate}
  min="2026-01-01"
  ariaLabel="시작일"
/>`}
        >
          <DateField
            value={date}
            onChange={setDate}
            min="2026-01-01"
            ariaLabel="시작일"
          />
        </Preview>
      </DocSection>

      <DocSection
        title="TimeField"
        description="시·분을 목록에서 고릅니다. ariaLabel 은 필수입니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<TimeField value={time} onChange={setTime} ariaLabel="시작 시간" />`}
        >
          <TimeField value={time} onChange={setTime} ariaLabel="시작 시간" />
        </Preview>
      </DocSection>

      <DocSection
        title="오류 · 비활성"
        description="필수값이 비면 invalid, 고칠 수 없으면 disabled 를 줍니다."
      >
        <Preview className="!flex-col !items-stretch !gap-3">
          <DateField value="" onChange={() => {}} ariaLabel="종료일" invalid />
          <TimeField
            value="09:00"
            onChange={() => {}}
            ariaLabel="종료 시간"
            disabled
          />
        </Preview>
      </DocSection>

      <DocSection
        title="Calendar"
        description="DateField 안에서 쓰는 달력입니다. 화면에 달력을 바로 펼쳐 둘 때만 따로 씁니다."
      >
        <Preview
          code={`<Calendar value={value} onSelect={setValue} showFooter />`}
        >
          <div className="border-ink-300 w-[280px] rounded-xl border bg-white p-3">
            <Calendar value={calendarValue} onSelect={setCalendarValue} />
          </div>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '달력·시간 목록은 body 로 포털되어 모달·스크롤 영역 안에서도 잘리지 않습니다.',
            '날짜와 시간을 함께 받을 때는 DateField 와 TimeField 를 나란히 둡니다.',
            '값 형식(YYYY-MM-DD · HH:mm)은 바꾸지 않습니다. 화면 표시만 YYYY.MM.DD 로 보입니다.',
            '네이티브 date · time input 은 새 화면에 쓰지 않습니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
