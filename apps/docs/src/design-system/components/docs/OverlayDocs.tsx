'use client';

import { useState } from 'react';
import { Info } from 'lucide-react';
import { Button } from '@ss-products/crm-design-system/components/Button';
import { ContentPanel } from '@ss-products/crm-design-system/components/ContentPanel';
import { DetailCard, DetailInfoRow } from '@ss-products/crm-design-system/components/DetailCard';
import { HoverTooltip } from '@ss-products/crm-design-system/components/HoverTooltip';
import { InfoBanner } from '@ss-products/crm-design-system/components/InfoBanner';
import { SaveCompleteModal } from '@ss-products/crm-design-system/components/SaveCompleteModal';
import { SavingOverlay } from '@ss-products/crm-design-system/components/SavingOverlay';
import { DocHeader, DocSection, Preview, RuleList } from '../DocPage';

export function HoverTooltipDoc() {
  return (
    <>
      <DocHeader
        title="HoverTooltip"
        description="호버·포커스 시 짧은 안내를 보여 줍니다. 비활성 버튼에 이유를 알려 줄 때 주로 씁니다."
      />

      <DocSection
        title="기본"
        description="placement 로 위·아래를 고릅니다. message 가 없으면 감싸지 않은 것처럼 동작합니다."
      >
        <Preview
          code={`<HoverTooltip message="체크한 회원이 없어 보낼 수 없어요.">
  <Button disabled>문자 보내기</Button>
</HoverTooltip>`}
        >
          <HoverTooltip message="체크한 회원이 없어 보낼 수 없어요.">
            <Button disabled>문자 보내기</Button>
          </HoverTooltip>
          <HoverTooltip message="아래쪽에 뜨는 안내입니다." placement="bottom">
            <span className="text-ink-800 inline-flex items-center gap-1 text-sm">
              <Info className="h-4 w-4" strokeWidth={1.75} />
              도움말
            </span>
          </HoverTooltip>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '툴팁은 body 로 포털되어 부모의 overflow 에 잘리지 않고, 화면 끝에서는 안쪽으로 밀려 납니다.',
            '문구는 한 문장으로 짧게 적습니다. 긴 설명은 InfoBanner 로 화면에 둡니다.',
            '비활성 버튼에는 왜 누를 수 없는지 툴팁으로 알려 줍니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function InfoBannerDoc() {
  return (
    <>
      <DocHeader
        title="InfoBanner"
        description="지금 할 수 없는 이유나 다음에 할 일을 알려 주는 파란 배너입니다. WarningBanner 와 모양이 같고 색만 다릅니다."
      />

      <DocSection title="기본 · 조치 버튼">
        <Preview
          className="!flex-col !items-stretch !gap-3"
          code={`<InfoBanner
  message="보관된 교육과정은 수정할 수 없어요."
  action={<Button size="sm" variant="secondary">보관 해제</Button>}
/>`}
        >
          <InfoBanner message="체크한 회원에게만 문자가 발송됩니다." />
          <InfoBanner
            message="보관된 교육과정은 수정할 수 없어요."
            action={
              <Button size="sm" variant="secondary">
                보관 해제
              </Button>
            }
          />
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '안내·다음 할 일은 InfoBanner(파랑), 위험·오류는 WarningBanner(빨강)를 씁니다.',
            'message 가 비어 있으면 아무것도 그리지 않으므로 조건문으로 감싸지 않아도 됩니다.',
            '조치 버튼은 action 에 sm 크기로 하나만 둡니다.',
          ]}
        />
      </DocSection>
    </>
  );
}

export function SaveFeedbackDoc() {
  const [isCompleteOpen, setIsCompleteOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const showSaving = () => {
    setIsSaving(true);
    window.setTimeout(() => setIsSaving(false), 1500);
  };

  return (
    <>
      <DocHeader
        title="SavingOverlay · SaveCompleteModal"
        description="저장·전송 중에는 SavingOverlay 로 화면을 잠그고, 끝나면 SaveCompleteModal 로 완료를 알립니다."
      />

      <DocSection
        title="SavingOverlay"
        description="닫는 버튼이 없습니다. 미리보기는 1.5초 뒤 자동으로 닫힙니다."
      >
        <Preview
          code={`<SavingOverlay open={isSaving} message="저장하고 있어요" />`}
        >
          <Button variant="secondary" onClick={showSaving}>
            저장 중 화면 보기
          </Button>
        </Preview>
      </DocSection>

      <DocSection
        title="SaveCompleteModal"
        description="버튼 하나짜리 완료 안내입니다. 확인을 누르면 보통 목록으로 돌아갑니다."
      >
        <Preview
          code={`<SaveCompleteModal
  open={isOpen}
  message="교육과정이 등록되었어요"
  description="목록에서 확인할 수 있어요."
  onConfirm={goToList}
/>`}
        >
          <Button variant="secondary" onClick={() => setIsCompleteOpen(true)}>
            완료 모달 열기
          </Button>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '둘 다 body 로 포털되어 탭바·사이드바까지 덮습니다. 화면 안에서 직접 그리지 않습니다.',
            '저장이 끝나면 SavingOverlay 를 먼저 닫고 SaveCompleteModal 을 엽니다.',
            '짧은 결과 알림(복사됨 등)은 모달 대신 Toast 를 씁니다.',
          ]}
        />
      </DocSection>

      <SavingOverlay open={isSaving} message="저장하고 있어요" />
      <SaveCompleteModal
        open={isCompleteOpen}
        message="교육과정이 등록되었어요"
        description="목록에서 확인할 수 있어요."
        onConfirm={() => setIsCompleteOpen(false)}
      />
    </>
  );
}

export function PanelDoc() {
  return (
    <>
      <DocHeader
        title="ContentPanel · DetailCard"
        description="화면 본문을 감싸는 흰 패널과, 목록 펼침 상세에 쓰는 라벨+값 카드입니다."
      />

      <DocSection
        title="ContentPanel"
        description="회색 배경 위에 올리는 흰 본문 영역입니다. as='section' 으로 의미를 줄 수 있습니다."
      >
        <Preview
          className="bg-ink-100 !flex-col !items-stretch"
          code={`<ContentPanel as="section">
  <h2 className="text-b2-sb">기본 정보</h2>
  ...
</ContentPanel>`}
        >
          <ContentPanel as="section">
            <h2 className="text-b2-sb text-ink-950">기본 정보</h2>
            <p className="text-b3-r text-ink-700 mt-1">
              본문 내용이 이 안에 들어갑니다.
            </p>
          </ContentPanel>
        </Preview>
      </DocSection>

      <DocSection
        title="DetailCard · DetailInfoRow"
        description="배너·팝업 목록의 펼침 상세가 같은 모양을 씁니다."
      >
        <Preview
          className="!flex-col !items-stretch"
          code={`<DetailCard label="노출 정보">
  <DetailInfoRow label="노출 기간">2026.12.01 ~ 2026.12.31</DetailInfoRow>
</DetailCard>`}
        >
          <div className="grid grid-cols-2 gap-3">
            <DetailCard label="링크">https://example.com/event</DetailCard>
            <DetailCard label="노출 정보">
              <DetailInfoRow label="노출 기간">
                2026.12.01 ~ 2026.12.31
              </DetailInfoRow>
              <DetailInfoRow label="정렬">가운데</DetailInfoRow>
            </DetailCard>
          </div>
        </Preview>
      </DocSection>

      <DocSection title="규칙">
        <RuleList
          items={[
            '본문 영역마다 흰 박스를 새로 만들지 않고 ContentPanel 을 씁니다.',
            '상세 카드 배경은 DETAIL_CARD_CLASS 를 그대로 씁니다. 색을 따로 정하지 않습니다.',
            '라벨은 회색 작은 글씨, 값은 진한 글씨로 둡니다.',
          ]}
        />
      </DocSection>
    </>
  );
}
