'use client';

import { useState } from 'react';
import { AnalyticsEmpty } from './AnalyticsCard';
import { formatCount, percentOf } from './analytics-utils';

export type BarItem = {
  label: string;
  count: number;
  /** 직전 기간 값 — 주면 막대 뒤에 회색으로 겹쳐 보입니다. */
  previous?: number | null;
  /** 이름 아래 작은 설명 */
  hint?: string;
};

/**
 * 가로 막대 목록 — 홈의 "신규 가입자 분석" 과 같은 얇은 막대입니다.
 * 색은 tone(Tailwind 클래스 그대로)으로 정하고, 직전 기간은 회색 막대로 겹칩니다.
 */
function BarList({
  items,
  total,
  unit = '건',
  tone = 'bg-blue-500',
  labelWidth = 'w-[88px]',
}: {
  items: BarItem[];
  total: number;
  unit?: string;
  tone?: string;
  /** 이름 칸 너비 — Tailwind 클래스 그대로 */
  labelWidth?: string;
}) {
  if (!items.length || !total) return <AnalyticsEmpty />;
  const max = Math.max(
    1,
    ...items.map((item) => Math.max(item.count, item.previous ?? 0)),
  );
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-3">
          <span className={`${labelWidth} flex shrink-0 flex-col`}>
            <span
              className="truncate text-[12px] font-medium text-ink-800"
              title={item.label}
            >
              {item.label}
            </span>
            {item.hint ? (
              <span className="truncate text-[11px] text-ink-500">
                {item.hint}
              </span>
            ) : null}
          </span>
          <span className="relative h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-ink-100">
            {item.previous ? (
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-ink-400"
                style={{ width: `${(item.previous / max) * 100}%` }}
              />
            ) : null}
            <span
              className={`absolute inset-y-0 left-0 rounded-full ${tone}`}
              style={{ width: `${(item.count / max) * 100}%` }}
            />
          </span>
          <span className="w-[72px] shrink-0 text-right text-[12px] text-ink-700 tabular-nums">
            <span className="font-semibold text-ink-950">
              {formatCount(item.count)}
            </span>
            {unit} · {percentOf(item.count, total)}%
          </span>
        </li>
      ))}
    </ul>
  );
}

export type ColumnPoint = {
  label: string;
  title: string;
  /** 시리즈 순서대로 쌓는 값 */
  values: number[];
};

/**
 * 세로 막대 — 홈 통계 칸의 막대 차트와 같은 모양(요일 · 시간대 분포).
 * 가장 높은 칸은 진하게, 아래 이름은 검은 알약으로 표시하고 마우스를 올리면 숫자가 뜹니다.
 */
function ColumnChart({
  points,
  series,
  height = 120,
  labelEvery = 1,
}: {
  points: ColumnPoint[];
  series: { name: string; className: string; mutedClassName: string }[];
  height?: number;
  /** 아래 이름을 몇 칸마다 보일지 */
  labelEvery?: number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const totals = points.map((point) =>
    point.values.reduce((sum, value) => sum + value, 0),
  );
  const max = Math.max(0, ...totals);
  if (!max) return <AnalyticsEmpty />;
  const peak = totals.indexOf(max);

  return (
    <div className="flex items-end gap-1">
      {points.map((point, index) => {
        const strong = index === peak || index === hover;
        const heightPercent = totals[index]
          ? Math.max(8, (totals[index] / max) * 100)
          : 4;
        return (
          <div
            key={`${point.label}-${index}`}
            className="relative flex min-w-0 flex-1 flex-col items-center gap-1.5"
            onMouseEnter={() => setHover(index)}
            onMouseLeave={() => setHover(null)}
          >
            {index === hover ? (
              <span
                className={`pointer-events-none absolute -top-7 z-10 rounded-md bg-ink-950 px-1.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white ${
                  index > points.length * 0.7
                    ? 'right-0'
                    : index < points.length * 0.3
                      ? 'left-0'
                      : ''
                }`}
              >
                {point.title}
                {point.values.map((value, seriesIndex) => (
                  <span
                    key={series[seriesIndex]?.name}
                    className="ml-1.5 font-medium"
                  >
                    {series[seriesIndex]?.name} {formatCount(value)}
                  </span>
                ))}
              </span>
            ) : null}
            <span className="flex w-full items-end" style={{ height }}>
              <span
                className="flex w-full flex-col-reverse overflow-hidden rounded-[5px]"
                style={{ height: `${heightPercent}%` }}
              >
                {totals[index] ? (
                  point.values.map((value, seriesIndex) => (
                    <span
                      key={series[seriesIndex]?.name ?? seriesIndex}
                      className={`block w-full transition-colors ${
                        strong
                          ? series[seriesIndex]?.className
                          : series[seriesIndex]?.mutedClassName
                      }`}
                      style={{ height: `${(value / totals[index]) * 100}%` }}
                    />
                  ))
                ) : (
                  <span className="block h-full w-full bg-ink-100" />
                )}
              </span>
            </span>
            {/* 이름 줄은 높이를 고정해 빈 칸이 있어도 모든 막대 · 글자가 같은 선에 놓입니다.
                촘촘한 차트(labelEvery > 1)는 정해진 칸에만 이름을 두고 강조 알약은 쓰지 않습니다. */}
            <span
              className={`block h-4 w-full rounded-full text-center text-[10.5px] leading-4 whitespace-nowrap tabular-nums ${
                labelEvery > 1 ? 'overflow-visible' : 'truncate'
              } ${
                index === peak && labelEvery === 1
                  ? 'bg-ink-950 font-semibold text-white'
                  : 'text-ink-500'
              }`}
            >
              {index % labelEvery === 0 || (index === peak && labelEvery === 1)
                ? point.label
                : '\u00a0'}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export { BarList, ColumnChart };
