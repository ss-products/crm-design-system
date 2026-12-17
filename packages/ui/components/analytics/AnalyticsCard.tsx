'use client';

import { Children, type ReactNode } from 'react';
import { HoverTooltip } from '../HoverTooltip';
import { changeText, formatCount } from './analytics-utils';

/**
 * 분석 화면 구성 — 홈 화면과 같은 방식입니다.
 * 카드 테두리 없이 흰 바탕에 영역을 두고, 줄 사이는 가로선 · 칸 사이는 세로선으로 나눕니다.
 */

/** 한 영역 — 15px 제목 + 회색 설명, 오른쪽에 범례 등 */
function AnalyticsCard({
  title,
  note,
  right,
  className = '',
  children,
}: {
  title: string;
  note?: ReactNode;
  right?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`flex min-w-0 flex-col gap-4 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold text-ink-950">{title}</h3>
          {note ? (
            <p className="mt-1 text-[12px] text-ink-500">{note}</p>
          ) : null}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

const ROW_COLUMNS = {
  1: '',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  '2:3': 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]',
  '3:2': 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]',
} as const;

/** 한 줄 — 위 가로선, 칸 사이 세로선(넓은 화면) */
function AnalyticsRow({
  columns = 1,
  first = false,
  stretch = false,
  children,
}: {
  columns?: keyof typeof ROW_COLUMNS;
  /** 칸 높이를 가장 높은 칸에 맞춥니다(세로선 길이도 같아짐). */
  stretch?: boolean;
  /** 맨 위 줄은 가로선을 빼고 붙입니다. */
  first?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-6 lg:gap-0 lg:divide-x lg:divide-ink-100 ${
        stretch ? 'items-stretch' : 'items-start'
      } ${ROW_COLUMNS[columns]} ${
        first ? '' : 'border-t border-ink-300 pt-6'
      }`}
    >
      {Children.toArray(children).map((child, index) => (
        <div
          key={index}
          className={`min-w-0 lg:px-8 lg:first:pl-0 lg:last:pr-0 ${
            stretch ? 'flex flex-col [&>section]:flex-1' : ''
          }`}
        >
          {child}
        </div>
      ))}
    </div>
  );
}

/**
 * 요약 숫자 한 칸 — 홈의 회색 숫자 칸(테두리 없음).
 * lowerIsBetter 면 줄어들 때 초록, 늘어날 때 빨강입니다(신고 등).
 */
function StatTile({
  label,
  value,
  unit,
  previous,
  change = 'percent',
  lowerIsBetter = false,
  hint,
  tight = false,
  icon,
  info,
  goodTone = 'green',
}: {
  label: string;
  value: number;
  unit?: string;
  /** 직전 기간 값 — 없으면 hint 를 보입니다. */
  previous?: number | null;
  change?: 'percent' | 'point';
  lowerIsBetter?: boolean;
  hint?: string;
  /** 숫자 자간을 좁힙니다(큰 숫자 · 금액) */
  tight?: boolean;
  /** 라벨 앞 작은 아이콘 */
  icon?: ReactNode;
  /** 라벨에 마우스를 올리면 보여 줄 설명 */
  info?: string;
  /** 좋아진 증감 색 — green(기본) 또는 메인 블루 */
  goodTone?: 'green' | 'blue';
}) {
  const delta =
    previous === undefined || previous === null
      ? null
      : changeText(value, previous, change, unit);
  const tone =
    !delta || delta.direction === 0
      ? 'text-ink-500'
      : delta.direction > 0 !== lowerIsBetter
        ? goodTone === 'blue'
          ? 'text-blue-600'
          : 'text-amber-600'
        : 'text-rose-600';
  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-[10px] bg-ink-50 px-3.5 py-3">
      {icon || info ? (
        <HoverTooltip message={info} className="min-w-0 self-start">
          <span
            className={`flex min-w-0 items-center gap-1 text-[12px] text-ink-700 ${
              info ? 'cursor-help' : ''
            }`}
          >
            {icon ? (
              <span className="shrink-0 text-ink-500 [&>svg]:h-3.5 [&>svg]:w-3.5">
                {icon}
              </span>
            ) : null}
            <span className="truncate">{label}</span>
          </span>
        </HoverTooltip>
      ) : (
        <span className="truncate text-[12px] text-ink-700">{label}</span>
      )}
      <span className="flex items-baseline gap-1">
        <span
          className={`text-[20px] leading-tight font-semibold text-ink-950 ${
            /* tabular-nums 는 숫자 폭을 고르게 벌려 넓어 보여, 좁힐 때는 뺍니다. */
            tight ? 'tracking-[-0.03em]' : 'tabular-nums'
          }`}
        >
          {formatCount(value)}
        </span>
        {unit ? (
          <span className="text-[13px] font-semibold text-ink-700">
            {unit}
          </span>
        ) : null}
      </span>
      <span className="truncate text-[12px]">
        {delta ? (
          <>
            <span className={`font-semibold ${tone}`}>{delta.text}</span>
            <span className="ml-1 text-ink-500">직전 대비</span>
          </>
        ) : (
          <span className="text-ink-500">{hint ?? ' '}</span>
        )}
      </span>
    </div>
  );
}

/** 데이터가 없을 때 */
function AnalyticsEmpty({
  children = '데이터가 없습니다.',
}: {
  children?: ReactNode;
}) {
  return (
    <p className="grid min-h-[80px] place-items-center text-[12px] text-ink-500">
      {children}
    </p>
  );
}

/** 차트 범례 */
function AnalyticsLegend({
  items,
}: {
  items: { label: string; className: string }[];
}) {
  return (
    <span className="inline-flex items-center gap-4 text-[12px] text-ink-700">
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-full ${item.className}`} />
          {item.label}
        </span>
      ))}
    </span>
  );
}

export {
  AnalyticsCard,
  AnalyticsEmpty,
  AnalyticsLegend,
  AnalyticsRow,
  StatTile,
};
