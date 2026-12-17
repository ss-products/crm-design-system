/** 디자인 시스템 문서의 큰 묶음 — 공용(다른 서비스로 가져감) / CRM 전용 */
export type DocScope = 'common' | 'crm';

export const DOC_SCOPE_LABEL: Record<
  DocScope,
  { title: string; description: string }
> = {
  common: {
    title: '공용 디자인 시스템',
    description:
      '색·글자·간격 같은 디자인 값과, 업무 내용과 상관없이 어느 서비스에서나 같은 모양으로 쓰는 컴포넌트입니다. 다른 서비스로 가져가는 부분입니다.',
  },
  crm: {
    title: 'CRM 전용',
    description:
      '교육과정 · 지원자 · 문자처럼 CRM 업무 데이터에 맞춘 화면 조각입니다. 다른 서비스로 가져가지 않고, 모양만 공용 규칙을 따릅니다.',
  },
};

export type DocItem = {
  slug: string;
  label: string;
  /** 첫 화면 목록에 보이는 한 줄 설명 */
  summary: string;
  /** 문서 검색에 함께 걸리도록 하는 보조 키워드 */
  keywords?: string;
  /** 이번 버전에 새로 추가된 문서 */
  isNew?: boolean;
};

export type DocGroup = {
  title: string;
  /** common: 다른 서비스로 가져가는 공용 디자인 시스템 · crm: 이 서비스 업무 화면 전용 */
  scope: DocScope;
  items: DocItem[];
};

export const doc = (
  slug: string,
  label: string,
  summary: string,
  keywords = '',
  isNew = false,
): DocItem => ({ slug, label, summary, keywords, isNew });
