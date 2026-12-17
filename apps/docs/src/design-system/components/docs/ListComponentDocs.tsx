'use client';

import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { Badge } from '@ss-products/crm-design-system/components/Badge';
import { Button } from '@ss-products/crm-design-system/components/Button';
import { ListSummaryBar } from '@ss-products/crm-design-system/components/ListSummaryBar';
import {
  ListTable,
  ListTableEmptyRow,
  ListTableSkeletonRow,
} from '@ss-products/crm-design-system/components/ListTable';
import { ListToolbar } from '@ss-products/crm-design-system/components/ListToolbar';
import { Pagination } from '@ss-products/crm-design-system/components/Pagination';
import { SearchInput } from '@ss-products/crm-design-system/components/SearchInput';
import {
  LIST_BODY_CELL_CLASS,
  LIST_HEADER_CELL_CLASS,
  LIST_ROW_BORDER_CLASS,
  LIST_ROW_HOVER_CLASS,
} from '@ss-products/crm-design-system/constants/list-table';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

const SAMPLE_ROWS = [
  { id: '1', title: '데이터 분석 실무 과정', status: '모집중', count: 32 },
  { id: '2', title: 'AI 서비스 기획 부트캠프', status: '진행중', count: 24 },
  { id: '3', title: '프론트엔드 심화 과정', status: '종료', count: 18 },
];

export function ListPageShellDoc() {
  return (
    <>
      <DocHeader
        title="ListPageShell"
        description="목록 화면의 고정 틀입니다. 타이틀 · 탭 · 컨트롤 · 표의 좌우 여백(32px, 1600px 이상 48px)을 한 곳에서 맞추고, 표 영역만 스크롤합니다."
      />

      <DocSection
        title="구성"
        description="실제 컴포넌트는 화면에 고정(fixed)되므로 아래는 같은 클래스로 만든 정적 예시입니다."
      >
        <Preview
          className="!block !p-0"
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
          <div className="relative flex h-[280px] flex-col overflow-hidden bg-white">
            <div className="flex items-start justify-between px-8 pt-6 pb-2.5">
              <div>
                <p className="text-ink-950 inline-flex items-center gap-1.5 text-[20px] leading-[1.4] font-semibold">
                  <GraduationCap className="text-ink-950 h-5 w-5" />
                  교육과정 목록
                </p>
                <p className="text-ink-700 mt-1 text-sm">
                  모든 교육과정을 관리하고 운영 현황을 확인하세요.
                </p>
              </div>
              <Button size="sm">교육과정 등록</Button>
            </div>
            <div className="flex gap-4 border-b border-[#f0f1f3] px-8 text-sm">
              <span className="border-ink-950 text-ink-950 border-b-2 py-2 font-semibold">
                전체 12
              </span>
              <span className="text-ink-700 py-2">모집중 4</span>
            </div>
            <div className="flex min-h-0 flex-1 flex-col px-4 pt-1">
              <div className="text-ink-700 flex min-h-[48px] items-center px-4 text-sm">
                tabs 아래 toolbar 자리
              </div>
              <div className="border-ink-300 text-ink-500 flex-1 rounded-lg border border-dashed text-center text-sm leading-[120px]">
                children (ListTable) — 이 영역만 스크롤
              </div>
            </div>
          </div>
        </Preview>
      </DocSection>

      <DocSection title="Props">
        <RuleList
          items={[
            'title · description · titleIcon · titleRight · right — 타이틀 줄(Header)에 그대로 전달됩니다. right 에는 등록 · 설정 버튼을 둡니다.',
            'tabs 에는 ListTabsPanel, toolbar 에는 ListToolbar, children 에는 ListTable 을 넣습니다. aboveTabs 는 타이틀과 탭 사이(AI 추천 등)에 씁니다.',
            'stickyTabs — 화면 전체를 스크롤하고 탭을 위에 고정합니다. 이때 표는 ListTable scroll="page" 로 씁니다.',
            '타이틀은 20px semibold 로 통일합니다. titleClassName 은 꼭 필요할 때만 바꿉니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function ListToolbarDoc() {
  const [keyword, setKeyword] = useState('');
  const [hasSelection, setHasSelection] = useState(false);

  return (
    <>
      <DocHeader
        title="ListToolbar"
        description="표 바로 위의 컨트롤 한 줄입니다. 왼쪽은 총 건수 · 정렬 · 필터, 오른쪽은 검색 · 페이지입니다."
      />

      <DocSection
        title="기본 · 선택 시"
        description="bulk 를 넘기면 왼쪽(left) 자리를 일괄 작업 바가 대신 차지합니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<ListToolbar
  left={<span className="text-b3-sb text-ink-900">총 12개</span>}
  right={<SearchInput value={keyword} onChange={setKeyword} />}
  bulk={selected.length ? <BulkSelectionBar … /> : undefined}
/>`}
        >
          <div className="border-ink-300 rounded-xl border">
            <ListToolbar
              left={<span className="text-b3-sb text-ink-900">총 12개</span>}
              right={
                <SearchInput
                  value={keyword}
                  onChange={setKeyword}
                  placeholder="교육과정명 검색"
                />
              }
              bulk={
                hasSelection ? (
                  <span className="text-b3-sb text-blue-500">2개 선택됨</span>
                ) : undefined
              }
            />
          </div>
          <div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setHasSelection((v) => !v)}
            >
              {hasSelection ? '선택 해제해 보기' : '행 선택해 보기'}
            </Button>
          </div>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '왼쪽 첫 항목은 항상 총 건수입니다. 정렬 · 필터는 그 뒤에 둡니다.',
            '검색과 페이지 이동은 오른쪽(right)에 모읍니다.',
            '행을 선택하면 bulk 로 일괄 작업 바를 넘기고, 선택을 풀면 undefined 로 되돌립니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function ListSummaryBarDoc() {
  return (
    <>
      <DocHeader
        title="ListSummaryBar"
        description="ListPageShell 을 쓰지 않는 카드형 목록에서 표 위에 총 건수와 보조 컨트롤을 양끝 정렬로 보여 줍니다."
      />

      <DocSection title="기본">
        <Preview
          className="!flex-col !items-stretch"
          code={`<ListSummaryBar
  left={<span className="text-b3-sb text-ink-900">총 24명</span>}
  right={<PageSizeSelector pageSize={30} onChange={setPageSize} />}
/>`}
        >
          <ListSummaryBar
            className="border-ink-300 rounded-xl border px-4"
            left={
              <>
                <span className="text-b3-sb text-ink-900">총 24명</span>
                <Badge tone="neutral" size="sm">
                  필터 2개
                </Badge>
              </>
            }
            right={<span className="text-ink-700 text-sm">30개씩 보기</span>}
          />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '새 목록 화면은 ListPageShell + ListToolbar 를 먼저 씁니다. ListSummaryBar 는 상세 화면 안의 작은 목록 등 틀이 없는 곳에서 씁니다.',
            'left 에는 총 건수와 걸린 필터, right 에는 PageSizeSelector · 다운로드 같은 보조 컨트롤을 둡니다.',
            '여백은 위아래 py-3.5 만 잡혀 있으므로 좌우 여백은 className 으로 감싼 영역에 맞춥니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function ListTableDoc() {
  const [state, setState] = useState<'data' | 'loading' | 'empty'>('data');
  const [page, setPage] = useState(1);
  const states = [
    { key: 'data', label: '데이터' },
    { key: 'loading', label: '불러오는 중' },
    { key: 'empty', label: '결과 없음' },
  ] as const;

  return (
    <>
      <DocHeader
        title="ListTable"
        description="목록 표입니다. 남은 높이를 채우고 표 영역만 스크롤하며, 스크롤해도 머리글은 위에 남습니다."
      />

      <DocSection
        title="상태"
        description="불러오는 중에는 ListTableSkeletonRow, 결과 없음 · 오류는 ListTableEmptyRow 를 씁니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<ListTable
  head={
    <>
      <th className={LIST_HEADER_CELL_CLASS}>교육과정</th>
      <th className={\`\${LIST_HEADER_CELL_CLASS} w-[120px]\`}>상태</th>
    </>
  }
>
  <tbody>
    {isLoading ? <ListTableSkeletonRow colSpan={3} rows={3} /> : null}
    {!isLoading && !rows.length ? (
      <ListTableEmptyRow colSpan={3}>검색 결과가 없습니다.</ListTableEmptyRow>
    ) : null}
    {rows.map((row) => (
      <tr key={row.id} className={\`\${LIST_ROW_BORDER_CLASS} \${LIST_ROW_HOVER_CLASS}\`}>
        <td className={LIST_BODY_CELL_CLASS}>{row.title}</td>
        …
      </tr>
    ))}
  </tbody>
</ListTable>`}
        >
          <div className="flex gap-2">
            {states.map((item) => (
              <Button
                key={item.key}
                size="sm"
                variant={state === item.key ? 'primary' : 'secondary'}
                onClick={() => setState(item.key)}
              >
                {item.label}
              </Button>
            ))}
          </div>
          <div className="border-ink-300 flex h-[260px] flex-col rounded-xl border px-2">
            <ListTable
              head={
                <>
                  <th className={LIST_HEADER_CELL_CLASS}>교육과정</th>
                  <th className={`${LIST_HEADER_CELL_CLASS} w-[120px]`}>
                    상태
                  </th>
                  <th className={`${LIST_HEADER_CELL_CLASS} w-[100px]`}>
                    수강생
                  </th>
                </>
              }
            >
              <tbody>
                {state === 'loading' ? (
                  <ListTableSkeletonRow colSpan={3} rows={3} />
                ) : null}
                {state === 'empty' ? (
                  <ListTableEmptyRow colSpan={3}>
                    검색 결과가 없습니다.
                  </ListTableEmptyRow>
                ) : null}
                {state === 'data'
                  ? SAMPLE_ROWS.map((row) => (
                      <tr
                        key={row.id}
                        className={`${LIST_ROW_BORDER_CLASS} ${LIST_ROW_HOVER_CLASS}`}
                      >
                        <td className={`${LIST_BODY_CELL_CLASS} text-ink-950`}>
                          {row.title}
                        </td>
                        <td className={LIST_BODY_CELL_CLASS}>
                          <Badge
                            tone={row.status === '종료' ? 'neutral' : 'brand'}
                            size="sm"
                          >
                            {row.status}
                          </Badge>
                        </td>
                        <td className={`${LIST_BODY_CELL_CLASS} text-ink-900`}>
                          {row.count}명
                        </td>
                      </tr>
                    ))
                  : null}
              </tbody>
            </ListTable>
          </div>
          <Pagination page={page} totalPages={3} onChange={setPage} />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '셀은 LIST_HEADER_CELL_CLASS · LIST_BODY_CELL_CLASS, 행은 LIST_ROW_BORDER_CLASS · LIST_ROW_HOVER_CLASS 를 씁니다(@/shared/constants/list-table).',
            '목록 표는 좌우로 스크롤하지 않습니다. 넘치는 내용은 셀 안에서 줄이거나 줄바꿈합니다.',
            '불러오는 중에는 "불러오는 중" 글자 대신 ListTableSkeletonRow 를 씁니다. 오류는 ListTableEmptyRow tone="danger" 입니다.',
            'ListPageShell stickyTabs 화면에서는 scroll="page" 로 머리글을 고정된 탭 바로 아래에 붙입니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
