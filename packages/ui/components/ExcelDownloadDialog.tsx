'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { loadXlsx } from '../utils/load-xlsx';
import Modal from './Modal';
import { Checkbox } from './Checkbox';
import { Button } from './Button';

export type ExcelColumn<T> = { key: string; get: (row: T) => string | number };

const PREVIEW_LIMIT = 8;

/**
 * 엑셀 다운로드 공용 다이얼로그 — 컬럼 선택 + 다운로드 미리보기.
 * 회원 관리·기업 관리(기업 / 기업 담당자) 등 모든 목록의 엑셀 다운로드가 이 모달을 씁니다.
 * rows 는 이미 선택/필터가 반영된 대상 목록을 넘긴다.
 */
export function ExcelDownloadDialog<T>({
  title = '엑셀 다운로드',
  columns,
  rows,
  countUnit = '건',
  selectedCount,
  totalCount,
  emptyText = '다운로드할 대상이 없습니다.',
  sheetName,
  fileName,
  onClose,
  onDownloaded,
}: {
  title?: string;
  columns: Array<ExcelColumn<T>>;
  rows: T[];
  countUnit?: string;
  /** 목록에서 선택한 건수 — 0보다 크면 부제에 "선택 N건"을 함께 보여 줍니다. */
  selectedCount?: number;
  /** 목록 전체 건수 — 없으면 rows 길이를 씁니다. */
  totalCount?: number;
  emptyText?: string;
  sheetName: string;
  fileName: string;
  onClose: () => void;
  onDownloaded?: (message: string) => void;
}) {
  const columnKeys = columns.map((column) => column.key);
  const [selected, setSelected] = useState<string[]>(columnKeys);

  const activeColumns = columns.filter((column) =>
    selected.includes(column.key),
  );
  const previewRows = rows
    .slice(0, PREVIEW_LIMIT)
    .map((row) => activeColumns.map((column) => String(column.get(row))));

  const format = (value: number) =>
    `${value.toLocaleString('ko-KR')}${countUnit}`;
  const total = totalCount ?? rows.length;
  const subtitle = selectedCount
    ? `선택 ${format(selectedCount)} / 전체 ${format(total)}`
    : `전체 ${format(total)}`;

  const allChecked = selected.length === columnKeys.length;
  const someChecked = selected.length > 0 && !allChecked;

  const toggleColumn = (key: string, checked: boolean) =>
    setSelected((current) =>
      checked
        ? columnKeys.filter((item) => current.includes(item) || item === key)
        : current.filter((item) => item !== key),
    );

  const handleDownload = async () => {
    if (!activeColumns.length || !rows.length) return;
    const header = activeColumns.map((column) => column.key);
    const body = rows.map((row) =>
      activeColumns.map((column) => column.get(row)),
    );
    const XLSX = await loadXlsx();
    const sheet = XLSX.utils.aoa_to_sheet([header, ...body]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, sheetName);
    XLSX.writeFile(workbook, `${fileName}.xlsx`);
    onDownloaded?.('엑셀 파일이 다운로드되었습니다.');
    onClose();
  };

  return (
    <Modal onClose={onClose} width="w-[min(760px,calc(100vw-32px))]">
      <div
        className="flex max-h-[calc(90vh-48px)] min-w-0 flex-col"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {/* 헤더 */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-[17px] font-semibold text-ink-950">{title}</h2>
            <p className="mt-1 text-[13px] text-ink-700">{subtitle}</p>
          </div>
          <button
            type="button"
            aria-label="닫기"
            className="-mt-1 -mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
          {/* 컬럼 선택 */}
          <section>
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-ink-950">
                다운로드할 컬럼
              </span>
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-ink-500">
                  {selected.length} / {columnKeys.length}
                </span>
                <Checkbox
                  checked={allChecked}
                  indeterminate={someChecked}
                  onChange={(checked) => setSelected(checked ? columnKeys : [])}
                  className="text-[13px] text-ink-900"
                >
                  전체 선택
                </Checkbox>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-x-4 gap-y-2.5 rounded-lg border border-ink-300 bg-ink-50 px-4 py-3.5 max-[560px]:grid-cols-2">
              {columns.map((column) => (
                <Checkbox
                  key={column.key}
                  checked={selected.includes(column.key)}
                  onChange={(checked) => toggleColumn(column.key, checked)}
                  className="min-w-0 text-[13px] text-ink-900"
                >
                  <span className="truncate">{column.key}</span>
                </Checkbox>
              ))}
            </div>
          </section>

          {/* 미리보기 */}
          <section className="mt-5 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-ink-950">
                미리보기
              </span>
              <span className="text-[12px] text-ink-500">
                상위 {format(previewRows.length)} / 총 {format(rows.length)}
              </span>
            </div>
            <div className="mt-3 overflow-x-auto rounded-lg border border-ink-300">
              {activeColumns.length ? (
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      {activeColumns.map((column, index) => (
                        <th
                          key={`${column.key}-${index}`}
                          className="h-9 border-b border-[#f0f1f3] px-3 text-left text-[12px] font-medium whitespace-nowrap text-ink-700"
                        >
                          {column.key}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {previewRows.length ? (
                      previewRows.map((row, rowIndex) => (
                        <tr key={`preview-${rowIndex}`}>
                          {row.map((cell, cellIndex) => (
                            <td
                              key={`${rowIndex}-${cellIndex}`}
                              className="h-9 border-b border-[#f5f6f8] px-3 text-[12px] whitespace-nowrap text-ink-900"
                            >
                              {cell || '-'}
                            </td>
                          ))}
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          className="px-3 py-8 text-center text-[12px] text-ink-500"
                          colSpan={activeColumns.length}
                        >
                          {emptyText}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              ) : (
                <div className="px-3 py-8 text-center text-[12px] text-ink-500">
                  다운로드할 컬럼을 선택해 주세요.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* 푸터 */}
        <div className="mt-6 flex items-center justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            취소
          </Button>
          <Button
            disabled={!activeColumns.length || !rows.length}
            onClick={handleDownload}
          >
            다운로드
          </Button>
        </div>
      </div>
    </Modal>
  );
}
