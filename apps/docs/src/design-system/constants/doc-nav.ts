/**
 * 디자인 시스템 문서의 메뉴 구성입니다.
 * 새 공용 컴포넌트를 만들면 여기에 항목을 추가하고 docs/ 에 문서를 둔 뒤 registry 에 등록합니다.
 */
import {
  DOC_SCOPE_LABEL,
  doc,
  type DocGroup,
  type DocItem,
  type DocScope,
} from './doc-scope';

const DOC_GROUPS: DocGroup[] = [
  {
    title: '기초',
    scope: 'common',
    items: [
      doc(
        'rules',
        '화면 구성 규칙',
        '모든 화면이 지키는 공통 규칙',
        'layout rule 규칙',
      ),
      doc('color', '컬러', '메인 블루와 색의 뜻', 'color token palette'),
      doc('typography', '타이포그래피', '글자 크기·굵기', 'font semibold'),
      doc(
        'spacing',
        '간격 · 라운드 · 그림자',
        '여백과 모서리 값',
        'spacing radius shadow',
      ),
      doc('icon', '아이콘', 'lucide 아이콘 크기·색', 'icon lucide'),
      doc(
        'layer-motion',
        '레이어 · 모션 · 스크롤',
        'z-index 단계, 진입 효과, 스크롤 잠금',
        'z-index portal scroll lock motion 애니메이션',
        true,
      ),
      doc(
        'empty-state',
        '빈 상태',
        '데이터가 없을 때 보여 줄 모양',
        'empty 없음 빈 목록',
        true,
      ),
    ],
  },
  {
    title: '액션 · 표시',
    scope: 'common',
    items: [
      doc('button', 'Button', '버튼 종류와 크기', '버튼 button'),
      doc('badge', 'Badge', '상태·분류 배지', '배지 badge status'),
      doc(
        'row-actions',
        'RowIconActions',
        '행 수정·복제·삭제 아이콘',
        '행 액션 수정 복제 삭제',
      ),
      doc(
        'row-more-menu',
        'RowMoreMenu',
        '행 ⋮ 더보기 메뉴',
        '더보기 메뉴 more menu',
        true,
      ),
    ],
  },
  {
    title: '폼',
    scope: 'common',
    items: [
      doc('text-field', 'TextField', '입력칸·검색창', '입력 input search'),
      doc('select', 'Select', '선택 상자', '셀렉트 드롭다운 select'),
      doc(
        'dropdown-select',
        'DropdownSelect',
        '툴바·카드 안의 작은 선택 상자',
        'dropdown program 교육과정 선택',
        true,
      ),
      doc(
        'grouped-select',
        'GroupedMultiSelect',
        '묶음별 여러 개 선택',
        'grouped multi select 관심분야',
      ),
      doc('checkbox', 'Checkbox', '체크박스', 'checkbox'),
      doc('radio', 'Radio', '라디오 카드', 'radio'),
      doc(
        'radio-group',
        'RadioGroupField',
        '동그라미 + 글자 라디오 묶음',
        'radio group 라디오 묶음',
        true,
      ),
      doc('toggle', 'Toggle', '바로 바뀌는 켜기/끄기', 'switch toggle'),
      doc('multi-select', 'MultiSelect', '여러 개 선택', '다중 선택 담당자'),
      doc(
        'date-time',
        'DateField · TimeField',
        '날짜·시간 입력',
        '날짜 시간 달력 date time',
      ),
      doc('form-field', 'FormField', '라벨 + 입력 묶음', '라벨 필드 field'),
      doc(
        'uploader',
        'FileUploader · ImageUploader',
        '파일·이미지 올리기',
        '업로드 첨부 upload',
      ),
      doc('tabs', 'Tabs · FormTabs', '밑줄 탭', '탭 tabs'),
    ],
  },
  {
    title: '목록',
    scope: 'common',
    items: [
      doc(
        'list-layout',
        '목록 화면',
        '목록 화면의 전체 순서',
        '목록 테이블 일괄',
      ),
      doc(
        'page-header',
        'Header',
        '화면 맨 위 타이틀 줄',
        '타이틀 header 제목',
        true,
      ),
      doc(
        'list-page-shell',
        'ListPageShell',
        '목록 화면 틀',
        'list page shell',
      ),
      doc(
        'list-toolbar',
        'ListToolbar',
        '총 건수·검색 줄',
        '목록 컨트롤 toolbar',
      ),
      doc('list-summary-bar', 'ListSummaryBar', '목록 요약 줄', 'summary bar'),
      doc(
        'list-table',
        'ListTable',
        '표·빈 결과·스켈레톤',
        '표 테이블 list table',
      ),
      doc('pagination', 'Pagination', '페이지 번호', '페이지네이션 pagination'),
      doc(
        'page-size',
        'PageSizeSelector',
        'N개씩 보기',
        '페이지 크기 page size',
      ),
      doc(
        'column-filter',
        'ColumnFilter',
        '머리글 필터',
        '열 필터 column filter',
      ),
      doc(
        'filter-dropdown',
        'FilterDropdown',
        '필터 칩 드롭다운',
        '필터 칩 filter dropdown',
      ),
      doc(
        'filter-chips',
        'FilterChips',
        '여러 개를 함께 켜고 끄는 필터 칩',
        '칩 필터 다중 선택 filter chips',
        true,
      ),
      doc(
        'list-extras',
        'FilterReset · ViewModeSwitch',
        '필터 초기화, 카드/표 전환',
        '초기화 보기 전환 view mode reset',
        true,
      ),
      doc(
        'bulk-action-bar',
        'BulkActionBar',
        '선택 후 일괄 작업 줄',
        '일괄 작업 bulk action',
      ),
      doc(
        'floating-action-bar',
        'FloatingActionBar',
        '떠 있는 일괄 작업 바',
        '플로팅 floating action bar',
      ),
    ],
  },
  {
    title: '오버레이',
    scope: 'common',
    items: [
      doc(
        'modal',
        'Modal · Confirm',
        '모달과 확인 창',
        '모달 다이얼로그 confirm',
      ),
      doc(
        'overlay-extras',
        '엑셀 · 일괄 변경 · 미리보기',
        '자주 쓰는 공용 모달 모음',
        'excel 다운로드 일괄 변경 미리보기 lightbox popover',
        true,
      ),
      doc(
        'save-feedback',
        'SavingOverlay · SaveComplete',
        '저장 중·완료',
        '저장 overlay complete',
      ),
      doc(
        'panel',
        'ContentPanel · DetailCard',
        '패널·상세 카드',
        '패널 카드 detail card',
      ),
      doc(
        'hover-tooltip',
        'HoverTooltip',
        '마우스를 올리면 뜨는 설명',
        '툴팁 tooltip',
      ),
    ],
  },
  {
    title: '피드백',
    scope: 'common',
    items: [
      doc(
        'toast',
        'Toast',
        '작업 결과 알림',
        '토스트 알림 toast showGlobalToast',
      ),
      doc('warning-banner', 'WarningBanner', '주의 안내 띠', '경고 warning'),
      doc('info-banner', 'InfoBanner', '정보 안내 띠', '안내 info banner'),
      doc(
        'skeleton',
        'Skeleton · Spinner',
        '불러오는 중 표시',
        '로딩 스켈레톤 spinner',
      ),
      doc(
        'loading-screen',
        '로딩 화면',
        '앱 첫 로딩·목록 이동 중 화면',
        'app loading logo shine 로고 반사광',
        true,
      ),
    ],
  },
  {
    title: '분석 · AI · 가이드',
    scope: 'common',
    items: [
      doc(
        'analytics',
        '분석 컴포넌트',
        '지표 타일, 추이 차트, 막대 목록',
        'analytics stat chart 차트 대시보드',
        true,
      ),
      doc(
        'ai-suggest',
        'AI 추천 카드',
        'AI 아이콘과 추천 카드',
        'ai 추천 AiIcon AiSuggestCard',
      ),
      doc(
        'ai-extras',
        'AI 표시 모음',
        'AI 상태 버튼, AI 입력 테두리·말풍선',
        'ai status gradient bubble chip',
        true,
      ),
      doc(
        'guide-bubble',
        '가이드 말풍선',
        '새 기능 안내, 단계 가이드',
        'spotlight whats new 가이드 말풍선 전구',
        true,
      ),
    ],
  },
  {
    title: '기록 · 상세',
    scope: 'common',
    items: [
      doc(
        'expandable-list',
        'ExpandableListItem',
        '펼치는 기록 행',
        '펼침 아코디언 expandable',
      ),
      doc(
        'segmented-filter',
        'SegmentedFilter · Sort',
        '칩 필터·정렬',
        '칩 필터 정렬 segmented',
      ),
    ],
  },
  {
    title: '휴지통 · 상태',
    scope: 'common',
    items: [
      doc(
        'trash-view',
        'TrashTabButton · Notice',
        '휴지통 탭과 안내 띠',
        '휴지통 trash',
      ),
      doc(
        'trash-title-badge',
        'TrashTitleBadge',
        '타이틀 옆 휴지통 배지',
        '휴지통 배지',
      ),
      doc(
        'archived-edit-notice',
        'ArchivedEditNotice',
        '휴지통 항목 수정 불가 안내',
        '수정 불가 archived',
      ),
    ],
  },
];

const DOC_ITEMS: DocItem[] = DOC_GROUPS.flatMap((group) => group.items);

const DESIGN_SYSTEM_VERSION = 'v1.0.0';

export { DESIGN_SYSTEM_VERSION, DOC_GROUPS, DOC_ITEMS, DOC_SCOPE_LABEL };
export type { DocGroup, DocItem, DocScope };
