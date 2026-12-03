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
} from 'shirkasoft-ui-components/icons';
import { ICON_BY_NAME } from 'shirkasoft-ui-components/icons';
import type { IconNode } from 'shirkasoft-ui-components/icons';

/** Maps the icon names used across the library to their SVG data. */
export const ICONS: Record<string, IconNode> = {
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
 * True when `icon` is a per-item resolver function such as `(row) => 'pencil'`.
 *
 * Classes are functions too, but must never be called: a v1 `@lucide/angular`
 * component passed by an app that has not migrated yet would throw
 * "Class constructor cannot be invoked without 'new'". Those fall through to
 * `getIcon()`, which renders the fallback icon instead.
 */
export function isIconResolver(icon: unknown): icon is (...args: any[]) => unknown {
  return typeof icon === 'function' && !/^class[\s{]/.test(Function.prototype.toString.call(icon));
}

/**
 * Resolves the icon passed to a component into SVG data.
 * Accepts a registered string name or an icon node array.
 */
export function getIcon(icon?: any, fallback: any = LucideCircleQuestionMark): IconNode | null {
  if (!icon) return null;
  if (typeof icon === 'string') {
    return ICONS[icon] ?? ICON_BY_NAME[icon] ?? fallback;
  }
  if (Array.isArray(icon)) {
    return icon;
  }
  return fallback;
}