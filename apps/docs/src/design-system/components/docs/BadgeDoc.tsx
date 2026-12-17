'use client';

import { Badge } from '@ss-products/crm-design-system/components/Badge';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

const TONES = [
  'neutral',
  'brand',
  'success',
  'warning',
  'danger',
  'upcoming',
] as const;

export function BadgeDoc() {
  return (
    <>
      <DocHeader
        title="Badge"
        description="파랑은 공개·활성·성공, 회색은 비공개·분류, 빨강은 주의·위험, 초록은 게시 예정·초안입니다. 색만으로 뜻을 전하지 않도록 dot 과 글자를 함께 두세요."
      />

      <DocSection title='variant="soft"' description="기본값입니다.">
        <Preview code={`<Badge tone="brand">공개</Badge>`}>
          {TONES.map((tone) => (
            <Badge key={tone} tone={tone}>
              {tone}
            </Badge>
          ))}
        </Preview>
      </DocSection>

      <DocSection
        title='variant="solid"'
        description="가장 강한 강조입니다. 한 화면에 한두 개만 씁니다."
      >
        <Preview code={`<Badge tone="brand" variant="solid">공개</Badge>`}>
          {TONES.map((tone) => (
            <Badge key={tone} tone={tone} variant="solid">
              {tone}
            </Badge>
          ))}
        </Preview>
      </DocSection>

      <DocSection
        title='variant="outline"'
        description="바탕색이 있는 영역 위에 올릴 때 씁니다."
      >
        <Preview code={`<Badge tone="brand" variant="outline">공개</Badge>`}>
          {TONES.map((tone) => (
            <Badge key={tone} tone={tone} variant="outline">
              {tone}
            </Badge>
          ))}
        </Preview>
      </DocSection>

      <DocSection title="dot · size">
        <Preview
          code={`<Badge tone="success" dot>게시 중</Badge>
<Badge tone="neutral" size="md">카테고리</Badge>`}
        >
          <Badge tone="success" dot>
            게시 중
          </Badge>
          <Badge tone="warning" dot>
            기간 종료
          </Badge>
          <Badge tone="neutral" size="md">
            카테고리
          </Badge>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '배지는 상태나 분류를 한 단어로만 보여 줍니다. 문장은 넣지 않습니다.',
            '공개는 brand, 비공개는 neutral 로 고정합니다.',
            '행 안에서는 size="sm"(기본), 상세 화면 제목 옆에서는 size="md" 를 씁니다.',
            'caution(확인 필요 · 신고 자동 숨김 등)은 흰 배경에서도 눈에 띄도록 amber-100 배경 + amber-800 글자로 한 단계 진하게 씁니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
