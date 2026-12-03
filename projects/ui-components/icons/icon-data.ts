/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 *
 * Run `node scripts/generate-icons.mjs` after adding new `LucideX` imports.
 *
 * Lucide icons as plain SVG data instead of Angular components: same visual
 * output, a fraction of the bundle. The exported `LucideX` names are kept so
 * existing imports keep working.
 */
import type { IconNode } from './icon.directive';

/** Icon node data keyed by Lucide component name. */
export const ICON_NODES = {
  /** arrow-down */
  LucideArrowDown: [["path",{"d":"M12 5v14"}],["path",{"d":"m19 12-7 7-7-7"}]],
  /** arrow-left */
  LucideArrowLeft: [["path",{"d":"m12 19-7-7 7-7"}],["path",{"d":"M19 12H5"}]],
  /** arrow-right */
  LucideArrowRight: [["path",{"d":"M5 12h14"}],["path",{"d":"m12 5 7 7-7 7"}]],
  /** arrow-up */
  LucideArrowUp: [["path",{"d":"m5 12 7-7 7 7"}],["path",{"d":"M12 19V5"}]],
  /** arrow-up-down */
  LucideArrowUpDown: [["path",{"d":"m21 16-4 4-4-4"}],["path",{"d":"M17 20V4"}],["path",{"d":"m3 8 4-4 4 4"}],["path",{"d":"M7 4v16"}]],
  /** bell */
  LucideBell: [["path",{"d":"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{"d":"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]],
  /** bot */
  LucideBot: [["path",{"d":"M12 8V4H8"}],["rect",{"width":"16","height":"12","x":"4","y":"8","rx":"2"}],["path",{"d":"M2 14h2"}],["path",{"d":"M20 14h2"}],["path",{"d":"M15 13v2"}],["path",{"d":"M9 13v2"}]],
  /** box */
  LucideBox: [["path",{"d":"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{"d":"m3.3 7 8.7 5 8.7-5"}],["path",{"d":"M12 22V12"}]],
  /** briefcase */
  LucideBriefcase: [["path",{"d":"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"}],["rect",{"width":"20","height":"14","x":"2","y":"6","rx":"2"}]],
  /** building */
  LucideBuilding: [["path",{"d":"M12 10h.01"}],["path",{"d":"M12 14h.01"}],["path",{"d":"M12 6h.01"}],["path",{"d":"M16 10h.01"}],["path",{"d":"M16 14h.01"}],["path",{"d":"M16 6h.01"}],["path",{"d":"M8 10h.01"}],["path",{"d":"M8 14h.01"}],["path",{"d":"M8 6h.01"}],["path",{"d":"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"}],["rect",{"x":"4","y":"2","width":"16","height":"20","rx":"2"}]],
  /** building-complex */
  LucideBuilding2: [["path",{"d":"M10 12h4"}],["path",{"d":"M10 8h4"}],["path",{"d":"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{"d":"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{"d":"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]],
  /** bus */
  LucideBus: [["path",{"d":"M8 6v6"}],["path",{"d":"M15 6v6"}],["path",{"d":"M2 12h19.6"}],["path",{"d":"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"}],["circle",{"cx":"7","cy":"18","r":"2"}],["path",{"d":"M9 18h5"}],["circle",{"cx":"16","cy":"18","r":"2"}]],
  /** calculator */
  LucideCalculator: [["rect",{"width":"16","height":"20","x":"4","y":"2","rx":"2"}],["line",{"x1":"8","x2":"16","y1":"6","y2":"6"}],["line",{"x1":"16","x2":"16","y1":"14","y2":"18"}],["path",{"d":"M16 10h.01"}],["path",{"d":"M12 10h.01"}],["path",{"d":"M8 10h.01"}],["path",{"d":"M12 14h.01"}],["path",{"d":"M8 14h.01"}],["path",{"d":"M12 18h.01"}],["path",{"d":"M8 18h.01"}]],
  /** calendar */
  LucideCalendar: [["path",{"d":"M8 2v3"}],["path",{"d":"M16 2v3"}],["rect",{"x":"3","y":"3","width":"18","height":"18","rx":"2"}],["path",{"d":"M3 9h18"}]],
  /** calendar-check */
  LucideCalendarCheck: [["path",{"d":"M8 2v3"}],["path",{"d":"M16 2v3"}],["rect",{"x":"3","y":"3","width":"18","height":"18","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"m9 15 2 2 4-4"}]],
  /** calendar-days */
  LucideCalendarDays: [["path",{"d":"M8 2v3"}],["path",{"d":"M16 2v3"}],["rect",{"x":"3","y":"3","width":"18","height":"18","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"M8 13h.01"}],["path",{"d":"M12 13h.01"}],["path",{"d":"M16 13h.01"}],["path",{"d":"M8 17h.01"}],["path",{"d":"M12 17h.01"}],["path",{"d":"M16 17h.01"}]],
  /** car */
  LucideCar: [["path",{"d":"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{"cx":"7","cy":"17","r":"2"}],["path",{"d":"M9 17h6"}],["circle",{"cx":"17","cy":"17","r":"2"}]],
  /** chart-column */
  LucideChartColumn: [["path",{"d":"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{"d":"M18 17V9"}],["path",{"d":"M13 17V5"}],["path",{"d":"M8 17v-3"}]],
  /** chart-line */
  LucideChartLine: [["path",{"d":"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{"d":"m19 9-5 5-4-4-3 3"}]],
  /** chart-pie */
  LucideChartPie: [["path",{"d":"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{"d":"M21.21 15.89A10 10 0 1 1 8 2.83"}]],
  /** check */
  LucideCheck: [["path",{"d":"M20 6 9 17l-5-5"}]],
  /** circle-check */
  LucideCheckCircle2: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"m16 9-5.5 5.5L8 12"}]],
  /** chevron-down */
  LucideChevronDown: [["path",{"d":"m6 9 6 6 6-6"}]],
  /** chevron-left */
  LucideChevronLeft: [["path",{"d":"m15 18-6-6 6-6"}]],
  /** chevron-right */
  LucideChevronRight: [["path",{"d":"m9 18 6-6-6-6"}]],
  /** chevrons-left */
  LucideChevronsLeft: [["path",{"d":"m11 17-5-5 5-5"}],["path",{"d":"m18 17-5-5 5-5"}]],
  /** chevrons-right */
  LucideChevronsRight: [["path",{"d":"m6 17 5-5-5-5"}],["path",{"d":"m13 17 5-5-5-5"}]],
  /** circle-check */
  LucideCircleCheck: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"m16 9-5.5 5.5L8 12"}]],
  /** circle-plus */
  LucideCirclePlus: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M8 12h8"}],["path",{"d":"M12 8v8"}]],
  /** circle-question-mark */
  LucideCircleQuestionMark: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5"}],["path",{"d":"M12 17h.01"}]],
  /** circle-x */
  LucideCircleX: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"m15 9-6 6"}],["path",{"d":"m9 9 6 6"}]],
  /** clipboard-check */
  LucideClipboardCheck: [["rect",{"width":"8","height":"4","x":"8","y":"2","rx":"1","ry":"1"}],["path",{"d":"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{"d":"m9 14 2 2 4-4"}]],
  /** clock */
  LucideClock: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 6v6l4 2"}]],
  /** copy */
  LucideCopy: [["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],
  /** cpu */
  LucideCpu: [["path",{"d":"M12 20v2"}],["path",{"d":"M12 2v2"}],["path",{"d":"M17 20v2"}],["path",{"d":"M17 2v2"}],["path",{"d":"M2 12h2"}],["path",{"d":"M2 17h2"}],["path",{"d":"M2 7h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"M20 17h2"}],["path",{"d":"M20 7h2"}],["path",{"d":"M7 20v2"}],["path",{"d":"M7 2v2"}],["rect",{"x":"4","y":"4","width":"16","height":"16","rx":"2"}],["rect",{"x":"8","y":"8","width":"8","height":"8","rx":"1"}]],
  /** dollar-sign */
  LucideDollarSign: [["path",{"d":"M12 3v18"}],["path",{"d":"M17 5H9.5a1 1 0 000 7h5a1 1 0 010 7H6"}]],
  /** download */
  LucideDownload: [["path",{"d":"M12 15V3"}],["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{"d":"m7 10 5 5 5-5"}]],
  /** ellipsis-vertical */
  LucideEllipsisVertical: [["circle",{"cx":"12","cy":"12","r":"1"}],["circle",{"cx":"12","cy":"5","r":"1"}],["circle",{"cx":"12","cy":"19","r":"1"}]],
  /** eye */
  LucideEye: [["path",{"d":"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{"cx":"12","cy":"12","r":"3"}]],
  /** eye-off */
  LucideEyeOff: [["path",{"d":"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{"d":"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{"d":"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{"d":"m2 2 20 20"}]],
  /** file */
  LucideFile: [["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}]],
  /** file-pen-line */
  LucideFileSignature: [["path",{"d":"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"}],["path",{"d":"M14.487 7.858A1 1 0 0 1 14 7V2"}],["path",{"d":"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"}],["path",{"d":"M8 18h1"}]],
  /** file-spreadsheet */
  LucideFileSpreadsheet: [["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M8 13h2"}],["path",{"d":"M14 13h2"}],["path",{"d":"M8 17h2"}],["path",{"d":"M14 17h2"}]],
  /** file-text */
  LucideFileText: [["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M10 9H8"}],["path",{"d":"M16 13H8"}],["path",{"d":"M16 17H8"}]],
  /** flag */
  LucideFlag: [["path",{"d":"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]],
  /** funnel */
  LucideFunnel: [["path",{"d":"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"}]],
  /** funnel-x */
  LucideFunnelX: [["path",{"d":"M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473"}],["path",{"d":"m16.5 3.5 5 5"}],["path",{"d":"m21.5 3.5-5 5"}]],
  /** gauge */
  LucideGauge: [["path",{"d":"m12 14 4-4"}],["path",{"d":"M3.34 19a10 10 0 1 1 17.32 0"}]],
  /** git-branch */
  LucideGitBranch: [["path",{"d":"M15 6a9 9 0 0 0-9 9V3"}],["circle",{"cx":"18","cy":"6","r":"3"}],["circle",{"cx":"6","cy":"18","r":"3"}]],
  /** globe */
  LucideGlobe: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{"d":"M2 12h20"}]],
  /** house */
  LucideHome: [["path",{"d":"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{"d":"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]],
  /** hotel */
  LucideHotel: [["path",{"d":"M10 22v-6.57"}],["path",{"d":"M12 11h.01"}],["path",{"d":"M12 7h.01"}],["path",{"d":"M14 15.43V22"}],["path",{"d":"M15 16a5 5 0 0 0-6 0"}],["path",{"d":"M16 11h.01"}],["path",{"d":"M16 7h.01"}],["path",{"d":"M8 11h.01"}],["path",{"d":"M8 7h.01"}],["rect",{"x":"4","y":"2","width":"16","height":"20","rx":"2"}]],
  /** house */
  LucideHouse: [["path",{"d":"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{"d":"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]],
  /** inbox */
  LucideInbox: [["polyline",{"points":"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{"d":"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"}]],
  /** info */
  LucideInfo: [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 16v-4"}],["path",{"d":"M12 8h.01"}]],
  /** languages */
  LucideLanguages: [["path",{"d":"m5 8 6 6"}],["path",{"d":"m4 14 6-6 2-3"}],["path",{"d":"M2 5h12"}],["path",{"d":"M7 2h1"}],["path",{"d":"m22 22-5-10-5 10"}],["path",{"d":"M14 18h6"}]],
  /** layers */
  LucideLayers: [["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]],
  /** layout-dashboard */
  LucideLayoutDashboard: [["rect",{"width":"7","height":"9","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"5","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"9","x":"14","y":"12","rx":"1"}],["rect",{"width":"7","height":"5","x":"3","y":"16","rx":"1"}]],
  /** list-filter */
  LucideListFilter: [["path",{"d":"M2 5h20"}],["path",{"d":"M6 12h12"}],["path",{"d":"M9 19h6"}]],
  /** loader */
  LucideLoader: [["path",{"d":"M12 2v4"}],["path",{"d":"m16.2 7.8 2.9-2.9"}],["path",{"d":"M18 12h4"}],["path",{"d":"m16.2 16.2 2.9 2.9"}],["path",{"d":"M12 18v4"}],["path",{"d":"m4.9 19.1 2.9-2.9"}],["path",{"d":"M2 12h4"}],["path",{"d":"m4.9 4.9 2.9 2.9"}]],
  /** loader-circle */
  LucideLoader2: [["path",{"d":"M21 12a9 9 0 1 1-6.219-8.56"}]],
  /** loader-circle */
  LucideLoaderCircle: [["path",{"d":"M21 12a9 9 0 1 1-6.219-8.56"}]],
  /** log-out */
  LucideLogOut: [["path",{"d":"m16 17 5-5-5-5"}],["path",{"d":"M21 12H9"}],["path",{"d":"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]],
  /** map-pin */
  LucideMapPin: [["path",{"d":"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{"cx":"12","cy":"10","r":"3"}]],
  /** maximize-2 */
  LucideMaximize2: [["path",{"d":"M15 3h6v6"}],["path",{"d":"m21 3-7 7"}],["path",{"d":"m3 21 7-7"}],["path",{"d":"M9 21H3v-6"}]],
  /** menu */
  LucideMenu: [["path",{"d":"M4 5h16"}],["path",{"d":"M4 12h16"}],["path",{"d":"M4 19h16"}]],
  /** message-square */
  LucideMessageSquare: [["path",{"d":"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}]],
  /** minimize-2 */
  LucideMinimize2: [["path",{"d":"m14 10 7-7"}],["path",{"d":"M20 10h-6V4"}],["path",{"d":"m3 21 7-7"}],["path",{"d":"M4 14h6v6"}]],
  /** mountain */
  LucideMountain: [["path",{"d":"m8 3 4 8 5-5 5 15H2z"}]],
  /** mouse-pointer-click */
  LucideMousePointerClick: [["path",{"d":"M14 4.1 12 6"}],["path",{"d":"m5.1 8-2.9-.8"}],["path",{"d":"m6 12-1.9 2"}],["path",{"d":"M7.2 2.2 8 5.1"}],["path",{"d":"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"}]],
  /** octagon-exclamation-point */
  LucideOctagonAlert: [["path",{"d":"M12 16h.01"}],["path",{"d":"M12 8v4"}],["path",{"d":"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"}]],
  /** package */
  LucidePackage: [["path",{"d":"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"}],["path",{"d":"M12 22V12"}],["polyline",{"points":"3.29 7 12 12 20.71 7"}],["path",{"d":"m7.5 4.27 9 5.15"}]],
  /** palette */
  LucidePalette: [["path",{"d":"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{"cx":"13.5","cy":"6.5","r":".5","fill":"currentColor"}],["circle",{"cx":"17.5","cy":"10.5","r":".5","fill":"currentColor"}],["circle",{"cx":"6.5","cy":"12.5","r":".5","fill":"currentColor"}],["circle",{"cx":"8.5","cy":"7.5","r":".5","fill":"currentColor"}]],
  /** panel-left */
  LucidePanelLeft: [["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}]],
  /** panel-right */
  LucidePanelRight: [["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M15 3v18"}]],
  /** panels-top-left */
  LucidePanelsTopLeft: [["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"M9 21V9"}]],
  /** pencil */
  LucidePencil: [["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{"d":"m15 5 4 4"}]],
  /** percent */
  LucidePercent: [["line",{"x1":"19","x2":"5","y1":"5","y2":"19"}],["circle",{"cx":"6.5","cy":"6.5","r":"2.5"}],["circle",{"cx":"17.5","cy":"17.5","r":"2.5"}]],
  /** plus */
  LucidePlus: [["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],
  /** puzzle */
  LucidePuzzle: [["path",{"d":"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"}]],
  /** receipt */
  LucideReceipt: [["path",{"d":"M12 17V7"}],["path",{"d":"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"}],["path",{"d":"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]],
  /** refresh-cw */
  LucideRefreshCw: [["path",{"d":"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{"d":"M21 3v5h-5"}],["path",{"d":"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{"d":"M8 16H3v5"}]],
  /** rocket */
  LucideRocket: [["path",{"d":"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"}],["path",{"d":"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"}],["path",{"d":"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"}],["path",{"d":"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"}]],
  /** search */
  LucideSearch: [["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],
  /** share-2 */
  LucideShare2: [["circle",{"cx":"18","cy":"5","r":"3"}],["circle",{"cx":"6","cy":"12","r":"3"}],["circle",{"cx":"18","cy":"19","r":"3"}],["line",{"x1":"8.59","x2":"15.42","y1":"13.51","y2":"17.49"}],["line",{"x1":"15.41","x2":"8.59","y1":"6.51","y2":"10.49"}]],
  /** shield */
  LucideShield: [["path",{"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]],
  /** shield-check */
  LucideShieldCheck: [["path",{"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{"d":"m9 12 2 2 4-4"}]],
  /** ship */
  LucideShip: [["path",{"d":"M12 2v2"}],["path",{"d":"M12 9.189V13"}],["path",{"d":"M19 12V6a2 2 0 00-2-2H7a2 2 0 00-2 2v6"}],["path",{"d":"M19.38 19A11.6 11.6 0 0021 13l-8.188-3.639a2 2 0 00-1.624 0L3 13.001a11.6 11.6 0 002.81 7.76"}],["path",{"d":"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]],
  /** sliders-vertical */
  LucideSliders: [["path",{"d":"M10 8h4"}],["path",{"d":"M12 21v-9"}],["path",{"d":"M12 8V3"}],["path",{"d":"M17 16h4"}],["path",{"d":"M19 12V3"}],["path",{"d":"M19 21v-5"}],["path",{"d":"M3 14h4"}],["path",{"d":"M5 10V3"}],["path",{"d":"M5 21v-7"}]],
  /** sparkles */
  LucideSparkles: [["path",{"d":"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{"d":"M20 2v4"}],["path",{"d":"M22 4h-4"}],["circle",{"cx":"4","cy":"20","r":"2"}]],
  /** square-stack */
  LucideSquareStack: [["path",{"d":"M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"}],["path",{"d":"M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"}],["rect",{"width":"8","height":"8","x":"14","y":"14","rx":"2"}]],
  /** star */
  LucideStar: [["path",{"d":"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]],
  /** table */
  LucideTable: [["path",{"d":"M12 3v18"}],["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"M3 15h18"}]],
  /** tag */
  LucideTag: [["path",{"d":"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{"cx":"7.5","cy":"7.5","r":".5","fill":"currentColor"}]],
  /** tags */
  LucideTags: [["path",{"d":"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z"}],["path",{"d":"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"}],["circle",{"cx":"10.5","cy":"6.5","r":".5","fill":"currentColor"}]],
  /** ticket */
  LucideTicket: [["path",{"d":"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{"d":"M13 5v2"}],["path",{"d":"M13 17v2"}],["path",{"d":"M13 11v2"}]],
  /** trash */
  LucideTrash2: [["path",{"d":"M10 11v6"}],["path",{"d":"M14 11v6"}],["path",{"d":"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{"d":"M3 6h18"}],["path",{"d":"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]],
  /** triangle-exclamation-point */
  LucideTriangleAlert: [["path",{"d":"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{"d":"M12 9v4"}],["path",{"d":"M12 17h.01"}]],
  /** truck */
  LucideTruck: [["path",{"d":"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}],["path",{"d":"M15 18H9"}],["path",{"d":"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"}],["circle",{"cx":"17","cy":"18","r":"2"}],["circle",{"cx":"7","cy":"18","r":"2"}]],
  /** type */
  LucideType: [["path",{"d":"M12 4v16"}],["path",{"d":"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}],["path",{"d":"M9 20h6"}]],
  /** upload */
  LucideUpload: [["path",{"d":"M12 3v12"}],["path",{"d":"m17 8-5-5-5 5"}],["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]],
  /** user-cog */
  LucideUserCog: [["path",{"d":"M10 15H6a4 4 0 0 0-4 4v2"}],["path",{"d":"m14.305 16.53.923-.382"}],["path",{"d":"m15.228 13.852-.923-.383"}],["path",{"d":"m16.852 12.228-.383-.923"}],["path",{"d":"m16.852 17.772-.383.924"}],["path",{"d":"m19.148 12.228.383-.923"}],["path",{"d":"m19.53 18.696-.382-.924"}],["path",{"d":"m20.772 13.852.924-.383"}],["path",{"d":"m20.772 16.148.924.383"}],["circle",{"cx":"18","cy":"15","r":"3"}],["circle",{"cx":"9","cy":"7","r":"4"}]],
  /** user-round */
  LucideUserRound: [["circle",{"cx":"12","cy":"8","r":"5"}],["path",{"d":"M20 21a8 8 0 0 0-16 0"}]],
  /** users */
  LucideUsers: [["path",{"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{"d":"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{"d":"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{"cx":"9","cy":"7","r":"4"}]],
  /** utensils */
  LucideUtensils: [["path",{"d":"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{"d":"M7 2v20"}],["path",{"d":"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"}]],
  /** wallet */
  LucideWallet: [["path",{"d":"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{"d":"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]],
  /** warehouse */
  LucideWarehouse: [["path",{"d":"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{"d":"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{"d":"M6 13h12"}],["path",{"d":"M6 17h12"}]],
  /** x */
  LucideX: [["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],
} as const satisfies Record<string, IconNode>;

/** `arrow-down` icon data. */
export const LucideArrowDown: IconNode = ICON_NODES.LucideArrowDown;
/** `arrow-left` icon data. */
export const LucideArrowLeft: IconNode = ICON_NODES.LucideArrowLeft;
/** `arrow-right` icon data. */
export const LucideArrowRight: IconNode = ICON_NODES.LucideArrowRight;
/** `arrow-up` icon data. */
export const LucideArrowUp: IconNode = ICON_NODES.LucideArrowUp;
/** `arrow-up-down` icon data. */
export const LucideArrowUpDown: IconNode = ICON_NODES.LucideArrowUpDown;
/** `bell` icon data. */
export const LucideBell: IconNode = ICON_NODES.LucideBell;
/** `bot` icon data. */
export const LucideBot: IconNode = ICON_NODES.LucideBot;
/** `box` icon data. */
export const LucideBox: IconNode = ICON_NODES.LucideBox;
/** `briefcase` icon data. */
export const LucideBriefcase: IconNode = ICON_NODES.LucideBriefcase;
/** `building` icon data. */
export const LucideBuilding: IconNode = ICON_NODES.LucideBuilding;
/** `building-complex` icon data. */
export const LucideBuilding2: IconNode = ICON_NODES.LucideBuilding2;
/** `bus` icon data. */
export const LucideBus: IconNode = ICON_NODES.LucideBus;
/** `calculator` icon data. */
export const LucideCalculator: IconNode = ICON_NODES.LucideCalculator;
/** `calendar` icon data. */
export const LucideCalendar: IconNode = ICON_NODES.LucideCalendar;
/** `calendar-check` icon data. */
export const LucideCalendarCheck: IconNode = ICON_NODES.LucideCalendarCheck;
/** `calendar-days` icon data. */
export const LucideCalendarDays: IconNode = ICON_NODES.LucideCalendarDays;
/** `car` icon data. */
export const LucideCar: IconNode = ICON_NODES.LucideCar;
/** `chart-column` icon data. */
export const LucideChartColumn: IconNode = ICON_NODES.LucideChartColumn;
/** `chart-line` icon data. */
export const LucideChartLine: IconNode = ICON_NODES.LucideChartLine;
/** `chart-pie` icon data. */
export const LucideChartPie: IconNode = ICON_NODES.LucideChartPie;
/** `check` icon data. */
export const LucideCheck: IconNode = ICON_NODES.LucideCheck;
/** `circle-check` icon data. */
export const LucideCheckCircle2: IconNode = ICON_NODES.LucideCheckCircle2;
/** `chevron-down` icon data. */
export const LucideChevronDown: IconNode = ICON_NODES.LucideChevronDown;
/** `chevron-left` icon data. */
export const LucideChevronLeft: IconNode = ICON_NODES.LucideChevronLeft;
/** `chevron-right` icon data. */
export const LucideChevronRight: IconNode = ICON_NODES.LucideChevronRight;
/** `chevrons-left` icon data. */
export const LucideChevronsLeft: IconNode = ICON_NODES.LucideChevronsLeft;
/** `chevrons-right` icon data. */
export const LucideChevronsRight: IconNode = ICON_NODES.LucideChevronsRight;
/** `circle-check` icon data. */
export const LucideCircleCheck: IconNode = ICON_NODES.LucideCircleCheck;
/** `circle-plus` icon data. */
export const LucideCirclePlus: IconNode = ICON_NODES.LucideCirclePlus;
/** `circle-question-mark` icon data. */
export const LucideCircleQuestionMark: IconNode = ICON_NODES.LucideCircleQuestionMark;
/** `circle-x` icon data. */
export const LucideCircleX: IconNode = ICON_NODES.LucideCircleX;
/** `clipboard-check` icon data. */
export const LucideClipboardCheck: IconNode = ICON_NODES.LucideClipboardCheck;
/** `clock` icon data. */
export const LucideClock: IconNode = ICON_NODES.LucideClock;
/** `copy` icon data. */
export const LucideCopy: IconNode = ICON_NODES.LucideCopy;
/** `cpu` icon data. */
export const LucideCpu: IconNode = ICON_NODES.LucideCpu;
/** `dollar-sign` icon data. */
export const LucideDollarSign: IconNode = ICON_NODES.LucideDollarSign;
/** `download` icon data. */
export const LucideDownload: IconNode = ICON_NODES.LucideDownload;
/** `ellipsis-vertical` icon data. */
export const LucideEllipsisVertical: IconNode = ICON_NODES.LucideEllipsisVertical;
/** `eye` icon data. */
export const LucideEye: IconNode = ICON_NODES.LucideEye;
/** `eye-off` icon data. */
export const LucideEyeOff: IconNode = ICON_NODES.LucideEyeOff;
/** `file` icon data. */
export const LucideFile: IconNode = ICON_NODES.LucideFile;
/** `file-pen-line` icon data. */
export const LucideFileSignature: IconNode = ICON_NODES.LucideFileSignature;
/** `file-spreadsheet` icon data. */
export const LucideFileSpreadsheet: IconNode = ICON_NODES.LucideFileSpreadsheet;
/** `file-text` icon data. */
export const LucideFileText: IconNode = ICON_NODES.LucideFileText;
/** `flag` icon data. */
export const LucideFlag: IconNode = ICON_NODES.LucideFlag;
/** `funnel` icon data. */
export const LucideFunnel: IconNode = ICON_NODES.LucideFunnel;
/** `funnel-x` icon data. */
export const LucideFunnelX: IconNode = ICON_NODES.LucideFunnelX;
/** `gauge` icon data. */
export const LucideGauge: IconNode = ICON_NODES.LucideGauge;
/** `git-branch` icon data. */
export const LucideGitBranch: IconNode = ICON_NODES.LucideGitBranch;
/** `globe` icon data. */
export const LucideGlobe: IconNode = ICON_NODES.LucideGlobe;
/** `house` icon data. */
export const LucideHome: IconNode = ICON_NODES.LucideHome;
/** `hotel` icon data. */
export const LucideHotel: IconNode = ICON_NODES.LucideHotel;
/** `house` icon data. */
export const LucideHouse: IconNode = ICON_NODES.LucideHouse;
/** `inbox` icon data. */
export const LucideInbox: IconNode = ICON_NODES.LucideInbox;
/** `info` icon data. */
export const LucideInfo: IconNode = ICON_NODES.LucideInfo;
/** `languages` icon data. */
export const LucideLanguages: IconNode = ICON_NODES.LucideLanguages;
/** `layers` icon data. */
export const LucideLayers: IconNode = ICON_NODES.LucideLayers;
/** `layout-dashboard` icon data. */
export const LucideLayoutDashboard: IconNode = ICON_NODES.LucideLayoutDashboard;
/** `list-filter` icon data. */
export const LucideListFilter: IconNode = ICON_NODES.LucideListFilter;
/** `loader` icon data. */
export const LucideLoader: IconNode = ICON_NODES.LucideLoader;
/** `loader-circle` icon data. */
export const LucideLoader2: IconNode = ICON_NODES.LucideLoader2;
/** `loader-circle` icon data. */
export const LucideLoaderCircle: IconNode = ICON_NODES.LucideLoaderCircle;
/** `log-out` icon data. */
export const LucideLogOut: IconNode = ICON_NODES.LucideLogOut;
/** `map-pin` icon data. */
export const LucideMapPin: IconNode = ICON_NODES.LucideMapPin;
/** `maximize-2` icon data. */
export const LucideMaximize2: IconNode = ICON_NODES.LucideMaximize2;
/** `menu` icon data. */
export const LucideMenu: IconNode = ICON_NODES.LucideMenu;
/** `message-square` icon data. */
export const LucideMessageSquare: IconNode = ICON_NODES.LucideMessageSquare;
/** `minimize-2` icon data. */
export const LucideMinimize2: IconNode = ICON_NODES.LucideMinimize2;
/** `mountain` icon data. */
export const LucideMountain: IconNode = ICON_NODES.LucideMountain;
/** `mouse-pointer-click` icon data. */
export const LucideMousePointerClick: IconNode = ICON_NODES.LucideMousePointerClick;
/** `octagon-exclamation-point` icon data. */
export const LucideOctagonAlert: IconNode = ICON_NODES.LucideOctagonAlert;
/** `package` icon data. */
export const LucidePackage: IconNode = ICON_NODES.LucidePackage;
/** `palette` icon data. */
export const LucidePalette: IconNode = ICON_NODES.LucidePalette;
/** `panel-left` icon data. */
export const LucidePanelLeft: IconNode = ICON_NODES.LucidePanelLeft;
/** `panel-right` icon data. */
export const LucidePanelRight: IconNode = ICON_NODES.LucidePanelRight;
/** `panels-top-left` icon data. */
export const LucidePanelsTopLeft: IconNode = ICON_NODES.LucidePanelsTopLeft;
/** `pencil` icon data. */
export const LucidePencil: IconNode = ICON_NODES.LucidePencil;
/** `percent` icon data. */
export const LucidePercent: IconNode = ICON_NODES.LucidePercent;
/** `plus` icon data. */
export const LucidePlus: IconNode = ICON_NODES.LucidePlus;
/** `puzzle` icon data. */
export const LucidePuzzle: IconNode = ICON_NODES.LucidePuzzle;
/** `receipt` icon data. */
export const LucideReceipt: IconNode = ICON_NODES.LucideReceipt;
/** `refresh-cw` icon data. */
export const LucideRefreshCw: IconNode = ICON_NODES.LucideRefreshCw;
/** `rocket` icon data. */
export const LucideRocket: IconNode = ICON_NODES.LucideRocket;
/** `search` icon data. */
export const LucideSearch: IconNode = ICON_NODES.LucideSearch;
/** `share-2` icon data. */
export const LucideShare2: IconNode = ICON_NODES.LucideShare2;
/** `shield` icon data. */
export const LucideShield: IconNode = ICON_NODES.LucideShield;
/** `shield-check` icon data. */
export const LucideShieldCheck: IconNode = ICON_NODES.LucideShieldCheck;
/** `ship` icon data. */
export const LucideShip: IconNode = ICON_NODES.LucideShip;
/** `sliders-vertical` icon data. */
export const LucideSliders: IconNode = ICON_NODES.LucideSliders;
/** `sparkles` icon data. */
export const LucideSparkles: IconNode = ICON_NODES.LucideSparkles;
/** `square-stack` icon data. */
export const LucideSquareStack: IconNode = ICON_NODES.LucideSquareStack;
/** `star` icon data. */
export const LucideStar: IconNode = ICON_NODES.LucideStar;
/** `table` icon data. */
export const LucideTable: IconNode = ICON_NODES.LucideTable;
/** `tag` icon data. */
export const LucideTag: IconNode = ICON_NODES.LucideTag;
/** `tags` icon data. */
export const LucideTags: IconNode = ICON_NODES.LucideTags;
/** `ticket` icon data. */
export const LucideTicket: IconNode = ICON_NODES.LucideTicket;
/** `trash` icon data. */
export const LucideTrash2: IconNode = ICON_NODES.LucideTrash2;
/** `triangle-exclamation-point` icon data. */
export const LucideTriangleAlert: IconNode = ICON_NODES.LucideTriangleAlert;
/** `truck` icon data. */
export const LucideTruck: IconNode = ICON_NODES.LucideTruck;
/** `type` icon data. */
export const LucideType: IconNode = ICON_NODES.LucideType;
/** `upload` icon data. */
export const LucideUpload: IconNode = ICON_NODES.LucideUpload;
/** `user-cog` icon data. */
export const LucideUserCog: IconNode = ICON_NODES.LucideUserCog;
/** `user-round` icon data. */
export const LucideUserRound: IconNode = ICON_NODES.LucideUserRound;
/** `users` icon data. */
export const LucideUsers: IconNode = ICON_NODES.LucideUsers;
/** `utensils` icon data. */
export const LucideUtensils: IconNode = ICON_NODES.LucideUtensils;
/** `wallet` icon data. */
export const LucideWallet: IconNode = ICON_NODES.LucideWallet;
/** `warehouse` icon data. */
export const LucideWarehouse: IconNode = ICON_NODES.LucideWarehouse;
/** `x` icon data. */
export const LucideX: IconNode = ICON_NODES.LucideX;

/** Icon node data keyed by Lucide kebab-case name (`getIcon('chevron-down')`). */
export const ICON_BY_NAME: Record<string, IconNode> = {
  'arrow-down': LucideArrowDown,
  'arrow-left': LucideArrowLeft,
  'arrow-right': LucideArrowRight,
  'arrow-up': LucideArrowUp,
  'arrow-up-down': LucideArrowUpDown,
  'bell': LucideBell,
  'bot': LucideBot,
  'box': LucideBox,
  'briefcase': LucideBriefcase,
  'building': LucideBuilding,
  'building-complex': LucideBuilding2,
  'bus': LucideBus,
  'calculator': LucideCalculator,
  'calendar': LucideCalendar,
  'calendar-check': LucideCalendarCheck,
  'calendar-days': LucideCalendarDays,
  'car': LucideCar,
  'chart-column': LucideChartColumn,
  'chart-line': LucideChartLine,
  'chart-pie': LucideChartPie,
  'check': LucideCheck,
  'chevron-down': LucideChevronDown,
  'chevron-left': LucideChevronLeft,
  'chevron-right': LucideChevronRight,
  'chevrons-left': LucideChevronsLeft,
  'chevrons-right': LucideChevronsRight,
  'circle-check': LucideCheckCircle2,
  'circle-plus': LucideCirclePlus,
  'circle-question-mark': LucideCircleQuestionMark,
  'circle-x': LucideCircleX,
  'clipboard-check': LucideClipboardCheck,
  'clock': LucideClock,
  'copy': LucideCopy,
  'cpu': LucideCpu,
  'dollar-sign': LucideDollarSign,
  'download': LucideDownload,
  'ellipsis-vertical': LucideEllipsisVertical,
  'eye': LucideEye,
  'eye-off': LucideEyeOff,
  'file': LucideFile,
  'file-pen-line': LucideFileSignature,
  'file-spreadsheet': LucideFileSpreadsheet,
  'file-text': LucideFileText,
  'flag': LucideFlag,
  'funnel': LucideFunnel,
  'funnel-x': LucideFunnelX,
  'gauge': LucideGauge,
  'git-branch': LucideGitBranch,
  'globe': LucideGlobe,
  'hotel': LucideHotel,
  'house': LucideHome,
  'inbox': LucideInbox,
  'info': LucideInfo,
  'languages': LucideLanguages,
  'layers': LucideLayers,
  'layout-dashboard': LucideLayoutDashboard,
  'list-filter': LucideListFilter,
  'loader': LucideLoader,
  'loader-circle': LucideLoader2,
  'log-out': LucideLogOut,
  'map-pin': LucideMapPin,
  'maximize-2': LucideMaximize2,
  'menu': LucideMenu,
  'message-square': LucideMessageSquare,
  'minimize-2': LucideMinimize2,
  'mountain': LucideMountain,
  'mouse-pointer-click': LucideMousePointerClick,
  'octagon-exclamation-point': LucideOctagonAlert,
  'package': LucidePackage,
  'palette': LucidePalette,
  'panel-left': LucidePanelLeft,
  'panel-right': LucidePanelRight,
  'panels-top-left': LucidePanelsTopLeft,
  'pencil': LucidePencil,
  'percent': LucidePercent,
  'plus': LucidePlus,
  'puzzle': LucidePuzzle,
  'receipt': LucideReceipt,
  'refresh-cw': LucideRefreshCw,
  'rocket': LucideRocket,
  'search': LucideSearch,
  'share-2': LucideShare2,
  'shield': LucideShield,
  'shield-check': LucideShieldCheck,
  'ship': LucideShip,
  'sliders-vertical': LucideSliders,
  'sparkles': LucideSparkles,
  'square-stack': LucideSquareStack,
  'star': LucideStar,
  'table': LucideTable,
  'tag': LucideTag,
  'tags': LucideTags,
  'ticket': LucideTicket,
  'trash': LucideTrash2,
  'triangle-exclamation-point': LucideTriangleAlert,
  'truck': LucideTruck,
  'type': LucideType,
  'upload': LucideUpload,
  'user-cog': LucideUserCog,
  'user-round': LucideUserRound,
  'users': LucideUsers,
  'utensils': LucideUtensils,
  'wallet': LucideWallet,
  'warehouse': LucideWarehouse,
  'x': LucideX,
};
