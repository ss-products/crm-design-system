'use client';

import { useId, useState } from 'react';
import { AnalyticsEmpty } from './AnalyticsCard';
import { formatCount } from './analytics-utils';

const WIDTH = 960;
const HEIGHT = 260;
const PAD = { top: 16, right: 16, bottom: 28, left: 32 };

/** 특정 날에 긋는 세로 점선(광고 시작 · 모집 마감 등) */
export type LineMarker = { index: number; label: string; color: string };

export type LineSeries = {
  name: string;
  /** 선 · 채움 색(16진수) — 홈 차트와 같은 #3b82f6 · #f59e0b */
  color: string;
  values: number[];
};

/**
 * 추이 선 차트 — 홈 "신규 가입자 한달 추이" 와 같은 모양.
 * 옅은 그라데이션 채움 · 가는 눈금선 · 마우스를 올리면 세로 점선과 흰 툴팁.
 */
function AnalyticsLineChart({
  labels,
  titles,
  series,
  labelEvery = 1,
  unit = '개',
  compact = false,
  markers = [],
}: {
  /** 아래 축 이름 */
  labels: string[];
  /** 툴팁 제목(없으면 labels) */
  titles?: string[];
  series: LineSeries[];
  labelEvery?: number;
  unit?: string;
  /** 얇은 선 · 작은 점 · 작은 축 글자(넓은 화면에서 차트가 커 보일 때) */
  compact?: boolean;
  /** 세로 점선 표시 — 마우스를 올리면 툴팁에 이름이 함께 뜹니다. */
  markers?: LineMarker[];
}) {
  const axisFont = compact ? 6.5 : 10;
  const dateFont = compact ? 6.5 : 11;
  const lineWidth = compact ? 1.25 : 2;
  const dot = compact ? 1.5 : 2.5;
  const dotHover = compact ? 2.75 : 4;
  const id = useId().replace(/:/g, '');
  const [hover, setHover] = useState<number | null>(null);
  const count = labels.length;
  const max = Math.max(4, ...series.flatMap((item) => item.values));
  if (!count || !series.some((item) => item.values.some(Boolean)))
    return <AnalyticsEmpty />;

  const innerW = WIDTH - PAD.left - PAD.right;
  const innerH = HEIGHT - PAD.top - PAD.bottom;
  const stepX = count > 1 ? innerW / (count - 1) : 0;
  const x = (index: number) =>
    PAD.left + (count > 1 ? index * stepX : innerW / 2);
  const y = (value: number) => PAD.top + innerH - (value / max) * innerH;
  const line = (values: number[]) =>
    values.map((value, i) => `${i ? 'L' : 'M'}${x(i)},${y(value)}`).join(' ');
  const area = (values: number[]) =>
    `${line(values)} L${x(count - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  const ticks = Array.from({ length: 5 }, (_, i) => Math.round((max / 4) * i));

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-auto w-full"
        role="img"
        onMouseLeave={() => setHover(null)}
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const relative =
            ((event.clientX - rect.left) / rect.width) * WIDTH - PAD.left;
          setHover(
            stepX
              ? Math.max(0, Math.min(count - 1, Math.round(relative / stepX)))
              : 0,
          );
        }}
      >
        <defs>
          {series.map((item, index) => (
            <linearGradient
              key={item.name}
              id={`${id}-fill-${index}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={item.color} stopOpacity={0.16} />
              <stop offset="100%" stopColor={item.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={PAD.left}
              x2={WIDTH - PAD.right}
              y1={y(tick)}
              y2={y(tick)}
              stroke="#f0f1f3"
            />
            <text x={4} y={y(tick) + 2} fontSize={axisFont} fill="#9ca3af">
              {tick}
            </text>
          </g>
        ))}
        {series.map((item, index) => (
          <path
            key={`a-${item.name}`}
            d={area(item.values)}
            fill={`url(#${id}-fill-${index})`}
          />
        ))}
        {series.map((item) => (
          <path
            key={`l-${item.name}`}
            d={line(item.values)}
            fill="none"
            stroke={item.color}
            strokeWidth={lineWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
        {count <= 40
          ? series.map((item) =>
              item.values.map((value, i) => (
                <circle
                  key={`${item.name}-${i}`}
                  cx={x(i)}
                  cy={y(value)}
                  r={i === hover ? dotHover : dot}
                  fill={item.color}
                />
              )),
            )
          : null}
        {labels.map((label, i) =>
          i % labelEvery === 0 ? (
            <text
              key={`${label}-${i}`}
              x={x(i)}
              y={HEIGHT - 8}
              fontSize={dateFont}
              fill="#9ca3af"
              textAnchor="middle"
            >
              {label}
            </text>
          ) : null,
        )}
        {markers.map((marker) =>
          marker.index >= 0 && marker.index < count ? (
            <g key={`${marker.label}-${marker.index}`}>
              <line
                x1={x(marker.index)}
                x2={x(marker.index)}
                y1={PAD.top}
                y2={PAD.top + innerH}
                stroke={marker.color}
                strokeWidth={1}
                strokeDasharray="4,3"
                opacity={0.7}
              />
              <circle
                cx={x(marker.index)}
                cy={PAD.top}
                r={compact ? 2 : 3}
                fill={marker.color}
              />
            </g>
          ) : null,
        )}
        {hover !== null ? (
          <line
            x1={x(hover)}
            x2={x(hover)}
            y1={PAD.top}
            y2={PAD.top + innerH}
            stroke="#d1d5db"
            strokeDasharray="3,3"
          />
        ) : null}
      </svg>
      {hover !== null ? (
        <div
          className={`pointer-events-none absolute top-2 rounded-[8px] border border-ink-300 bg-white px-3 py-2 text-[11px] whitespace-nowrap shadow-md ${
            hover > count * 0.7
              ? '-translate-x-full'
              : hover < count * 0.3
                ? ''
                : '-translate-x-1/2'
          }`}
          style={{ left: `${(x(hover) / WIDTH) * 100}%` }}
        >
          <p className="mb-1 font-semibold text-ink-900">
            {titles?.[hover] ?? labels[hover]}
          </p>
          {markers
            .filter((marker) => marker.index === hover)
            .map((marker) => (
              <p
                key={marker.label}
                className="font-semibold"
                style={{ color: marker.color }}
              >
                ┆ {marker.label}
              </p>
            ))}
          {series.map((item) => (
            <p key={item.name} style={{ color: item.color }}>
              {item.name} {formatCount(item.values[hover] ?? 0)}
              {unit}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export { AnalyticsLineChart };
