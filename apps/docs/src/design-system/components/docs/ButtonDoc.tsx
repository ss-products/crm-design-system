'use client';

import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@ss-products/crm-design-system/components/Button';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

export function ButtonDoc() {
  return (
    <>
      <DocHeader
        title="Button"
        description="한 화면의 주요 행동 하나에만 primary 를 씁니다. 나머지는 secondary, 가벼운 보조 행동은 ghost, 삭제는 danger 입니다."
      />

      <DocSection title="variant">
        <Preview
          code={`<Button variant="primary">등록하기</Button>
<Button variant="secondary">취소</Button>
<Button variant="ghost">더 보기</Button>
<Button variant="danger">삭제</Button>
<Button variant="ai">AI로 한 번에 추가</Button>`}
        >
          <Button variant="primary">등록하기</Button>
          <Button variant="secondary">취소</Button>
          <Button variant="ghost">더 보기</Button>
          <Button variant="danger">삭제</Button>
          <Button variant="ai">AI로 한 번에 추가</Button>
        </Preview>
      </DocSection>

      <DocSection
        title="size"
        description="sm 은 상단바·행 안, md 는 목록 헤더의 등록 버튼, lg 는 폼 하단에 씁니다."
      >
        <Preview
          code={`<Button size="sm">저장</Button>
<Button size="md">저장</Button>
<Button size="lg">저장</Button>`}
        >
          <Button size="sm">저장</Button>
          <Button size="md">저장</Button>
          <Button size="lg">저장</Button>
        </Preview>
      </DocSection>

      <DocSection title="아이콘 · 링크 · 비활성">
        <Preview
          code={`<Button href="/notices/new">
  <Plus className="h-4 w-4" /> 공지사항 등록
</Button>
<Button variant="danger">
  <Trash2 className="h-4 w-4" /> 휴지통
</Button>
<Button disabled>저장 중...</Button>`}
        >
          <Button href="/design-system/button">
            <Plus className="h-4 w-4" strokeWidth={2} /> 공지사항 등록
          </Button>
          <Button variant="danger">
            <Trash2 className="h-4 w-4" strokeWidth={2} /> 휴지통
          </Button>
          <Button disabled>저장 중...</Button>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '한 화면에 primary 버튼은 하나만 둡니다.',
            '타이틀 영역(Header right · titleRight)의 버튼은 모두 Button size="md"(높이 40px)로 통일합니다. 등록·설정·분석·새로고침처럼 종류가 달라도 같은 크기이고, 버튼 사이 간격은 gap-2 입니다. 직접 만든 button 에 h-8 · h-9 를 주지 않습니다.',
            '이동이면 href 를 주어 링크로 만듭니다. onClick 으로 router.push 하지 않습니다.',
            '저장 중에는 disabled 로 두고 "저장 중..." 처럼 상태를 글자로 보여 줍니다.',
            '아이콘만 있는 버튼은 Button 대신 RowIconActions 나 HoverTooltip + aria-label 을 씁니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
