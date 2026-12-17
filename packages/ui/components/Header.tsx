import type { ReactNode } from 'react';

type HeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  right?: ReactNode;
  /** 제목 바로 우측에 붙는 요소 (분석 버튼 등) */
  titleRight?: ReactNode;
  /** 제목 바로 좌측에 붙는 상위 메뉴 아이콘 */
  titleIcon?: ReactNode;
  /** 화면별 제목 서체 조정이 필요한 경우에만 사용합니다. */
  titleClassName?: string;
  /** 화면별 헤더 여백을 조정해야 하는 경우에만 사용합니다. */
  className?: string;
};

export function Header({
  title,
  description,
  eyebrow,
  right,
  titleRight,
  titleIcon,
  titleClassName = 'text-h4-b',
  className = '',
}: HeaderProps) {
  return (
    <header className={`px-10 pt-5 pb-4 ${className}`.trim()}>
      {eyebrow ? (
        <p className="text-b4-m tracking-[0.2em] text-ink-500 uppercase">
          {eyebrow}
        </p>
      ) : null}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {titleIcon}
          <h1 className={`${titleClassName} text-ink-950`}>{title}</h1>
          {titleRight}
        </div>
        {right ? <div className="flex items-center gap-2">{right}</div> : null}
      </div>
      {description ? (
        <p className="text-b3-r text-ink-700">{description}</p>
      ) : null}
    </header>
  );
}
