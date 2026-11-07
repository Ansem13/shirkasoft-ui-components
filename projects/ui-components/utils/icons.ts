/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import {
  LucideArrowDown,
  LucideArrowLeft,
  LucideArrowUp,
  LucideArrowUpDown,
  LucideCalendarDays,
  LucideCheck,
  LucideChevronDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideChevronsLeft,
  LucideChevronsRight,
  LucideCircleQuestionMark,
  LucideCirclePlus,
  LucideDownload,
  LucideEllipsisVertical,
  LucideEye,
  LucideEyeOff,
  LucideFile,
  LucideFileSpreadsheet,
  LucideFileText,
  LucideFunnel,
  LucideGlobe,
  LucideLanguages,
  LucideInbox,
  LucideInfo,
  LucideLoader,
  LucideLoaderCircle,
  LucideLogOut,
  LucideMaximize2,
  LucideMenu,
  LucideMinimize2,
  LucidePanelRight,
  LucidePlus,
  LucideRefreshCw,
  LucideSearch,
  LucideTrash2,
  LucideTriangleAlert,
  LucideUpload,
  LucideX,
} from '@lucide/angular';

/** Maps the icon names used across the library to their Lucide component. */
export const ICONS: Record<string, any> = {
  'arrow-left': LucideArrowLeft,
  'arrow-down': LucideArrowDown,
  'arrow-up': LucideArrowUp,
  'arrow-up-down': LucideArrowUpDown,
  check: LucideCheck,
  'calendar-days': LucideCalendarDays,
  'chevron-down': LucideChevronDown,
  'chevron-left': LucideChevronLeft,
  'chevron-right': LucideChevronRight,
  'chevrons-left': LucideChevronsLeft,
  'chevrons-right': LucideChevronsRight,
  'circle-help': LucideCircleQuestionMark,
  'circle-plus': LucideCirclePlus,
  download: LucideDownload,
  'ellipsis-vertical': LucideEllipsisVertical,
  eye: LucideEye,
  'eye-off': LucideEyeOff,
  file: LucideFile,
  'file-spreadsheet': LucideFileSpreadsheet,
  'file-text': LucideFileText,
  filter: LucideFunnel,
  globe: LucideGlobe,
  languages: LucideLanguages,
  inbox: LucideInbox,
  info: LucideInfo,
  loader: LucideLoader,
  'loader-circle': LucideLoaderCircle,
  'log-out': LucideLogOut,
  'maximize-2': LucideMaximize2,
  menu: LucideMenu,
  'minimize-2': LucideMinimize2,
  'panel-right': LucidePanelRight,
  plus: LucidePlus,
  refresh: LucideRefreshCw,
  search: LucideSearch,
  'trash-2': LucideTrash2,
  'triangle-alert': LucideTriangleAlert,
  upload: LucideUpload,
  x: LucideX,
};

/**
 * Resolves the icon passed to a component into a lucide component.
 * Accepts a registered string name, an existing lucide component or a LucideIconData object.
 */
export function getIcon(icon?: any, fallback: any = LucideCircleQuestionMark): any {
  if (!icon) return null;
  if (typeof icon === 'string') {
    return ICONS[icon] ?? fallback;
  }
  if (typeof icon === 'function') {
    return icon;
  }
  return fallback;
}