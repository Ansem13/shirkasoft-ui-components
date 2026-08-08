/* Theme — import theme.css in your global styles.css:
   @import '@shirkasoft/ui-components/theme.css';
   Override --shk-* CSS variables at :root or .dark to theme.
*/
export { TextFieldComponent } from './lib/text-field/text-field.component';
export { NotificationComponent } from './lib/notification/notification.component';
export type { NotificationPosition } from './lib/notification/notification.component';
export { NotificationService } from './lib/notification/notification.service';
export type { Notification } from './lib/notification/notification.service';
export { ToggleComponent } from './lib/toggle/toggle.component';
export { PriceInputComponent } from './lib/price-input/price-input.component';
export { DatePickerComponent } from './lib/date-picker/date-picker.component';
export type { DatePickerView } from './lib/date-picker/date-picker.component';
export { ConfirmDialogComponent } from './lib/confirm-dialog/confirm-dialog.component';
export { ConfirmDialogService } from './lib/confirm-dialog/confirm-dialog.service';
export type { ConfirmConfig } from './lib/confirm-dialog/confirm-dialog.service';
export { ModalComponent } from './lib/modal/modal.component';
export { ModalService } from './lib/modal/modal.service';
export type { ModalConfig } from './lib/modal/modal.service';
export { SelectComponent } from './lib/select/select.component';
export type { SelectOption } from './lib/select/select.component';
export { FileUploadComponent } from './lib/file-upload/file-upload.component';
export type { FileUploadError } from './lib/file-upload/file-upload.component';
export { TableComponent } from './lib/table/table.component';
export type {
  Column,
  TableAction,
  RowAction,
  PageChangeEvent,
  FilterChangeEvent,
} from './lib/table/table.component';
export { TooltipComponent } from './lib/tooltip/tooltip.component';
export { SidebarComponent } from './lib/sidebar/sidebar.component';
export type { SidebarItem, SidebarGroup } from './lib/sidebar/sidebar.component';
export { RailSidebarComponent } from './lib/rail-sidebar/rail-sidebar.component';
export type {
  RailSidebarItem,
  RailSidebarSection,
  RailSidebarSectionEvent,
} from './lib/rail-sidebar/rail-sidebar.component';
export { ChartComponent } from './lib/chart/chart.component';
export { COLOR_PALETTE, readThemeColors } from './lib/chart/chart.utils';
export { TimelineComponent } from './lib/timeline/timeline.component';
export {
  DEFAULT_MARKER_GRADIENTS,
  DEFAULT_SUPPLIER_TYPE_ICONS,
  DEFAULT_SUPPLIER_ICON_COLORS,
} from './lib/timeline/timeline.component';
export type {
  TimelineItem,
  TimelineSubItem,
  TimelineMeta,
  TimelineAction,
  TimelineItemAction,
  TimelineSubItemAction,
  TimelineAlignment,
  TimelineMarkerSize,
} from './lib/timeline/timeline.component';
export { FieldsetComponent } from './lib/fieldset/fieldset.component';
export type { FieldsetHeaderAction } from './lib/fieldset/fieldset.component';
export { WizardComponent, ShkWizardStepContent } from './lib/wizard/wizard.component';
export type { WizardStep } from './lib/wizard/wizard.component';
export { SkeletonComponent } from './lib/skeleton/skeleton.component';
export type { SkeletonShape, SkeletonAnimation } from './lib/skeleton/skeleton.component';
export { TagComponent } from './lib/tag/tag.component';
export type { TagSeverity } from './lib/tag/tag.component';
export { ButtonComponent } from './lib/button/button.component';
export type { ButtonSeverity, ButtonSize, ButtonIconPosition } from './lib/button/button.component';
export { KnobComponent } from './lib/knob/knob.component';
export {
  LoadingSpinnerComponent,
  LoadingBarComponent,
  LoadingOverlayComponent,
  LoadingDotsComponent,
} from './lib/loading';
export type { LoadingOverlayBackdrop } from './lib/loading';
export {
  TabsComponent,
  TablistComponent,
  TabComponent,
  TabpanelsComponent,
  TabPanelComponent,
} from './lib/tabs';
export { BreadcrumbComponent } from './lib/breadcrumb';
export type { BreadcrumbSeparator } from './lib/breadcrumb';
export { BreadcrumbService } from './lib/breadcrumb';
export type { BreadcrumbItem } from './lib/breadcrumb';
