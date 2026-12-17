'use client';

import { useState } from 'react';
import { BulkActionBar } from '@ss-products/crm-design-system/components/BulkActionBar';
import { ColumnFilter } from '@ss-products/crm-design-system/components/ColumnFilter';
import { FilterDropdown } from '@ss-products/crm-design-system/components/FilterDropdown';
import {
  CopyIcon,
  FloatingActionButton,
  FloatingActionDivider,
  TrashIcon,
} from '@ss-products/crm-design-system/components/FloatingActionBar';
import { ListPaginationFooter } from '@ss-products/crm-design-system/components/ListPaginationFooter';
import { PageSizeSelector } from '@ss-products/crm-design-system/components/PageSizeSelector';
import { Pagination } from '@ss-products/crm-design-system/components/Pagination';
import { LIST_HEADER_CELL_CLASS } from '@ss-products/crm-design-system/constants/list-table';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

const STATUS_OPTIONS = [
  { value: 'all', label: '전체' },
  { value: 'open', label: '공개' },
  { value: 'hidden', label: '비공개' },
] as const;
type StatusValue = (typeof STATUS_OPTIONS)[number]['value'];

const STAGES = ['서류', '면접', '최종합격'];

export function PaginationDoc() {
  const [page, setPage] = useState(3);

  return (
    <>
      <DocHeader
        title="Pagination · ListPaginationFooter"
        description="번호형 페이지 이동입니다. 현재 페이지 앞뒤로 최대 5개 번호를 보여 줍니다."
      />

      <DocSection title="Pagination">
        <Preview
          code={`<Pagination page={page} totalPages={totalPages} onChange={setPage} />`}
        >
          <Pagination page={page} totalPages={8} onChange={setPage} />
        </Preview>
      </DocSection>

      <DocSection
        title="ListPaginationFooter"
        description="표 아래에 두는 Pagination 래퍼입니다. 페이지가 1개 이하면 아무것도 그리지 않습니다. 기본 여백은 px-6 pb-6 입니다."
      >
        <Preview
          className="!block !p-0"
          code={`<ListPaginationFooter
  page={page}
  totalPages={totalPages}
  onChange={setPage}
  className="flex justify-center px-6 pb-6"
/>`}
        >
          <div className="pt-6">
            <ListPaginationFooter
              page={page}
              totalPages={8}
              onChange={setPage}
              className="flex justify-center px-6 pb-6"
            />
          </div>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            'ListPageShell 목록의 컨트롤 줄에서는 ArrowPagination 을 쓰고, 카드형 · 상세 안 목록의 아래쪽에서는 ListPaginationFooter 를 씁니다.',
            '페이지가 1개뿐이면 숨깁니다. ListPaginationFooter 를 쓰면 따로 조건을 달지 않아도 됩니다.',
            '필터 · 검색 · 페이지 크기가 바뀌면 page 를 1로 되돌립니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function PageSizeSelectorDoc() {
  const [pageSize, setPageSize] = useState(30);

  return (
    <>
      <DocHeader
        title="PageSizeSelector"
        description="한 페이지에 보여 줄 행 수를 고르는 둥근 버튼입니다. 목록은 오른쪽 아래로 펼쳐집니다."
      />

      <DocSection title="기본">
        <Preview
          className="min-h-[220px] !items-start !justify-end"
          code={`<PageSizeSelector
  pageSize={pageSize}
  options={[10, 30, 50, 100]}
  onChange={(size) => { setPageSize(size); setPage(1); }}
/>`}
        >
          <PageSizeSelector pageSize={pageSize} onChange={setPageSize} />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            'options 를 넘기지 않으면 10 · 30 · 50 · 100 입니다. 화면마다 다른 값을 쓰지 않습니다.',
            '크기를 바꾸면 page 를 1로 되돌립니다.',
            '목록 컨트롤 줄 오른쪽(검색 · 페이지 옆)에 둡니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function ColumnFilterDoc() {
  const [status, setStatus] = useState<StatusValue>('all');

  return (
    <>
      <DocHeader
        title="ColumnFilter"
        description="표 머리글 셀에 붙는 필터 버튼입니다. 값이 inactiveValue(기본 'all')와 다르면 파랗게 표시됩니다."
      />

      <DocSection title="머리글 안에서">
        <Preview
          className="!block"
          code={`<th className={LIST_HEADER_CELL_CLASS}>
  <ColumnFilter
    label="공개 상태"
    value={status}
    options={[
      { value: 'all', label: '전체' },
      { value: 'open', label: '공개' },
      { value: 'hidden', label: '비공개' },
    ]}
    onChange={setStatus}
  />
</th>`}
        >
          <table className="w-full table-fixed text-sm">
            <thead>
              <tr className="border-b border-[#f0f1f3]">
                <th className={LIST_HEADER_CELL_CLASS}>제목</th>
                <th className={`${LIST_HEADER_CELL_CLASS} w-[160px]`}>
                  <ColumnFilter
                    label="공개 상태"
                    value={status}
                    options={STATUS_OPTIONS}
                    onChange={setStatus}
                  />
                </th>
              </tr>
            </thead>
          </table>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '그 열의 값으로만 거르는 필터는 머리글에 ColumnFilter 로 둡니다. 여러 열에 걸친 필터는 컨트롤 줄에 둡니다.',
            '"전체" 같은 기본값은 inactiveValue 로 맞춥니다. 기본값이 \'all\' 이 아니면 꼭 넘깁니다.',
            '가운데 정렬된 머리글이면 align="center" 를 씁니다.',
            '팝오버는 body 로 띄우므로 스크롤 영역 · 모달 안에서도 잘리지 않습니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function FilterDropdownDoc() {
  const [isOpen, setIsOpen] = useState(false);
  const [checked, setChecked] = useState<string[]>([]);

  const toggleStage = (stage: string) =>
    setChecked((prev) =>
      prev.includes(stage)
        ? prev.filter((item) => item !== stage)
        : [...prev, stage],
    );

  return (
    <>
      <DocHeader
        title="FilterDropdown"
        description="컨트롤 줄에 두는 칩 모양 필터입니다. 열기 상태와 내용은 쓰는 쪽에서 관리합니다."
      />

      <DocSection title="기본 · 걸린 상태">
        <Preview
          className="min-h-[200px] !items-start"
          code={`<FilterDropdown
  label={checked.length ? \`단계 \${checked.length}\` : '단계'}
  isActive={checked.length > 0}
  isOpen={isOpen}
  onToggle={() => setIsOpen((v) => !v)}
>
  {/* 체크 목록 */}
</FilterDropdown>`}
        >
          <FilterDropdown
            label={checked.length ? `단계 ${checked.length}` : '단계'}
            isActive={checked.length > 0}
            isOpen={isOpen}
            onToggle={() => setIsOpen((v) => !v)}
          >
            <div className="flex flex-col">
              {STAGES.map((stage) => (
                <label
                  key={stage}
                  className="text-ink-950 hover:bg-ink-50 flex h-9 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={checked.includes(stage)}
                    onChange={() => toggleStage(stage)}
                  />
                  {stage}
                </label>
              ))}
            </div>
          </FilterDropdown>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '값이 걸리면 isActive 로 파란 칩이 되고, label 에 걸린 개수를 붙입니다.',
            '바깥을 눌러 닫는 처리는 컴포넌트에 없으므로 쓰는 쪽에서 isOpen 을 닫아 줍니다.',
            '표의 한 열만 거르는 필터라면 ColumnFilter 를 씁니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function BulkActionBarDoc() {
  return (
    <>
      <DocHeader
        title="BulkActionBar"
        description="선택한 행에 한꺼번에 적용하는 작은 버튼 묶음입니다. 넘긴 핸들러의 버튼만 보입니다."
      />

      <DocSection title="목록 · 휴지통">
        <Preview
          className="!flex-col !items-start !gap-4"
          code={`// 목록
<BulkActionBar
  onCategoryChange={openCategoryModal}
  onDuplicate={duplicateSelected}
  onDelete={archiveSelected}
  deleteLabel="휴지통 이동"
/>

// 휴지통
<BulkActionBar onRestore={restoreSelected} onDelete={removeSelected} deleteLabel="완전 삭제" />`}
        >
          <BulkActionBar
            onCategoryChange={() => undefined}
            onDuplicate={() => undefined}
            onDelete={() => undefined}
            deleteLabel="휴지통 이동"
          />
          <BulkActionBar
            onRestore={() => undefined}
            onDelete={() => undefined}
            deleteLabel="완전 삭제"
          />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '순서는 카테고리 변경 · 복제 · 복원 · 삭제로 고정됩니다. 쓰지 않는 행동은 핸들러를 넘기지 않습니다.',
            '목록에서는 deleteLabel="휴지통 이동", 휴지통 보기에서는 복원 + "완전 삭제" 를 씁니다.',
            '현재 실제 화면에서 쓰는 곳은 없습니다. 새 목록 화면은 ListToolbar 의 bulk 자리에 BulkSelectionBar 를 먼저 씁니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function FloatingActionBarDoc() {
  return (
    <>
      <DocHeader
        title="FloatingActionBar"
        description="행을 선택하면 화면 아래 가운데에 떠오르는 일괄 작업 바입니다. 선택이 0개면 그리지 않습니다."
      />

      <DocSection
        title="모양"
        description="실제 컴포넌트는 body 에 고정(fixed)으로 띄우므로, 아래는 같은 클래스로 만든 예시입니다. 안의 버튼은 실제 FloatingActionButton · FloatingActionDivider 입니다."
      >
        <Preview
          className="!block !p-0"
          code={`<FloatingActionBar selectedCount={selected.length} onDeselect={clearSelection}>
  <FloatingActionButton onClick={duplicate}>
    <CopyIcon /> 복제
  </FloatingActionButton>
  <FloatingActionDivider />
  <FloatingActionButton variant="danger" onClick={remove}>
    <TrashIcon /> 삭제
  </FloatingActionButton>
</FloatingActionBar>`}
        >
          <div className="bg-ink-50 relative h-[140px]">
            <div className="border-ink-400 absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-5 rounded-full border bg-white px-6 py-3 shadow-[0px_2px_20px_rgba(0,0,0,0.25)]">
              <span className="text-b2-sb whitespace-nowrap text-blue-500">
                3개 선택됨
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="text-b3-m border-ink-300 text-ink-950 hover:bg-ink-50 h-8 rounded-full border px-3 whitespace-nowrap"
                >
                  선택 취소
                </button>
                <FloatingActionButton onClick={() => undefined}>
                  <CopyIcon />
                  복제
                </FloatingActionButton>
                <FloatingActionDivider />
                <FloatingActionButton
                  variant="danger"
                  onClick={() => undefined}
                >
                  <TrashIcon />
                  삭제
                </FloatingActionButton>
              </div>
            </div>
          </div>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            "기본 export 입니다: import FloatingActionBar, { FloatingActionButton } from '@ss-products/crm-design-system/components/FloatingActionBar'.",
            '"선택 취소" 는 컴포넌트가 항상 맨 앞에 넣습니다. children 에는 행동 버튼만 둡니다.',
            '되돌릴 수 없는 행동은 variant="danger" 로 맨 끝에 두고, 앞 버튼들과 FloatingActionDivider 로 나눕니다.',
            '현재 실제 화면에서 쓰는 곳은 없습니다. 새 목록 화면은 ListToolbar 의 bulk 자리에 BulkSelectionBar 를 먼저 씁니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
