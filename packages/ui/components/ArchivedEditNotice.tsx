'use client';

import { Trash2 } from 'lucide-react';
import { Button } from './Button';

/**
 * 휴지통에 있는 항목을 수정 주소로 열었을 때 양식 대신 보여 주는 안내(디자인 시스템 규칙: 휴지통 항목은 편집 · 수정 불가).
 * 다른 메뉴도 같은 상황이면 이 컴포넌트를 씁니다.
 */
export function ArchivedEditNotice({
  label,
  primary,
  secondary,
}: {
  /** 항목 이름(예: 교육과정, 수강 후기) */
  label: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <main className="fixed inset-x-0 top-[var(--app-top)] bottom-0 grid place-items-center bg-white px-6">
      <div className="flex max-w-[420px] flex-col items-center gap-3 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-rose-50 text-rose-500">
          <Trash2 className="h-6 w-6" strokeWidth={1.75} aria-hidden />
        </span>
        <p className="text-[16px] font-semibold text-ink-950">
          휴지통에 있는 {label}은 수정할 수 없어요.
        </p>
        <p className="text-[13px] leading-[1.6] text-ink-700">
          휴지통에서 복원한 뒤 수정해 주세요.
        </p>
        <div className="mt-2 flex items-center gap-2">
          {secondary ? (
            <Button variant="secondary" size="md" href={secondary.href}>
              {secondary.label}
            </Button>
          ) : null}
          <Button size="md" href={primary.href}>
            {primary.label}
          </Button>
        </div>
      </div>
    </main>
  );
}
