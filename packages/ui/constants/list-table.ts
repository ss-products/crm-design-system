/**
 * 목록 테이블(배너·팝업·수강 후기)이 공통으로 쓰는 셀 스타일입니다.
 * 헤더와 본문의 좌우 패딩(px-4)을 같게 맞춰 열이 정확히 겹치도록 합니다.
 */
const LIST_HEADER_CELL_CLASS =
  'h-[42px] px-4 pt-0.5 text-left text-[13px] font-medium whitespace-nowrap text-ink-700';
const LIST_BODY_CELL_CLASS = 'px-4 py-3 align-middle';
/** 머리글 아래 선 — 머리글과 본문을 나누는 선이라 행 구분선보다 한 단계 진합니다. */
const LIST_HEAD_BORDER_CLASS = 'border-b border-[#f0f1f3]';
/** 행 구분선 — 목록 전체가 같은 아주 연한 회색 선을 씁니다. */
const LIST_ROW_BORDER_CLASS = 'border-b border-[#f5f6f8]';

/** 행 hover — 아주 옅은 회색으로, 선택·펼침 상태와 구분됩니다. */
const LIST_ROW_HOVER_CLASS = 'hover:bg-[#fafbfc]';

/** 가로 스크롤 영역 — 끝에서 더 밀어도 브라우저 뒤로 가기가 걸리지 않게 가둡니다. */
const LIST_SCROLL_X_CLASS =
  'overflow-x-auto overscroll-x-contain [overscroll-behavior-x:contain]';

/** 가로 스크롤에도 왼쪽에 붙어 있는 머리 칸 — left 값은 쓰는 쪽에서 더합니다. */
const LIST_STICKY_HEADER_CELL_CLASS =
  'sticky top-0 z-20 h-[42px] bg-white px-4 pt-0.5 text-left text-[13px] font-medium whitespace-nowrap text-ink-700';

/** 가로 스크롤에도 왼쪽에 붙어 있는 본문 칸 — 행 배경을 물려받습니다. */
const LIST_STICKY_BODY_CELL_CLASS =
  'sticky z-10 bg-inherit px-4 py-3 align-middle';

export {
  LIST_BODY_CELL_CLASS,
  LIST_HEAD_BORDER_CLASS,
  LIST_HEADER_CELL_CLASS,
  LIST_ROW_BORDER_CLASS,
  LIST_ROW_HOVER_CLASS,
  LIST_SCROLL_X_CLASS,
  LIST_STICKY_BODY_CELL_CLASS,
  LIST_STICKY_HEADER_CELL_CLASS,
};
