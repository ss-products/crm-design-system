'use client';

import { useState } from 'react';
import { ArrowPagination } from '@ss-products/crm-design-system/components/ArrowPagination';
import { Badge } from '@ss-products/crm-design-system/components/Badge';
import { BulkSelectionBar } from '@ss-products/crm-design-system/components/BulkSelectionBar';
import { Checkbox } from '@ss-products/crm-design-system/components/Checkbox';
import { ColumnSortButton } from '@ss-products/crm-design-system/components/ColumnSortButton';
import { ListTabsPanel } from '@ss-products/crm-design-system/components/ListTabsPanel';
import { RowIconActions } from '@ss-products/crm-design-system/components/RowIconActions';
import { Toggle } from '@ss-products/crm-design-system/components/Toggle';
import {
  LIST_HEADER_CELL_CLASS,
  LIST_HEAD_BORDER_CLASS,
  LIST_ROW_BORDER_CLASS,
} from '@ss-products/crm-design-system/constants/list-table';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';
import { TrashTitleBadge } from '@ss-products/crm-design-system/components/TrashTitleBadge';
import { TrashTabButton, TrashViewNotice } from '@ss-products/crm-design-system/components/TrashView';

const ROWS = [
  {
    id: '1',
    title: '11월 교육 일정 안내',
    author: '김운영 · 교육팀',
    open: true,
  },
  {
    id: '2',
    title: '시스템 점검 안내',
    author: '박담당 · 운영팀',
    open: false,
  },
];

export function ListLayoutDoc() {
  const [tab, setTab] = useState('all');
  const [sort, setSort] = useState<'none' | 'desc' | 'asc'>('none');
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  return (
    <>
      <DocHeader
        title="목록 화면"
        description="배너·FAQ·후기·결과물·공지·팝업 목록은 모두 같은 뼈대를 씁니다. 타이틀 → 유형 탭 → 목록 컨트롤 → 표 순서입니다."
      />

      <DocSection
        title="ListPageShell"
        description="목록 화면의 고정 틀입니다. 타이틀(Header) · 탭 · 내용의 좌우 여백(32px, 1600px 이상 48px)을 한 곳에서 잡아 주고, 표 영역만 스크롤합니다. 새 목록 화면은 이 틀로 시작합니다."
      >
        <Preview
          code={`<ListPageShell
  title="교육과정 목록"
  description="모든 교육과정을 관리하고 운영 현황을 확인하세요."
  titleIcon={<GraduationCap className="h-5 w-5 text-ink-950" />}
  right={<Button size="sm">교육과정 등록</Button>}
  tabs={<ListTabsPanel … />}
  toolbar={<ListToolbar left={…} right={…} />}
>
  <ListTable head={…}>{/* tbody */}</ListTable>
</ListPageShell>`}
        >
          <p className="text-ink-700 text-sm leading-[1.7]">
            배경은 흰색이고, 화면은 뷰포트에 고정됩니다. 카드로 한 번 더 감싸지
            않습니다.
          </p>
        </Preview>
      </DocSection>

      <DocSection
        title="ListToolbar"
        description="표 바로 위의 컨트롤 한 줄입니다. 왼쪽은 총 건수·정렬·필터, 오른쪽은 검색·페이지이며, 행을 선택하면 왼쪽 자리에 일괄 작업 바가 대신 들어옵니다."
      >
        <Preview
          className="!block !p-0"
          code={`<ListToolbar
  left={<>총 12개 · 정렬 · 필터</>}
  right={<><SearchInput … /><ArrowPagination … /></>}
  bulk={selected.length ? <BulkSelectionBar … /> : undefined}
/>`}
        >
          <div className="border-ink-300 rounded-xl border">
            <div className="flex min-h-[48px] flex-wrap items-center gap-3 px-4 py-3">
              <span className="text-b3-sb text-ink-900">총 12개</span>
              <span className="text-ink-700 text-sm">정렬 · 필터</span>
              <div className="ml-auto flex items-center gap-2">
                <span className="text-ink-700 text-sm">검색</span>
                <ArrowPagination
                  page={page}
                  totalPages={3}
                  onChange={setPage}
                />
              </div>
            </div>
          </div>
        </Preview>
      </DocSection>

      <DocSection
        title="ListTabsPanel"
        description="유형 탭과 휴지통 보기입니다. 탭 줄과 기준선은 콘텐츠 영역 끝까지 이어집니다."
      >
        <Preview
          className="!block !p-0"
          code={`<ListTabsPanel
  tabs={[{ key: 'all', label: '전체', count: 12 }]}
  activeKey={tab}
  onChange={setTab}
  ariaLabel="유형"
  archive={{ isArchivedView: false, count: 3, onToggle: toggle }}
/>`}
        >
          <ListTabsPanel
            tabs={[
              { key: 'all', label: '전체', count: 12 },
              { key: 'notice', label: '안내', count: 7 },
              { key: 'event', label: '이벤트', count: 5 },
            ]}
            activeKey={tab}
            onChange={setTab}
            ariaLabel="문서 예시 탭"
            archive={{
              isArchivedView: false,
              count: 3,
              onToggle: () => undefined,
            }}
          />
        </Preview>
      </DocSection>

      <DocSection
        title="목록 컨트롤"
        description="왼쪽에 총 건수·정렬·필터, 오른쪽에 검색·페이지를 둡니다. 행을 고르면 왼쪽 자리에 일괄 작업 바가 대신 뜹니다."
      >
        <Preview className="!flex-col !items-stretch !gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-b3-sb text-ink-900 shrink-0">총 12개</span>
            <ArrowPagination page={page} totalPages={3} onChange={setPage} />
          </div>
          <BulkSelectionBar
            count={2}
            allChecked={false}
            indeterminate
            onToggleAll={() => undefined}
            actions={[
              { label: '복제', onClick: () => undefined },
              {
                label: '휴지통 이동',
                tone: 'danger',
                onClick: () => undefined,
              },
            ]}
          />
        </Preview>
      </DocSection>

      <DocSection
        title="표"
        description="셀 여백·행 구분선·우측 고정 액션 열은 공용 상수를 씁니다."
      >
        <Preview className="!block !p-0">
          <table className="w-full table-fixed border-collapse">
            <thead>
              <tr className={`bg-white ${LIST_HEAD_BORDER_CLASS}`}>
                <th className={`${LIST_HEADER_CELL_CLASS} w-12`}>
                  <Checkbox
                    checked={selected.length === ROWS.length}
                    indeterminate={
                      selected.length > 0 && selected.length < ROWS.length
                    }
                    onChange={(checked) =>
                      setSelected(checked ? ROWS.map((row) => row.id) : [])
                    }
                    ariaLabel="전체 선택"
                  />
                </th>
                <th className={LIST_HEADER_CELL_CLASS}>
                  <ColumnSortButton
                    label="공지 정보 · 조회수"
                    value={sort}
                    onChange={setSort}
                  />
                </th>
                <th className={`${LIST_HEADER_CELL_CLASS} w-24 !text-center`}>
                  공개
                </th>
                <th className={`${LIST_HEADER_CELL_CLASS} w-28 !text-right`}>
                  액션
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr
                  key={row.id}
                  className={`group/row text-ink-900 transition hover:bg-[#fafbfc] ${LIST_ROW_BORDER_CLASS}`}
                >
                  <td className="px-4 py-4">
                    <Checkbox
                      checked={selected.includes(row.id)}
                      onChange={(checked) =>
                        setSelected((prev) =>
                          checked
                            ? [...prev, row.id]
                            : prev.filter((id) => id !== row.id),
                        )
                      }
                      ariaLabel={`${row.title} 선택`}
                    />
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-ink-950 line-clamp-2 text-[15px] leading-[1.45] font-semibold">
                      {row.title}
                    </p>
                    <p className="text-ink-700 mt-1.5 text-xs">{row.author}</p>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <Toggle
                      checked={row.open}
                      onChange={() => undefined}
                      size="sm"
                      ariaLabel="공개 여부"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <RowIconActions
                      editHref="/design-system/list-layout"
                      editLabel="수정"
                      onDuplicate={() => undefined}
                      onDelete={() => undefined}
                      deleteLabel="휴지통 이동"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Preview>
      </DocSection>

      <DocSection title="행 안의 상태 표기">
        <Preview>
          <Badge tone="brand">공개</Badge>
          <Badge tone="neutral">비공개</Badge>
          <Badge tone="neutral" variant="outline" className="bg-white">
            카테고리
          </Badge>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '새 목록 화면은 ListPageShell → ListTabsPanel → ListToolbar → ListTable 순서로 짭니다. 이 조합을 쓰면 여백·배경·스크롤이 저절로 맞습니다.',
            '목록 화면의 배경은 흰색입니다. 표를 카드로 한 번 더 감싸지 않습니다.',
            '타이틀·탭·목록 컨트롤·표의 좌우 기준선은 32px 로 같습니다.',
            '세로 간격은 모든 목록 화면이 같습니다: 탭 아래 → 필터 영역 20px, 필터 영역 → 표(또는 표 위 건수·작업 줄) 16px. ListPageShell + ListToolbar 를 쓰면 저절로 맞고(셸 pt-1 + 툴바 pt-4, 툴바 pb-4), 회색 필터 카드 화면은 바깥 틀 pt-5 · gap-4 로 맞춥니다. 표 위에 mt-2 같은 여백을 따로 더하지 않습니다.',
            '필터 사이 간격은 10px(gap-2.5)입니다. 한 줄 툴바는 gap-2.5, 여러 줄 필터 카드는 gap-x-2.5 gap-y-3 을 씁니다. 검색·페이지 같은 오른쪽 묶음은 gap-2 입니다.',
            '표 머리글 셀은 LIST_HEADER_CELL_CLASS, 본문 셀은 LIST_BODY_CELL_CLASS 를 씁니다. 머리글 아래 선은 LIST_HEAD_BORDER_CLASS(#F0F1F3), 행 사이 구분선은 그보다 연한 LIST_ROW_BORDER_CLASS(#F5F6F8)입니다.',
            '행 hover 는 LIST_ROW_HOVER_CLASS(#FAFBFC) 하나만 씁니다. 더 진한 회색은 선택·펼침 상태와 헷갈립니다.',
            '목록 표는 좌우로 스크롤되지 않게 둡니다. 긴 제목은 2줄까지 보여 주고 나머지는 말줄임합니다.',
            '열이 많아 좌우 스크롤이 생기는 표(회원 관리 등)는 마우스로 잡아 끌어 좌우로 넘길 수 있습니다. 화면 전체에 붙은 TableDragScroll 이 표를 담은 가로 스크롤 영역에서 자동으로 동작하므로 따로 연결하지 않습니다. 버튼·링크·입력칸·체크박스 위에서는 끌지 않고, 5px 넘게 끌었으면 손을 뗄 때의 행 클릭을 막습니다. 끌기를 빼야 하는 영역은 data-no-drag-scroll 을 붙입니다.',
            '표 머리글 높이는 42px 이고, 글자 위쪽에 2px 여백(pt-0.5)을 둬 머리글 아래 여백이 위보다 살짝 좁습니다.',
            '행 전체를 누르면 상세로 가고, 체크박스·토글·액션 칸은 클릭이 번지지 않게 막습니다.',
            '행 우측 액션은 RowIconActions 하나로 통일합니다. 휴지통 보기에서는 복원·완전 삭제만 둡니다.',
            '정렬은 헤더의 ColumnSortButton 과 위쪽 정렬 필터가 같은 값을 공유합니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function RowActionsDoc() {
  return (
    <>
      <DocHeader
        title="RowIconActions"
        description="표 한 행에서 할 수 있는 행동을 아이콘 버튼으로 모아 둔 컴포넌트입니다. 순서는 다운로드 · 미리보기 · 수정 · 복제 · 복원 · 삭제로 고정합니다."
      />

      <DocSection title="기본">
        <Preview
          code={`<RowIconActions
  editHref="/notices/edit?id=1"
  onDuplicate={duplicate}
  onDelete={archive}
  deleteLabel="휴지통 이동"
/>`}
        >
          <RowIconActions
            editHref="/design-system/row-actions"
            editLabel="수정"
            onDuplicate={() => undefined}
            onDelete={() => undefined}
            deleteLabel="휴지통 이동"
          />
        </Preview>
      </DocSection>

      <DocSection
        title="휴지통 보기"
        description="탭 줄 오른쪽 끝 '휴지통 N' 을 누르면 휴지통 보기로 바뀝니다. 타이틀 옆에는 회색 '휴지통' 배지만 두고(목록으로 버튼 없음), 탭 바로 아래 빨간 안내 띠 맨 오른쪽에 '목록으로 이동' 을 둡니다. 복원 · 완전 삭제 뒤에는 showTrashResultToast 로 알립니다."
      >
        <Preview
          code={`<Header
  title="교육과정"
  titleRight={isArchivedView ? <TrashTitleBadge /> : undefined}
/>
<ListTabsPanel
  tabs={tabs}
  archive={{ isArchivedView, count: archivedCount, onToggle }}
/>
// ListTabsPanel 을 쓰지 않는 탭 줄은 TrashTabButton + TrashViewNotice 를 직접 둡니다.

// 복원 · 완전 삭제 뒤
showTrashResultToast('restore', { ok: true, count });`}
        >
          <div className="flex w-full flex-col gap-3">
            <span className="text-ink-950 inline-flex items-center gap-1 text-[20px] font-semibold">
              교육과정
              <TrashTitleBadge />
            </span>
            <div className="flex items-center justify-end border-b border-[#f0f1f3]">
              <TrashTabButton
                isArchivedView
                count={3}
                onToggle={() => undefined}
              />
            </div>
            <div className="-mx-8">
              <TrashViewNotice onBack={() => undefined} />
            </div>
          </div>
        </Preview>
      </DocSection>

      <DocSection
        title="휴지통 행 액션"
        description="복원과 완전 삭제만 둡니다."
      >
        <Preview
          code={`<RowIconActions onRestore={restore} onDelete={remove} deleteLabel="완전 삭제" />`}
        >
          <RowIconActions
            onRestore={() => undefined}
            onDelete={() => undefined}
            deleteLabel="완전 삭제"
          />
        </Preview>
      </DocSection>

      <DocSection title="다운로드 · 비활성">
        <Preview
          code={`<RowIconActions
  onDownload={download}
  downloadDisabledLabel="파일이 등록되지 않았습니다."
/>`}
        >
          <RowIconActions
            onDownload={() => undefined}
            downloadLabel="결과물 다운"
            editHref="/design-system/row-actions"
          />
        </Preview>
      </DocSection>
    </>
  );
}
