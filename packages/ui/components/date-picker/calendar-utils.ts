/** 커스텀 캘린더가 쓰는 날짜 유틸 (모두 로컬 타임존 기준, 값 형식은 YYYY-MM-DD) */

export const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'];

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** 'YYYY-MM-DD' → Date. 형식이 어긋나거나 실제로 없는 날짜면 null */
export function parseIsoDate(value: string): Date | null {
  if (!ISO_DATE_PATTERN.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

/** 화면 표시용 (2026.08.25) */
export function formatDisplayDate(value: string): string {
  return ISO_DATE_PATTERN.test(value) ? value.replace(/-/g, '.') : value;
}

/** 사용자가 직접 입력한 문자열을 YYYY-MM-DD 로 정규화합니다. (2026.8.5 / 20260805 등 허용) */
export function normalizeTypedDate(input: string): string | null {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 8) {
    const candidate = `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`;
    return parseIsoDate(candidate) ? candidate : null;
  }
  const parts = input.split(/[^0-9]+/).filter(Boolean);
  if (parts.length !== 3) return null;
  const [year, month, day] = parts;
  if (year.length !== 4) return null;
  const candidate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  return parseIsoDate(candidate) ? candidate : null;
}

export type CalendarCell = {
  date: Date;
  iso: string;
  isCurrentMonth: boolean;
};

/** 해당 월이 포함된 6주(42칸) 그리드를 만듭니다. */
export function buildMonthGrid(year: number, month: number): CalendarCell[] {
  const first = new Date(year, month, 1);
  const start = new Date(year, month, 1 - first.getDay());
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(
      start.getFullYear(),
      start.getMonth(),
      start.getDate() + index,
    );
    return {
      date,
      iso: toIsoDate(date),
      isCurrentMonth: date.getMonth() === month,
    };
  });
}

export function isOutOfRange(iso: string, min?: string, max?: string): boolean {
  if (min && ISO_DATE_PATTERN.test(min) && iso < min) return true;
  if (max && ISO_DATE_PATTERN.test(max) && iso > max) return true;
  return false;
}
