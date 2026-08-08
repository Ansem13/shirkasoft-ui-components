import {
  LucideArrowLeft,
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
  LucideEye,
  LucideEyeOff,
  LucideFile,
  LucideFunnel,
  LucideGlobe,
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

export const ICONS: Record<string, any> = {
  'arrow-left': LucideArrowLeft,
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
  eye: LucideEye,
  'eye-off': LucideEyeOff,
  file: LucideFile,
  filter: LucideFunnel,
  globe: LucideGlobe,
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
