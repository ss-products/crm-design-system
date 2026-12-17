'use client';

import { useState } from 'react';
import ConfirmModal from '@ss-products/crm-design-system/components/ConfirmModal';
import Modal from '@ss-products/crm-design-system/components/Modal';
import { Button } from '@ss-products/crm-design-system/components/Button';
import { LoadingSpinner } from '@ss-products/crm-design-system/components/LoadingSpinner';
import { Toast } from '@ss-products/crm-design-system/components/Toast';
import { WarningBanner } from '@ss-products/crm-design-system/components/WarningBanner';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

export function ToastDoc() {
  const [toast, setToast] = useState<'success' | 'error' | null>(null);

  return (
    <>
      <DocHeader
        title="Toast"
        description="저장·삭제처럼 끝난 작업의 결과를 알립니다. 화면을 가리지 않고 잠깐 떴다 사라집니다."
      />

      <DocSection title="성공 · 실패">
        <Preview
          code={`{toast ? (
  <Toast message="공지사항을 등록했어요." variant="success" onClose={clearToast} />
) : null}`}
        >
          <Button variant="secondary" onClick={() => setToast('success')}>
            성공 토스트 보기
          </Button>
          <Button variant="secondary" onClick={() => setToast('error')}>
            실패 토스트 보기
          </Button>
        </Preview>
        {toast ? (
          <Toast
            message={
              toast === 'success'
                ? '공지사항을 등록했어요.'
                : '저장에 실패했습니다.'
            }
            variant={toast}
            onClose={() => setToast(null)}
          />
        ) : null}
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '모든 토스트는 화면 오른쪽 위, 상단 바에서 72px 아래(페이지 타이틀 줄 아래)에 뜹니다. 화면마다 따로 만든 토스트도 같은 자리에 둡니다.',
            '성공은 variant="success", 실패는 "error" 로 명시합니다.',
            '문구는 한 문장으로, 무엇이 끝났는지만 적습니다.',
            '저장 뒤 화면을 옮길 때는 토스트를 잠깐 보여 준 뒤 이동합니다.',
            '입력값이 잘못된 경우처럼 고쳐야 하는 문제는 토스트 대신 입력 아래 문구나 WarningBanner 를 씁니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function WarningBannerDoc() {
  return (
    <>
      <DocHeader
        title="WarningBanner"
        description="지금 화면에서 바로 고쳐야 하는 주의 사항을 그 자리에 보여 줍니다. 아이콘만 노랑이고 글자는 검정입니다."
      />

      <DocSection title="기본">
        <Preview
          className="!flex-col !items-stretch"
          code={`<WarningBanner message="노출 종료일이 시작일보다 빠릅니다." />`}
        >
          <WarningBanner
            className="m-0"
            message="노출 종료일이 시작일보다 빠릅니다."
          />
        </Preview>
      </DocSection>

      <DocSection
        title="조치 버튼"
        description="바로 할 수 있는 행동이 있으면 오른쪽에 둡니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<WarningBanner
  message="노출기간이 종료되어 홈페이지에 보이지 않습니다."
  action={<button type="button">비공개로 설정</button>}
/>`}
        >
          <WarningBanner
            className="m-0"
            message="노출기간이 종료되어 홈페이지에 보이지 않습니다. 기간을 늘리거나 비공개로 바꿔 주세요."
            action={
              <button
                type="button"
                className="text-ink-950 hover:bg-ink-50 inline-flex h-7 items-center rounded-md bg-white px-2.5 text-xs font-semibold transition"
              >
                노출기간 수정
              </button>
            }
          />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '지금 할 수 없는 이유나 다음에 할 일을 알릴 때는 같은 모양의 파란 InfoBanner 를 씁니다(예: "상세페이지와 썸네일을 등록해야 공개할 수 있습니다."). 빨간 WarningBanner 는 데이터가 사라지거나 노출이 끝나는 등 주의가 필요할 때만 씁니다.',
            '폼 검증 실패·기간 충돌처럼 그 자리에서 고쳐야 하는 내용에 씁니다.',
            '문구는 무엇이 문제인지와 어떻게 하면 되는지를 함께 적습니다.',
            '같은 화면에 배너를 여러 개 띄우지 않습니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function ModalDoc() {
  const [open, setOpen] = useState<'confirm' | 'danger' | 'modal' | null>(null);

  return (
    <>
      <DocHeader
        title="Modal · Confirm"
        description="되돌리기 어려운 행동은 ConfirmModal 로 한 번 더 묻습니다. 경고 성격이면 확인 버튼을 빨강으로 둡니다."
      />

      <DocSection title="ConfirmModal">
        <Preview
          code={`<ConfirmModal
  title="작성을 중단할까요?"
  description="저장하지 않은 내용은 사라집니다."
  confirmLabel="나가기"
  confirmVariant="danger"
  onConfirm={leave}
  onClose={close}
/>`}
        >
          <Button variant="secondary" onClick={() => setOpen('confirm')}>
            기본(파랑) 열기
          </Button>
          <Button variant="secondary" onClick={() => setOpen('danger')}>
            경고(빨강) 열기
          </Button>
          <Button variant="secondary" onClick={() => setOpen('modal')}>
            Modal 열기
          </Button>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '삭제·휴지통 이동·작성 중단처럼 되돌리기 어려운 행동에는 반드시 확인을 받습니다.',
            '경고 모달의 확인 버튼은 confirmVariant="danger"(빨강)로 둡니다.',
            '모달 안 버튼은 공용 Button 과 같은 모양(md: h-10 · rounded-lg, sm·아이콘: h-8 · rounded-md)을 씁니다.',
            '제목은 질문으로, 설명에는 그 결과를 한 줄로 적습니다.',
            '모달은 body 로 포털되어 사이드바·탭바 위에 뜹니다. 화면 안에서 직접 그리지 않습니다.',
          ]}
        />
      </DocSection>

      {open === 'confirm' ? (
        <ConfirmModal
          title="이 공지를 복원할까요?"
          description="복원하면 목록에서 다시 볼 수 있습니다."
          confirmLabel="복원"
          onConfirm={() => setOpen(null)}
          onClose={() => setOpen(null)}
        />
      ) : null}
      {open === 'danger' ? (
        <ConfirmModal
          title="작성을 중단할까요?"
          description="저장하지 않은 내용은 사라집니다."
          confirmLabel="나가기"
          cancelLabel="계속 작성"
          confirmVariant="danger"
          onConfirm={() => setOpen(null)}
          onClose={() => setOpen(null)}
        />
      ) : null}
      {open === 'modal' ? (
        <Modal onClose={() => setOpen(null)} width="w-[420px]">
          <p className="text-b2-sb text-ink-950 mb-1.5">카테고리 관리</p>
          <p className="text-b3-r text-ink-700 mb-6">
            입력·목록처럼 내용이 있는 창은 Modal 을 그대로 씁니다.
          </p>
          <div className="flex justify-end">
            <Button size="sm" onClick={() => setOpen(null)}>
              닫기
            </Button>
          </div>
        </Modal>
      ) : null}
    </>
  );
}

export function SkeletonDoc() {
  return (
    <>
      <DocHeader
        title="Skeleton · Spinner"
        description="화면 전체를 기다릴 때는 스켈레톤, 버튼 안처럼 좁은 자리에는 스피너를 씁니다."
      />

      <DocSection
        title="Skeleton"
        description="실제 화면과 같은 자리·크기로 둡니다. 상단바 → 본문 순서를 그대로 지킵니다."
      >
        <Preview className="!flex-col !items-stretch">
          <div className="w-full animate-pulse">
            <div className="bg-ink-100 h-4 w-40 rounded" />
            <div className="bg-ink-100 mt-3 h-8 w-64 rounded" />
            <div className="bg-ink-100 mt-6 h-12 w-full rounded-xl" />
            <div className="bg-ink-100 mt-3 h-12 w-full rounded-xl" />
          </div>
        </Preview>
      </DocSection>

      <DocSection title="Spinner">
        <Preview
          code={`<Button disabled><LoadingSpinner /> 저장 중...</Button>`}
        >
          <Button disabled>
            <LoadingSpinner /> 저장 중...
          </Button>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '등록·수정·상세 화면은 loading.tsx 에 스켈레톤을 둬 화면 전환이 끊기지 않게 합니다.',
            '목록 안에서 다시 불러올 때는 "불러오는 중..." 한 줄로 충분합니다.',
            '버튼을 누른 뒤에는 버튼을 비활성으로 두고 글자로 상태를 알립니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
