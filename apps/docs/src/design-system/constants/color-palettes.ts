/**
 * 디자인 시스템 컬러 문서의 단계별 팔레트입니다.
 * Tailwind 는 클래스 이름을 글자 그대로 찾아 만들므로, 단계마다 클래스를 통째로 적어 둡니다.
 * usage 는 실제 화면에서 그 단계를 쓰는 자리입니다(코드 사용 빈도 기준).
 */
type ColorStep = {
  step: string;
  className: string;
  /** 이 단계를 쓰는 자리. 없으면 거의 쓰지 않는 단계입니다. */
  usage?: string;
  /** 단계 위 글자를 흰색으로 둘지(진한 단계) */
  isDark?: boolean;
  /** 직접 지정한 색값(ink 처럼 우리가 정한 토큰) */
  hex?: string;
};

type ColorFamily = {
  key: string;
  name: string;
  description: string;
  /** 클래스 접두어 안내 — 예: bg-blue-500 · text-blue-600 */
  token: string;
  steps: ColorStep[];
};

const INK_FAMILY: ColorFamily = {
  key: 'ink',
  name: 'Gray (ink)',
  description:
    '차갑고 밝은 중성색입니다. 500 은 텍스트 금지(2.63:1), 600 부터 컨트롤 경계, 700 부터 텍스트입니다.',
  token: 'ink-*  (bg-ink-100 · text-ink-900)',
  steps: [
    {
      step: '0',
      className: 'bg-ink-0',
      hex: '#FFFFFF',
      usage: '카드 · 표 바탕',
    },
    {
      step: '25',
      className: 'bg-ink-25',
      hex: '#FDFDFE',
      usage: '본문 영역 면',
    },
    {
      step: '50',
      className: 'bg-ink-50',
      hex: '#F9F9FB',
      usage: '가장 옅은 면',
    },
    {
      step: '100',
      className: 'bg-ink-100',
      hex: '#F6F7F9',
      usage: '섹션 배경',
    },
    {
      step: '200',
      className: 'bg-ink-200',
      hex: '#F1F3F6',
      usage: '중성 칩 · 채움 인풋',
    },
    {
      step: '300',
      className: 'bg-ink-300',
      hex: '#E4E7EB',
      usage: '카드 · 버튼 테두리',
    },
    {
      step: '400',
      className: 'bg-ink-400',
      hex: '#D5D7DC',
      usage: '강조 구분선',
    },
    {
      step: '500',
      className: 'bg-ink-500',
      hex: '#9BA1AC',
      usage: 'placeholder · 장식 아이콘',
    },
    {
      step: '600',
      className: 'bg-ink-600',
      hex: '#878D99',
      usage: '컨트롤 경계 최솟값',
      isDark: true,
    },
    {
      step: '700',
      className: 'bg-ink-700',
      hex: '#6C727F',
      usage: '가장 약한 텍스트',
      isDark: true,
    },
    {
      step: '800',
      className: 'bg-ink-800',
      hex: '#5B626F',
      usage: '보조 텍스트',
      isDark: true,
    },
    {
      step: '900',
      className: 'bg-ink-900',
      hex: '#40454F',
      usage: '본문',
      isDark: true,
    },
    {
      step: '950',
      className: 'bg-ink-950',
      hex: '#16181D',
      usage: '제목',
      isDark: true,
    },
  ],
};

const COLOR_FAMILIES: ColorFamily[] = [
  INK_FAMILY,
  {
    key: 'blue',
    name: 'Blue — 브랜드 · 성공',
    description: '주요 행동, 활성 탭, 공개 상태, 저장 완료에 씁니다.',
    token: 'blue-*',
    steps: [
      {
        step: '50',
        className: 'bg-blue-50',
        usage: '공개 배지 · 안내 띠 · 선택 행 면',
      },
      { step: '100', className: 'bg-blue-100', usage: '선택 칩 면' },
      { step: '200', className: 'bg-blue-200', usage: '옅은 테두리' },
      { step: '300', className: 'bg-blue-300' },
      { step: '400', className: 'bg-blue-400', usage: '입력 포커스 테두리' },
      {
        step: '500',
        className: 'bg-blue-500',
        usage: '주요 버튼 · 활성 탭 밑줄',
        isDark: true,
      },
      {
        step: '600',
        className: 'bg-blue-600',
        usage: '버튼 hover · 링크 글자',
        isDark: true,
      },
      {
        step: '700',
        className: 'bg-blue-700',
        usage: '옅은 면 위 강조 글자',
        isDark: true,
      },
      { step: '800', className: 'bg-blue-800', isDark: true },
      { step: '900', className: 'bg-blue-900', isDark: true },
      { step: '950', className: 'bg-blue-950', isDark: true },
    ],
  },
  {
    key: 'rose',
    name: 'Rose — 주의 · 위험 · 휴지통 · 오류 · 이탈',
    description:
      '주의 안내 띠, 오류 입력, 필수 표시, 위험 버튼, 휴지통, 오류 토스트, 탈락 같은 이탈 상태에 씁니다. 세기는 옅은 면(주의)과 진한 글자·버튼(위험)으로 나눕니다.',
    token: 'rose-*',
    steps: [
      {
        step: '50',
        className: 'bg-rose-50',
        usage: '휴지통 안내 띠 · 주의 면 · 이탈 배지 면',
      },
      { step: '100', className: 'bg-rose-100', usage: '안내 띠 테두리' },
      {
        step: '200',
        className: 'bg-rose-200',
        usage: '오류 입력 테두리(옅게)',
      },
      { step: '300', className: 'bg-rose-300' },
      { step: '400', className: 'bg-rose-400', usage: '오류 입력 테두리' },
      {
        step: '500',
        className: 'bg-rose-500',
        usage: '필수 표시 · 위험 버튼 · 휴지통 탭 · 오류 토스트',
        isDark: true,
      },
      {
        step: '600',
        className: 'bg-rose-600',
        usage: '위험 버튼 hover · 오류 글자',
        isDark: true,
      },
      {
        step: '700',
        className: 'bg-rose-700',
        usage: '옅은 면 위 경고 글자',
        isDark: true,
      },
      { step: '800', className: 'bg-rose-800', isDark: true },
      { step: '900', className: 'bg-rose-900', isDark: true },
      { step: '950', className: 'bg-rose-950', isDark: true },
    ],
  },
  {
    key: 'amber',
    name: 'Amber — 확인 필요 · 예정 · 초안',
    description:
      '지금 확인해야 할 것(미지정 카테고리, 중복 질문)과 아직 열리지 않은 것(게시 예정, 초안)에 씁니다. 차트의 두 번째 선 색이기도 합니다.',
    token: 'amber-*',
    steps: [
      {
        step: '50',
        className: 'bg-amber-50',
        usage: '미지정 · 확인 필요 · 예정 면',
      },
      { step: '100', className: 'bg-amber-100', usage: '강조 면' },
      { step: '200', className: 'bg-amber-200', usage: '옅은 테두리' },
      { step: '300', className: 'bg-amber-300' },
      { step: '400', className: 'bg-amber-400' },
      {
        step: '500',
        className: 'bg-amber-500',
        usage: '경고 아이콘',
        isDark: true,
      },
      {
        step: '600',
        className: 'bg-amber-600',
        usage: '경고 글자',
        isDark: true,
      },
      {
        step: '700',
        className: 'bg-amber-700',
        usage: '옅은 면 위 글자',
        isDark: true,
      },
      {
        step: '800',
        className: 'bg-amber-800',
        usage: '진한 안내 글자',
        isDark: true,
      },
      { step: '900', className: 'bg-amber-900', isDark: true },
      { step: '950', className: 'bg-amber-950', isDark: true },
    ],
  },
  {
    key: 'violet',
    name: 'Violet — AI',
    description:
      'AI 추천 카드 · AI 아이콘처럼 AI 가 만든 것을 구분할 때만 씁니다.',
    token: 'violet-*',
    steps: [
      { step: '50', className: 'bg-violet-50', usage: 'AI 추천 카드 면' },
      { step: '100', className: 'bg-violet-100', usage: '옅은 테두리' },
      { step: '200', className: 'bg-violet-200' },
      { step: '300', className: 'bg-violet-300', usage: 'AI 포커스 링' },
      { step: '400', className: 'bg-violet-400' },
      {
        step: '500',
        className: 'bg-violet-500',
        usage: 'AI 아이콘',
        isDark: true,
      },
      {
        step: '600',
        className: 'bg-violet-600',
        usage: 'AI 글자',
        isDark: true,
      },
      {
        step: '700',
        className: 'bg-violet-700',
        usage: '옅은 면 위 글자',
        isDark: true,
      },
      { step: '800', className: 'bg-violet-800', isDark: true },
      { step: '900', className: 'bg-violet-900', isDark: true },
      { step: '950', className: 'bg-violet-950', isDark: true },
    ],
  },
];

export { COLOR_FAMILIES };
export type { ColorFamily, ColorStep };
