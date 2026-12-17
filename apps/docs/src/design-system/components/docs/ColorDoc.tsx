'use client';

import { Badge } from '@ss-products/crm-design-system/components/Badge';
import { COLOR_FAMILIES } from '../../constants/color-palettes';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';
import { ColorScale } from './ColorScale';

const STATE = [
  [
    'Success',
    'bg-success',
    '#3B82F6',
    '저장·등록 완료 — 메인 블루를 그대로 씁니다',
  ],
  [
    'Warning',
    'bg-warning',
    '#F43F5E',
    '주의 · 기간 종료 — 옅은 rose 면에 씁니다',
  ],
  ['Danger', 'bg-danger', '#F43F5E', '삭제 · 오류 — 주의와 같은 rose 입니다'],
  [
    'Upcoming',
    'bg-upcoming',
    '#F59E0B',
    '게시 예정 · 초안 — 확인 필요와 같은 amber 입니다',
  ],
] as const;

function Swatch({
  name,
  className,
  code,
  usage,
}: {
  name: string;
  className: string;
  code: string;
  usage: string;
}) {
  return (
    <div className="border-ink-300 w-[200px] overflow-hidden rounded-xl border">
      <div className={`border-ink-300 h-16 border-b ${className}`} />
      <div className="p-3">
        <p className="text-ink-950 text-sm font-semibold">{name}</p>
        <p className="text-ink-700 mt-0.5 text-xs">{code}</p>
        <p className="text-ink-800 mt-1.5 text-xs leading-[1.6]">{usage}</p>
      </div>
    </div>
  );
}

export function ColorDoc() {
  return (
    <>
      <DocHeader
        title="컬러"
        description="색은 뜻으로 고릅니다. 계열마다 50(옅음)부터 950(진함)까지 단계로 보여 주고, 실제로 쓰는 단계에는 쓰는 자리를 적었습니다. 파랑은 주요 행동·공개·성공, rose 는 주의·위험·오류, amber 는 확인 필요·예정·초안, 회색(ink)은 분류와 비공개입니다. 빨강(red)·초록(green·emerald)·예전 회색(gray·slate)은 쓰지 않습니다."
      />

      {COLOR_FAMILIES.map((family) => (
        <DocSection
          key={family.key}
          title={family.name}
          description={
            <>
              {family.description}{' '}
              <span className="text-ink-900 font-medium">{family.token}</span>
            </>
          }
        >
          <ColorScale family={family} />
        </DocSection>
      ))}

      <DocSection
        title="상태 토큰"
        description="성공은 메인 블루, 주의와 위험은 rose 하나로, 예정·초안은 amber 입니다."
      >
        <Preview>
          {STATE.map(([name, className, code, usage]) => (
            <Swatch
              key={name}
              name={name}
              className={className}
              code={code}
              usage={usage}
            />
          ))}
        </Preview>
      </DocSection>

      <DocSection
        title="상태 라벨"
        description="목록·상세에서 쓰는 상태 표기입니다. 같은 뜻에는 같은 색을 씁니다."
      >
        <Preview>
          <Badge tone="brand">공개</Badge>
          <Badge tone="neutral">비공개</Badge>
          <Badge tone="upcoming">게시 예정</Badge>
          <Badge tone="warning">기간 종료</Badge>
          <Badge tone="danger">휴지통</Badge>
          <Badge tone="success">저장 완료</Badge>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '텍스트는 ink.700 보다 밝게 두지 않습니다. ink.500 은 placeholder 와 장식 아이콘 전용입니다.',
            '주의·위험·오류·이탈은 rose 하나를 쓰고, 세기는 면(주의=옅은 면, 위험=진한 글자·버튼)으로 구분합니다. red 는 쓰지 않습니다.',
            '성공은 메인 블루를 그대로 씁니다. 확인 필요와 아직 열리지 않은 상태(게시 예정·초안)는 amber 입니다. 초록은 쓰지 않습니다.',
            '색만으로 뜻을 전하지 않습니다. 배지·배너에는 반드시 글자를 함께 둡니다.',
            '회색은 ink-* 하나만 씁니다. 예전 회색(gray-* · slate-*)은 모두 ink 로 옮겼고 새로 쓰지 않습니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
