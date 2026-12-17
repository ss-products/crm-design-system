/**
 * 필수 항목 표시 — 라벨 뒤에 붙는 빨간 "*" 입니다.
 * 화면 읽기 프로그램에는 "필수"로 읽힙니다.
 * 라벨과의 간격(1px)은 globals.css 의 .required-mark 가 정하며, flex 부모의 gap 은 상쇄합니다.
 */
export function RequiredMark() {
  return (
    <>
      <span aria-hidden="true" className="required-mark text-rose-500">
        *
      </span>
      <span className="sr-only">(필수)</span>
    </>
  );
}
