'use client';

import { DocHeader, DocSection, RuleList } from '../DocPage';

/** 모든 운영 화면이 따르는 공통 규칙입니다. 새 화면·수정 작업은 이 문서를 기준으로 합니다. */
export function RulesDoc() {
  return (
    <>
      <DocHeader
        title="화면 구성 규칙"
        description="같은 상황에는 같은 컴포넌트를 씁니다. 새로 만들기 전에 이 문서에 있는지 먼저 찾고, 없으면 packages/ui 에 만든 뒤 여기에 등록합니다."
      />

      <DocSection
        title="레이아웃"
        description="사이드바를 뺀 콘텐츠 영역은 상단 타이틀 · 탭 · 내용으로 나눕니다."
      >
        <RuleList
          items={[
            '타이틀·탭·내용의 좌우 여백은 32px 로 같게 둡니다.',
            '탭 줄과 그 기준선은 콘텐츠 영역 끝까지 이어 붙입니다. 탭 라벨은 타이틀과 같은 선에서 시작합니다.',
            '목록 화면은 타이틀(Header) → 유형 탭(ListTabsPanel) → 목록 컨트롤(총 건수·정렬·필터 / 검색·페이지) → 테이블 순서로 둡니다.',
            '등록·수정·상세는 전체 화면으로 열고, 상단바를 고정한 뒤 본문만 스크롤합니다.',
            '등록·수정 화면의 본문은 가운데 920px 안에 두고 배경은 연한 회색을 씁니다.',
          ]}
        />
      </DocSection>

      <DocSection title="글자와 색">
        <RuleList
          items={[
            '강조는 semibold 로 합니다. bold 는 쓰지 않습니다.',
            '메인 색은 blue-500(#3b82f6)입니다. 탭 밑줄·체크박스·포커스 테두리·주요 버튼·성공에 씁니다.',
            '파랑은 공개·활성 같은 주요 상태에만, 회색은 비공개·분류에 씁니다.',
            '분석 화면의 상승·좋아짐도 메인 블루로 표시합니다(StatTile goodTone="blue").',
            '중성 회색(ink)은 500 을 글자에 쓰지 않습니다. 600 부터 컨트롤 테두리, 700 부터 글자에 씁니다.',
            '노랑은 주의, 빨강은 삭제·위험에만 씁니다.',
            '색만으로 뜻을 전하지 않습니다. 배지·배너에는 반드시 글자를 함께 둡니다.',
            '메뉴·버튼에 쓰는 아이콘은 ink-800 보다 밝게 두지 않습니다. 비활성 상태만 예외입니다.',
            'placeholder 는 굵기를 주지 않고(regular) 색은 ink-700 으로 둡니다.',
            '입력 필드 라운드 = 필터와 동일 rounded-lg(8px). 입력칸·검색창·선택 상자·날짜/시간 칸·글 상자는 높이와 상관없이 rounded-lg 를 씁니다(회원·기업 필터와 같은 값). rounded-md·rounded-xl·알약(rounded-full)은 입력 필드에 쓰지 않습니다.',
          ]}
        />
      </DocSection>

      <DocSection
        title="화면 교체 작업"
        description="기존 화면을 이 디자인 시스템으로 한 페이지씩 옮깁니다."
      >
        <RuleList
          items={[
            '한 번에 한 화면만 바꿉니다. 목록 → 등록·수정 → 상세 순서로 맞춥니다.',
            '손으로 쓴 스타일은 공용 컴포넌트(Button·Badge·Toggle·FilterSelect 등)로 바꾸고, 없는 것만 crm-design-system(packages/ui) 에 새로 만들어 이 문서에 등록합니다.',
            '화면마다 다르게 쓰던 여백·폰트·아이콘 색은 이 문서 값으로 맞춥니다.',
            '이미 옮긴 화면: 공지사항 · 배너 · FAQ · 수강 후기 · 수강생 결과물 · 팝업(웹사이트·콘텐츠 관리).',
          ]}
        />
      </DocSection>

      <DocSection title="탭">
        <RuleList
          items={[
            '탭을 옮기면 선택 밑줄이 새 탭 아래로 0.3초 동안 미끄러지듯 이동하고, 글자색도 부드럽게 바뀝니다.',
            '밑줄 탭은 ListTabsPanel(목록·편집 화면) 또는 Tabs 를 씁니다. 직접 그린 탭은 useTabIndicator 로 같은 움직임을 붙입니다.',
            '기기에서 움직임 줄이기를 켠 사용자에게는 움직임 없이 바로 바뀝니다.',
          ]}
        />
      </DocSection>

      <DocSection title="필수 표시">
        <RuleList
          items={[
            '필수 항목은 라벨 바로 뒤에 RequiredMark(빨간 *)를 붙이고, 라벨과 * 사이는 1px 로 붙여 씁니다.',
            '라벨이 flex·gap 으로 묶여 있어도 간격은 같게 보입니다. * 를 직접 그리지 말고 RequiredMark 를 씁니다.',
          ]}
        />
      </DocSection>

      <DocSection title="모달">
        <RuleList
          items={[
            '모달이 떠 있는 동안 오버레이 뒤의 배경은 스크롤되지 않습니다. 모달 안쪽만 스크롤합니다.',
            '이 규칙은 ModalScrollLock 이 모든 화면에 자동으로 적용합니다. 모달은 공용 Modal 이나 fixed inset-0 오버레이로 만듭니다.',
            '직접 만든 오버레이는 ModalPortal 로 감쌉니다. 투명한 클릭 받이는 data-scroll-lock="off" 로 잠금에서 뺍니다. 자세한 값은 "레이어 · 모션 · 스크롤" 문서를 봅니다.',
          ]}
        />
      </DocSection>

      <DocSection title="되돌릴 수 없는 작업">
        <RuleList
          items={[
            '삭제·휴지통 이동·작성 중단처럼 되돌리기 어려운 행동은 ConfirmModal 로 한 번 더 묻습니다.',
            '경고 성격의 모달은 확인 버튼을 빨강(confirmVariant="danger")으로 둡니다.',
            '완전 삭제는 휴지통에 있는 항목만 가능하고, 올린 파일도 함께 정리합니다.',
            '작업 결과는 오른쪽 위 Toast 로 알립니다. 성공은 메인 블루, 실패는 빨강입니다. 자체 토스트가 없는 화면은 showGlobalToast 를 씁니다.',
            '휴지통 복원 · 완전 삭제 뒤에는 모든 메뉴가 showTrashResultToast(action, { ok, count }) 로 같은 문구의 토스트를 띄웁니다(상세에서 목록으로 옮겨 가도 보입니다).',
          ]}
        />
      </DocSection>

      <DocSection title="목록 공통 동작">
        <RuleList
          items={[
            '행을 선택하면 필터 자리에 일괄 작업 바(BulkSelectionBar)가 대신 뜹니다.',
            '행 우측 액션은 RowIconActions 로 통일합니다(수정·복제·복원·삭제).',
            '공개 여부처럼 바로 바꾸는 값은 Toggle, 정렬·필터는 헤더의 ColumnSortButton·ColumnFilter 를 씁니다.',
            '휴지통 보기는 탭 줄 오른쪽 끝에 두고, 보관 건수를 함께 보여 줍니다.',
            "휴지통 보기 · 휴지통에 있는 항목의 상세에서는 타이틀 글자를 바꾸지 않고(\"OO / 휴지통\" 금지) 타이틀 옆에 TrashTitleBadge(회색 '휴지통' 배지)만 붙입니다. 타이틀 옆에 '목록으로' 버튼은 두지 않습니다.",
            '휴지통 보기에서는 탭 바로 아래 빨간 안내 띠(TrashViewNotice) "휴지통에 있는 목록입니다." 를 두고, 띠 맨 오른쪽에 \'목록으로 이동\' 버튼을 둡니다. 탭 줄의 휴지통 버튼(TrashTabButton)은 선택된 탭처럼 빨간 밑줄로 표시합니다.',
            '휴지통 탭(TrashTabButton)은 글자 옆에 휴지통 건수를 항상 보여 줍니다(처음 화면부터, 복원 · 삭제 뒤 갱신).',
            '휴지통에 있는 항목은 절대 편집 · 수정할 수 없습니다. 목록 행은 복원 · 완전 삭제만 두고(수정 · 복제 · 토글 · 끌어서 순서 바꾸기 · 행 클릭 편집 없음), 상세는 읽기 전용입니다.',
            '휴지통 항목을 수정 주소(/edit 등)로 바로 열면 양식 대신 ArchivedEditNotice("휴지통에 있는 OO은 수정할 수 없어요.")를 보여 줍니다.',
          ]}
        />
      </DocSection>

      <DocSection title="아이콘 · 안내">
        <RuleList
          items={[
            'AI 가 들어간 버튼·카드·패널은 AiIcon 을 씁니다. 반짝임(Sparkles) 아이콘을 따로 쓰지 않습니다.',
            '가이드·팁 말풍선 제목 앞에는 전구(Lightbulb) 아이콘을 씁니다.',
            '"불러오기" 버튼에는 LoadIcon 만 씁니다.',
            '빈 목록은 그림 파일 대신 회색 원 안의 아이콘과 짧은 문구로 보여 줍니다("빈 상태" 문서).',
            '앱 첫 로딩은 로고 심볼 반사광(AppLoadingScreen)만 쓰고, 로딩 바·"인증 확인 중" 문구는 쓰지 않습니다.',
          ]}
        />
      </DocSection>

      <DocSection
        title="용어"
        description="화면마다 같은 대상을 다른 말로 부르지 않도록 정한 표기입니다."
      >
        <RuleList
          items={[
            '사람·기업에 표시를 붙이는 기능은 "태그"가 아니라 "체크"라고 씁니다. (체크 추가 · 체크 해제 · 체크됨 · 체크한 회원만 · 체크/메모)',
            '코드 안의 이름(tag, isTagged, TagDialog 등)과 DB 값(marked)은 그대로 둡니다. 화면에 보이는 글자만 "체크"로 씁니다.',
            'HTML 태그처럼 다른 뜻으로 쓰는 "태그"는 바꾸지 않습니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
