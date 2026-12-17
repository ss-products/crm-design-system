'use client';

import { useState } from 'react';
import { CategorySelect } from '@ss-products/crm-design-system/components/CategorySelect';
import { FileUploader } from '@ss-products/crm-design-system/components/FileUploader';
import { Field, FileInput, TextInput } from '@ss-products/crm-design-system/components/FormField';
import { FormTabs } from '@ss-products/crm-design-system/components/FormTabs';
import { ImageUploader } from '@ss-products/crm-design-system/components/ImageUploader';
import { Tabs } from '@ss-products/crm-design-system/components/Tabs';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

/** 문서 미리보기 전용 — 없는 버킷이라 실제 업로드되지 않습니다. */
const DEMO_BUCKET = 'design-system-demo';

const CATEGORIES = ['공지', '이벤트', '안내'] as const;
type Category = (typeof CATEGORIES)[number];

export function FormFieldDoc() {
  const [category, setCategory] = useState<Category>('공지');

  return (
    <>
      <DocHeader
        title="FormField"
        description="라벨 · 필수 표시 · 도움말을 한 묶음으로 감싸는 Field 와, 그 안에 넣는 간단한 입력들입니다."
      />

      <DocSection
        title="Field + TextInput"
        description="label 은 위, helpText 는 아래에 둡니다. required 면 라벨 옆에 필수 표시가 붙습니다."
      >
        <Preview
          className="!flex-col !items-stretch !gap-4"
          code={`<Field label="기업명" required helpText="사업자등록증의 상호명을 적어 주세요.">
  <TextInput placeholder="기업명을 입력하세요" />
</Field>`}
        >
          <Field
            label="기업명"
            required
            helpText="사업자등록증의 상호명을 적어 주세요."
          >
            <TextInput placeholder="기업명을 입력하세요" />
          </Field>
          <Field label="이메일">
            <TextInput type="email" placeholder="name@example.com" invalid />
          </Field>
        </Preview>
      </DocSection>

      <DocSection
        title="FileInput"
        description="파일 하나를 고르고 이름만 보여 줍니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<Field label="첨부 파일">
  <FileInput />
</Field>`}
        >
          <Field label="첨부 파일">
            <FileInput />
          </Field>
        </Preview>
      </DocSection>

      <DocSection
        title="CategorySelect"
        description="문자열 목록에서 하나를 고르는 Field 묶음입니다. 기존 화면 호환용이라 네이티브 select 를 씁니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<CategorySelect value={category} onChange={setCategory} options={['공지', '이벤트', '안내']} />`}
        >
          <CategorySelect
            value={category}
            onChange={setCategory}
            options={[...CATEGORIES]}
          />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '라벨은 입력 위에 두고, 필수 항목은 required 로 표시합니다.',
            '오류는 invalid(aria-invalid)로 표시하고 문구는 입력 바로 아래 한 줄로 둡니다.',
            '새 화면의 단일 선택은 CategorySelect 대신 CustomSelect 를 씁니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function UploaderDoc() {
  const [files, setFiles] = useState<{ name: string; url: string }[]>([
    { name: '교육과정_안내.pdf', url: 'https://example.com/guide.pdf' },
  ]);
  const [imageUrl, setImageUrl] = useState('');

  return (
    <>
      <DocHeader
        title="FileUploader · ImageUploader"
        description="파일을 고른 뒤 업로드 버튼을 눌러야 Storage 에 올라갑니다. 이 문서에서는 실제로 업로드되지 않습니다."
      />

      <DocSection
        title="FileUploader"
        description="여러 파일을 올리고 목록에서 제거할 수 있습니다. 값은 { name, url } 배열입니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<FileUploader
  label="첨부 파일"
  bucket="programs"
  value={files}
  onChangeValue={setFiles}
  accept=".pdf,.hwp"
/>`}
        >
          <FileUploader
            label="첨부 파일"
            bucket={DEMO_BUCKET}
            value={files}
            onChangeValue={setFiles}
            accept=".pdf,.hwp"
          />
        </Preview>
      </DocSection>

      <DocSection
        title="ImageUploader"
        description="이미지 주소를 직접 넣거나 파일을 골라 올립니다. 고른 이미지는 바로 미리보기로 보입니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<ImageUploader
  label="썸네일"
  bucket="programs"
  value={imageUrl}
  onChangeValue={setImageUrl}
  required
/>`}
        >
          <ImageUploader
            label="썸네일"
            bucket={DEMO_BUCKET}
            value={imageUrl}
            onChangeValue={setImageUrl}
            required
          />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '파일 이름은 업로드 시 고유 이름으로 바뀌어 저장되고, 화면에는 원래 이름을 보여 줍니다.',
            '업로드 실패 시 컴포넌트 안에 오류 문구가 뜨고 다시 시도할 수 있습니다.',
            '폼 검증 오류는 error 로 넘겨 같은 자리에 보여 줍니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function TabsDoc() {
  const [listTab, setListTab] = useState('all');
  const [formTab, setFormTab] = useState('basic');

  return (
    <>
      <DocHeader
        title="Tabs · FormTabs"
        description="목록 화면의 상태 구분은 Tabs, 등록·수정 폼의 단계 구분은 FormTabs 를 씁니다."
      />

      <DocSection
        title="Tabs"
        description="밑줄형 탭입니다. count 로 건수를, tooltip 으로 호버 설명을 붙입니다. right 에 버튼을 둘 수 있습니다."
      >
        <Preview
          className="!flex-col !items-stretch !px-0"
          code={`<Tabs
  items={[
    { key: 'all', label: '전체', count: 128 },
    { key: 'draft', label: '임시저장', count: 3, tooltip: '아직 공개되지 않은 글' },
  ]}
  activeKey={tab}
  onChange={setTab}
/>`}
        >
          <Tabs
            items={[
              { key: 'all', label: '전체', count: 128 },
              { key: 'public', label: '공개', count: 120 },
              {
                key: 'draft',
                label: '임시저장',
                count: 3,
                tooltip: '아직 공개되지 않은 글',
              },
              { key: 'trash', label: '휴지통', count: 5 },
            ]}
            activeKey={listTab}
            onChange={setListTab}
          />
        </Preview>
      </DocSection>

      <DocSection
        title="FormTabs"
        description="알약형 탭입니다. 긴 폼을 기본 정보 · 상세 · 설정처럼 나눌 때 씁니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<FormTabs
  tabs={[{ key: 'basic', label: '기본 정보' }, { key: 'detail', label: '상세 내용' }]}
  activeTab={tab}
  onChange={setTab}
/>`}
        >
          <FormTabs
            tabs={[
              { key: 'basic', label: '기본 정보' },
              { key: 'detail', label: '상세 내용' },
              { key: 'setting', label: '노출 설정' },
            ]}
            activeTab={formTab}
            onChange={setFormTab}
          />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            'Tabs 는 좌우 여백(px-10)을 스스로 가집니다. 목록 화면 상단에 바로 둡니다.',
            '탭을 바꿔도 페이지를 이동하지 않습니다. 같은 화면에서 내용만 바꿉니다.',
            '건수는 탭 라벨 옆 파란 숫자 하나로만 보여 줍니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
