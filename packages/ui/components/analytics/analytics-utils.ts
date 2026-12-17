/** 분석 화면 공용 계산 · 표기 */

export type Bucket = { label: string; count: number };

export const formatCount = (value: number) =>
  Number.isInteger(value)
    ? value.toLocaleString('ko-KR')
    : value.toLocaleString('ko-KR', { maximumFractionDigits: 1 });

export const percentOf = (count: number, total: number) =>
  total ? Math.round((count / total) * 100) : 0;

/**
 * 직전 기간 대비 증감 — 홈 화면처럼 "▲ 12%" 로 보여 줍니다.
 * point 는 차이 그대로(퍼센트 단위면 %p), percent 는 증감률입니다.
 */
export function changeText(
  value: number,
  previous: number,
  mode: 'percent' | 'point',
  unit?: string,
): { text: string; direction: number } {
  const diff = Math.round((value - previous) * 10) / 10;
  const direction = Math.sign(diff);
  if (!direction) return { text: '변화 없음', direction: 0 };
  const arrow = diff > 0 ? '▲' : '▼';
  if (mode === 'point')
    return {
      text: `${arrow} ${formatCount(Math.abs(diff))}${unit === '%' ? '%p' : (unit ?? '')}`,
      direction,
    };
  if (!previous)
    return { text: `▲ ${formatCount(value)}${unit ?? ''}`, direction };
  return {
    text: `${arrow} ${Math.round((Math.abs(diff) / previous) * 100)}%`,
    direction,
  };
}

/** 값별 건수를 세어 많은 순으로 정렬합니다. limit 을 주면 나머지는 '기타'로 묶습니다. */
export function tally(values: string[], limit?: number): Bucket[] {
  const counts = new Map<string, number>();
  values.forEach((value) => {
    const key = value?.trim() || '미지정';
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  const sorted = [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((left, right) => right.count - left.count);
  if (!limit || sorted.length <= limit) return sorted;
  const head = sorted.slice(0, limit);
  const restCount = sorted
    .slice(limit)
    .reduce((sum, item) => sum + item.count, 0);
  return restCount ? [...head, { label: '기타', count: restCount }] : head;
}
