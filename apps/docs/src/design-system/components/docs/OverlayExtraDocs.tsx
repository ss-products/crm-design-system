'use client';

import { useState } from 'react';
import { BulkValueChangeModal } from '@ss-products/crm-design-system/components/BulkValueChangeModal';
import { Button } from '@ss-products/crm-design-system/components/Button';
import { ExcelDownloadDialog } from '@ss-products/crm-design-system/components/ExcelDownloadDialog';
import {
  DocHeader,
  DocSection,
  Preview,
  PropTable,
  RuleList,
} from '../DocPage';

type SampleRow = { name: string; program: string; stage: string };

const SAMPLE_ROWS: SampleRow[] = [
  { name: '김OO', program: 'AI 부트캠프 3기', stage: '서류' },
  { name: '이OO', program: 'AI 부트캠프 3기', stage: '면접' },
  { name: '박OO', program: '데이터 분석 2기', stage: '최종합격' },
];

const STAGES = ['대기', '서류', '면접', '최종합격'].map((stage) => ({
  value: stage,
  label: stage,
}));

/** 엑셀 · 일괄 변경 · 미리보기 — 여러 메뉴가 함께 쓰는 공용 모달 */
export function OverlayExtrasDoc() {
  const [isExcelOpen, setIsExcelOpen] = useState(false);
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [stage, setStage] = useState('');

  return (
    <>
      <DocHeader
        title="엑셀 · 일괄 변경 · 미리보기"
        description="여러 메뉴에서 같은 일을 하는 모달입니다. 화면마다 새로 만들지 말고 이 컴포넌트를 씁니다."
      />

      <DocSection
        title="ExcelDownloadDialog"
        description="받을 열을 고르고 미리 본 뒤 엑셀로 내려받습니다. 선택한 행이 있으면 선택한 것만, 없으면 전체를 받습니다."
      >
        <Preview
          code={`<ExcelDownloadDialog
  columns={[{ key: '이름', get: (row) => row.name }, …]}
  rows={rows}
  selectedCount={selected.length}
  sheetName="지원자"
  fileName="지원자_목록"
  onClose={close}
/>`}
        >
          <Button variant="secondary" onClick={() => setIsExcelOpen(true)}>
            엑셀 다운로드 열기
          </Button>
        </Preview>
        {isExcelOpen ? (
          <ExcelDownloadDialog<SampleRow>
            columns={[
              { key: '이름', get: (row) => row.name },
              { key: '교육과정', get: (row) => row.program },
              { key: '단계', get: (row) => row.stage },
            ]}
            rows={SAMPLE_ROWS}
            sheetName="예시"
            fileName="디자인시스템_예시"
            onClose={() => setIsExcelOpen(false)}
          />
        ) : null}
      </DocSection>

      <DocSection
        title="BulkValueChangeModal"
        description="선택한 행들의 값 하나(단계·상태 등)를 한 번에 바꿉니다."
      >
        <Preview
          code={`<BulkValueChangeModal
  open={open}
  title="단계 일괄 변경"
  label="바꿀 단계"
  options={stageOptions}
  value={stage}
  onChange={setStage}
  onSave={save}
  onClose={close}
/>`}
        >
          <Button variant="secondary" onClick={() => setIsBulkOpen(true)}>
            일괄 변경 열기
          </Button>
        </Preview>
        <BulkValueChangeModal
          open={isBulkOpen}
          title="단계 일괄 변경"
          label="바꿀 단계"
          options={STAGES}
          value={stage}
          onChange={setStage}
          saveDisabled={!stage}
          onSave={() => setIsBulkOpen(false)}
          onClose={() => setIsBulkOpen(false)}
        />
      </DocSection>

      <DocSection title="그 밖의 공용 오버레이">
        <PropTable
          rows={[
            [
              'FilePreviewModal',
              'fileName · url',
              '첨부 파일 미리보기(이미지 · PDF)와 내려받기',
            ],
            [
              'ImageLightbox',
              'src · name',
              '이미지를 어두운 바탕에 크게. Esc · 바깥 클릭으로 닫힘',
            ],
            [
              'HtmlPreviewModal',
              'html | src',
              '상세페이지를 기기 폭(PC · 태블릿 · 모바일)별로 미리보기',
            ],
            [
              'DuplicateRecipientDialog',
              'groups',
              '문자 보내기 전 같은 번호를 한 번만 보낼지 물음',
            ],
            [
              'AnchoredPopover',
              'anchorRef · width',
              '버튼 아래에 붙어 뜨는 작은 창. 화면 끝에서 위치를 맞춤',
            ],
            [
              'ModalPortal',
              '—',
              '직접 만든 fixed inset-0 오버레이를 body 로 옮김',
            ],
          ]}
        />
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '엑셀 받기는 항상 ExcelDownloadDialog 를 거쳐 열 선택 → 미리보기 → 받기 순서로 합니다.',
            '여러 행의 값을 바꾸는 일은 BulkValueChangeModal, 되돌리기 어려운 일은 ConfirmModal 로 한 번 더 묻습니다.',
            '이미지는 ImageLightbox, 그 밖의 첨부는 FilePreviewModal 로 엽니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
