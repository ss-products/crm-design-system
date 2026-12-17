'use client';

import {
  AppWindow,
  CircleHelp,
  Download,
  Folder,
  Image as ImageIcon,
  Megaphone,
  MessageSquareQuote,
  Paperclip,
  Pencil,
  Plus,
  Search,
  Settings2,
  Trash2,
} from 'lucide-react';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

const MENU = [
  [ImageIcon, '배너'],
  [CircleHelp, 'FAQ'],
  [MessageSquareQuote, '수강 후기'],
  [Folder, '수강생 결과물'],
  [Megaphone, '공지사항'],
  [AppWindow, '팝업'],
] as const;

const ACTION = [
  [Plus, '등록'],
  [Pencil, '수정'],
  [Trash2, '휴지통 · 삭제'],
  [Download, '다운로드'],
  [Search, '검색'],
  [Settings2, '관리 · 설정'],
  [Paperclip, '첨부'],
] as const;

export function IconDoc() {
  return (
    <>
      <DocHeader
        title="아이콘"
        description="lucide-react 라인 아이콘만 씁니다. 굵기는 1.75(메뉴) 또는 2(버튼 안)로 둡니다."
      />

      <DocSection
        title="메뉴 아이콘"
        description="사이드바와 화면 타이틀에 같은 아이콘을 씁니다."
      >
        <Preview>
          {MENU.map(([Icon, label]) => (
            <div
              key={label}
              className="text-ink-900 flex w-[150px] items-center gap-2 text-sm"
            >
              <Icon className="text-ink-900 h-5 w-5" strokeWidth={1.75} />
              {label}
            </div>
          ))}
        </Preview>
      </DocSection>

      <DocSection title="액션 아이콘">
        <Preview>
          {ACTION.map(([Icon, label]) => (
            <div
              key={label}
              className="text-ink-900 flex w-[150px] items-center gap-2 text-sm"
            >
              <Icon className="text-ink-800 h-4 w-4" strokeWidth={2} />
              {label}
            </div>
          ))}
        </Preview>
      </DocSection>

      <DocSection
        title="색"
        description="메뉴·버튼의 아이콘은 읽히는 밝기로 둡니다. ink-500 은 아이콘 색으로 쓰지 않습니다."
      >
        <Preview>
          {[
            ['text-ink-950', '선택된 메뉴 · 강조'],
            ['text-ink-900', '메뉴 · 입력창 안'],
            ['text-ink-800', '버튼 · 행 액션(기본)'],
          ].map(([tone, label]) => (
            <div
              key={tone}
              className="text-ink-900 flex w-[220px] items-center gap-2 text-sm"
            >
              <Settings2 className={`h-4 w-4 ${tone}`} strokeWidth={2} />
              <span className="text-ink-950 font-medium">{tone}</span>
              <span className="text-ink-700">{label}</span>
            </div>
          ))}
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '같은 뜻에는 같은 아이콘을 씁니다. 사이드바 메뉴 아이콘과 그 화면의 타이틀 아이콘은 같습니다.',
            '크기는 h-4 w-4(본문·버튼), h-5 w-5(타이틀·메뉴)만 씁니다.',
            '메뉴·버튼에 쓰는 아이콘은 ink-800 보다 밝게 두지 않습니다. 비활성(disabled) 상태에서만 더 밝게 둡니다.',
            '아이콘만 있는 버튼에는 aria-label 과 HoverTooltip 을 함께 둡니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
