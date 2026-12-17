'use client';

import { Users } from 'lucide-react';
import {
  AnalyticsCard,
  AnalyticsLegend,
  AnalyticsRow,
  StatTile,
} from '@ss-products/crm-design-system/components/analytics/AnalyticsCard';
import { BarList } from '@ss-products/crm-design-system/components/analytics/AnalyticsCharts';
import { AnalyticsLineChart } from '@ss-products/crm-design-system/components/analytics/AnalyticsLineChart';
import {
  DocHeader,
  DocSection,
  Preview,
  PropTable,
  RuleList,
} from '../DocPage';

const LABELS = [
  '12/1',
  '12/2',
  '12/3',
  '12/4',
  '12/5',
  '12/6',
  '12/7',
  '12/8',
  '12/9',
  '12/10',
];
const VISITORS = [120, 132, 128, 180, 210, 190, 160, 240, 260, 230];
const APPLICANTS = [4, 6, 5, 9, 12, 10, 7, 14, 16, 13];

const BARS = [
  { label: '자연검색', count: 1240, previous: 1100 },
  { label: '직접 유입', count: 860, previous: 900 },
  { label: '메타 광고', count: 640, previous: 420 },
  { label: '추천', count: 210, previous: 260 },
];

/** 분석 컴포넌트 — 회원 분석 · 커뮤니티 분석 · 웹사이트 분석이 함께 씁니다. */
export function AnalyticsDoc() {
  return (
    <>
      <DocHeader
        title="분석 컴포넌트"
        description="분석 화면은 카드 테두리 없이 가로선으로 줄을, 세로선으로 칸을 나눕니다. crm-design-system/components/analytics 에 있습니다."
      />

      <DocSection
        title="StatTile"
        description="핵심 숫자 하나와 직전 기간 대비 증감을 보여 줍니다."
      >
        <Preview
          className="!block"
          code={`<StatTile
  tight
  goodTone="blue"
  label="방문자"
  icon={<Users />}
  info="기간 동안 홈페이지를 찾은 사람 수예요."
  value={1240}
  unit="명"
  previous={1100}
/>`}
        >
          <div className="grid grid-cols-3 gap-2">
            <StatTile
              tight
              goodTone="blue"
              label="방문자"
              icon={<Users />}
              info="기간 동안 홈페이지를 찾은 사람 수예요."
              value={1240}
              unit="명"
              previous={1100}
            />
            <StatTile
              tight
              goodTone="blue"
              label="참여율"
              value={58.2}
              unit="%"
              previous={61}
              change="point"
            />
            <StatTile
              tight
              goodTone="blue"
              label="CPL"
              value={18400}
              unit="원"
              previous={21000}
              lowerIsBetter
            />
          </div>
        </Preview>
        <div className="mt-4">
          <PropTable
            rows={[
              [
                'goodTone',
                "'green' | 'blue'",
                '좋아진 쪽 색. 웹사이트 분석처럼 "상승"을 강조할 때는 메인 블루(blue)',
              ],
              [
                'change',
                "'percent' | 'point'",
                '증감 표기 — ▲ 12% 또는 ▲ 3.1%p(비율 지표)',
              ],
              [
                'lowerIsBetter',
                'boolean',
                '낮을수록 좋은 값(CPL·이탈률)은 내려가면 좋은 색',
              ],
              ['tight', 'boolean', '숫자 자간을 좁힘 — 한 줄에 5개 이상 둘 때'],
              [
                'icon · info',
                'ReactNode · string',
                '라벨 옆 아이콘, 마우스를 올리면 보이는 설명',
              ],
            ]}
          />
        </div>
      </DocSection>

      <DocSection
        title="AnalyticsRow · AnalyticsCard"
        description="한 줄(Row)에 칸(Card)을 1~3개 둡니다. 칸 비율은 columns 로 정합니다."
      >
        <PropTable
          rows={[
            [
              'columns',
              "1 | 2 | 3 | '2:3' | '3:2'",
              '칸 나누기. 넓은 표는 3, 옆 보조 카드는 2',
            ],
            ['first', 'boolean', '맨 첫 줄 — 위 가로선 없음'],
            ['stretch', 'boolean', '칸 높이를 같게 맞춤'],
            [
              'AnalyticsCard right',
              'ReactNode',
              '제목 오른쪽 — 범례(AnalyticsLegend)·전환 필터',
            ],
          ]}
        />
      </DocSection>

      <DocSection
        title="AnalyticsLineChart"
        description="일별 추이. 점선 표시(markers)로 모집 오픈·광고 시작 같은 일정을 함께 보여 줍니다."
      >
        <Preview
          className="!block"
          code={`<AnalyticsLineChart
  labels={labels}
  series={[
    { name: '방문자', color: '#3b82f6', values: visitors },
    { name: '지원', color: '#f59e0b', values: applicants },
  ]}
  markers={[{ index: 3, label: '모집 오픈', color: '#8b5cf6' }]}
  unit="명"
  compact
/>`}
        >
          <AnalyticsCard
            title="일별 추이"
            right={
              <AnalyticsLegend
                items={[
                  { label: '방문자', className: 'bg-blue-500' },
                  { label: '지원', className: 'bg-amber-500' },
                  { label: '모집 일정', className: 'bg-violet-500' },
                ]}
              />
            }
          >
            <AnalyticsLineChart
              labels={LABELS}
              series={[
                { name: '방문자', color: '#3b82f6', values: VISITORS },
                { name: '지원', color: '#f59e0b', values: APPLICANTS },
              ]}
              markers={[{ index: 3, label: '모집 오픈', color: '#8b5cf6' }]}
              unit="명"
              compact
            />
          </AnalyticsCard>
        </Preview>
        <div className="mt-4">
          <RuleList
            items={[
              '선 색: 첫 번째 #3b82f6(메인 블루), 두 번째 #f59e0b. 일정 점선은 모집 #8b5cf6, 광고 #6c727f(ink-700).',
              '화면이 촘촘하면 compact 로 축 글자·선·점을 작게 합니다.',
            ]}
          />
        </div>
      </DocSection>

      <DocSection
        title="BarList"
        description="항목별 비교. 직전 기간 값은 회색 막대로 겹쳐 보여 줍니다."
      >
        <Preview
          className="!block"
          code={`<BarList items={items} total={2950} unit="회" />`}
        >
          <AnalyticsRow first>
            <BarList items={BARS} total={2950} unit="회" />
          </AnalyticsRow>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '숫자 묶음은 StatTile, 줄·칸은 AnalyticsRow · AnalyticsCard 로만 만듭니다. 테두리 있는 카드를 따로 그리지 않습니다.',
            '증감·비율 계산은 analytics-utils(formatCount · percentOf · changeText · tally)를 씁니다. 나머지 항목은 "기타"로 묶습니다.',
            '연결 전 임시 데이터에는 타이틀 옆에 "임시 데이터"(caution) 배지와 노란 안내 줄을 둡니다.',
            '분석 결과 해석은 AI 추천 카드(AI 분석)로 보여 주고, 강조 숫자는 파란 Badge 로 표시합니다.',
            '모달로 여는 분석(회원·커뮤니티)은 AnalyticsModal 을 씁니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
