'use client';

import type { ComponentType } from 'react';
import { AiSuggestCardDoc } from './AiSuggestCardDoc';
import { AnalyticsDoc } from './AnalyticsDoc';
import {
  DropdownSelectDoc,
  ListExtrasDoc,
  PageHeaderDoc,
  RadioGroupDoc,
  RowMoreMenuDoc,
} from './ControlExtraDocs';
import { FilterChipsDoc } from './FilterChipsDoc';
import { EmptyStateDoc, LayerMotionDoc } from './FoundationExtraDocs';
import { AiExtrasDoc, GuideBubbleDoc, LoadingScreenDoc } from './GuideAiDocs';
import { OverlayExtrasDoc } from './OverlayExtraDocs';
import { BadgeDoc } from './BadgeDoc';
import { ButtonDoc } from './ButtonDoc';
import { ColorDoc } from './ColorDoc';
import {
  CheckboxDoc,
  GroupedSelectDoc,
  RadioDoc,
  SelectDoc,
  TextFieldDoc,
  ToggleDoc,
} from './FormDocs';
import {
  ModalDoc,
  SkeletonDoc,
  ToastDoc,
  WarningBannerDoc,
} from './FeedbackDocs';
import {
  ExpandableListDoc,
  SegmentedFilterDoc,
} from './HistoryDocs';
import { IconDoc } from './IconDoc';
import { ListLayoutDoc, RowActionsDoc } from './ListLayoutDoc';
import { RulesDoc } from './RulesDoc';
import { SpacingDoc } from './SpacingDoc';
import { TypographyDoc } from './TypographyDoc';
import { DateTimeDoc, MultiSelectDoc } from './InputDocs';
import { FormFieldDoc, TabsDoc, UploaderDoc } from './FieldDocs';
import {
  HoverTooltipDoc,
  InfoBannerDoc,
  PanelDoc,
  SaveFeedbackDoc,
} from './OverlayDocs';

import {
  ListPageShellDoc,
  ListSummaryBarDoc,
  ListTableDoc,
  ListToolbarDoc,
} from './ListComponentDocs';
import {
  BulkActionBarDoc,
  ColumnFilterDoc,
  FilterDropdownDoc,
  FloatingActionBarDoc,
  PageSizeSelectorDoc,
  PaginationDoc,
} from './ListControlDocs';
import {
  ArchivedEditNoticeDoc,
  TrashTitleBadgeDoc,
  TrashViewDoc,
} from './TrashStateDocs';
/** slug → 문서 컴포넌트. 좌측 메뉴(doc-nav.ts)와 같은 slug 를 씁니다. */
const DOC_COMPONENTS: Record<string, ComponentType> = {
  rules: RulesDoc,
  color: ColorDoc,
  typography: TypographyDoc,
  spacing: SpacingDoc,
  icon: IconDoc,
  button: ButtonDoc,
  badge: BadgeDoc,
  'row-actions': RowActionsDoc,
  'ai-suggest': AiSuggestCardDoc,
  'text-field': TextFieldDoc,
  select: SelectDoc,
  'grouped-select': GroupedSelectDoc,
  checkbox: CheckboxDoc,
  radio: RadioDoc,
  toggle: ToggleDoc,
  'list-layout': ListLayoutDoc,
  'expandable-list': ExpandableListDoc,
  'segmented-filter': SegmentedFilterDoc,
  toast: ToastDoc,
  'warning-banner': WarningBannerDoc,
  modal: ModalDoc,
  skeleton: SkeletonDoc,
  'multi-select': MultiSelectDoc,
  'date-time': DateTimeDoc,
  'form-field': FormFieldDoc,
  uploader: UploaderDoc,
  tabs: TabsDoc,
  'hover-tooltip': HoverTooltipDoc,
  'info-banner': InfoBannerDoc,
  'save-feedback': SaveFeedbackDoc,
  panel: PanelDoc,
  'list-page-shell': ListPageShellDoc,
  'list-toolbar': ListToolbarDoc,
  'list-summary-bar': ListSummaryBarDoc,
  'list-table': ListTableDoc,
  pagination: PaginationDoc,
  'page-size': PageSizeSelectorDoc,
  'column-filter': ColumnFilterDoc,
  'filter-dropdown': FilterDropdownDoc,
  'bulk-action-bar': BulkActionBarDoc,
  'floating-action-bar': FloatingActionBarDoc,
  'trash-view': TrashViewDoc,
  'trash-title-badge': TrashTitleBadgeDoc,
  'archived-edit-notice': ArchivedEditNoticeDoc,
  'layer-motion': LayerMotionDoc,
  'empty-state': EmptyStateDoc,
  'row-more-menu': RowMoreMenuDoc,
  'dropdown-select': DropdownSelectDoc,
  'radio-group': RadioGroupDoc,
  'page-header': PageHeaderDoc,
  'list-extras': ListExtrasDoc,
  'filter-chips': FilterChipsDoc,
  'overlay-extras': OverlayExtrasDoc,
  'loading-screen': LoadingScreenDoc,
  analytics: AnalyticsDoc,
  'ai-extras': AiExtrasDoc,
  'guide-bubble': GuideBubbleDoc,
};

export { DOC_COMPONENTS };
