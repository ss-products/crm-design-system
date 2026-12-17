/**
 * 엑셀 라이브러리(xlsx, 약 400KB)는 내려받기 · 올리기를 누를 때만 불러옵니다.
 * 목록 화면 첫 로딩을 가볍게 하려는 것입니다.
 */
export const loadXlsx = () => import('xlsx');
