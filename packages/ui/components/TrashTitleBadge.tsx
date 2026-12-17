'use client';

import { Trash2 } from 'lucide-react';
import { Badge } from './Badge';

/**
 * 휴지통 보기 · 휴지통에 있는 항목의 상세에서 타이틀 바로 옆에 두는 회색 '휴지통' 배지입니다.
 * 디자인 시스템 규칙: 타이틀 글자는 바꾸지 않고(“OO / 휴지통” 금지) 이 배지만 붙입니다.
 * 목록으로 돌아가는 버튼은 타이틀 옆이 아니라 탭 아래 빨간 안내 띠(TrashViewNotice) 맨 오른쪽에 둡니다.
 */
function TrashTitleBadge() {
  return (
    <span className="ml-1 inline-flex items-center">
      <Badge tone="neutral" size="md">
        <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        휴지통
      </Badge>
    </span>
  );
}

export { TrashTitleBadge };
