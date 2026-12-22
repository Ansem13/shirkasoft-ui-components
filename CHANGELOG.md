# Changelog

All notable changes to **Shirkasoft UI Components** are documented here.

This changelog starts at **2.0.0**: the 1.x line is a parallel release for
Angular 21 (`@ng21`) with the same features, so it is not repeated here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and the project adheres to [Semantic Versioning](https://semver.org/).

## [2.3.3] — 2026-12-21

### Added

- **`ConfirmDialogService.close()`** cancels the open dialog; its promise
  resolves with `false`.

### Fixed

- **Confirm dialog on navigation.** The dialog no longer stays open over the
  next page: it is cancelled when the router navigates, like modals. Opening a
  second dialog, or destroying the service, now resolves the first promise with
  `false` instead of leaving it pending.
- **Table templates.** Three tags closed too early: the empty state showed a
  stray ">", the row actions overflow menu lost its position and printed its
  bindings as text, and so did the option list of the column filter.
- **Row action colors.** Color utilities passed in `RowAction.class` work again;
  the default gray only applies to actions without a class.
- **Table body border.** Uses the surface color instead of the text color, which
  drew a black line under the empty state.
- **Table toolbar on small screens.** Header actions wrap instead of
  overflowing the page.

## [2.3.2] — 2026-12-18

Published without the code of the fixes listed under 2.3.3: only the version
number changed. Use 2.3.3.

## [2.3.1] — 2026-12-19

### Added

- **File upload `dragAndDrop` toggle.** New `dragAndDrop` input (default
  `true`) enables file drops in `display="box"` and over the projected content
  of `display="trigger"`; dropping highlights the target, non-file drags are
  ignored and `dragAndDrop="false"` leaves only the picker. New
  `fileUpload.maxReached` label key for the maximum-files notice. The showcase
  adds a `display="trigger"` demo and translates the remaining file upload
  texts and alerts.

### Fixed

- **Table toolbar alignment.** The left toolbar slot is only rendered when
  there are search, clear-button or filter controls; without search, header
  actions are no longer pushed to the right by an empty flex slot.
- **Showcase polish.** Command palette examples use consistent vertical
  spacing, expanded example usage no longer clips menus, the mobile sidebar
  stays below drawers, the table example title is translated, and the pending
  English/Spanish texts for file upload, table, toggle, select and inputs are
  translated.

## [2.3.0] — 2026-12-18

Every showcase page was audited with axe-core in light and dark mode (1,610
findings before, none after except the WCAG-exempt disabled toggles); the
resulting accessibility work is listed across the sections below.

### Added

- **Avatar and avatar group** (`shirkasoft-ui-components/avatar`): image,
  initials or icon, broken images fall back to the initials, "+N" counter.
- **Badge** (`/badge`): counter or dot on icons and avatars, "99+", read by
  screen readers through `ariaLabel`.
- **Card** (`/card`): media, header with actions, body and footer slots.
- **Alert** (`/alert`): fixed notices with severities, variants, actions and
  close; `role="alert"` for errors and warnings.
- **Stat card** (`/stat-card`): KPI with formatted value, change (with
  `invertTrend`) and an SVG sparkline.
- **Drawer** (`/drawer`): side or bottom panel, modal or not, focus kept and
  returned, scroll lock, Escape closes only the top layer.
- **Popover** (`/popover`): anchored panel that flips, closes with Escape or
  outside click, links `aria-expanded` on its trigger.
- **Accordion** (`/accordion`): one or several open, WAI-ARIA keyboard,
  animated height.
- **Tree and tree select** (`/tree`): single or checkbox selection with
  partial state, filter, lazy loading, WAI-ARIA tree keyboard; tree select is a
  form control.
- **Phone input** (`/phone-input`): country selector, E.164 value,
  `isValidPhone()`; country names from `Intl.DisplayNames`, no dependencies.
- **OTP input** (`/otp-input`): boxes with paste, autofill and `completed`.
- **Tags input** (`/tags-input`): chips with suggestions, separators, paste,
  `maxTags` and `validate`.
- **Command palette** (`/command-palette`): Ctrl+K / ⌘K, groups, keywords,
  routes and actions, `ShkCommandPaletteService.register()`.
- **`ShkValueControl` and `SHK_FIELD_STYLES`** in
  `shirkasoft-ui-components/utils`: shared `ControlValueAccessor` + Signal
  Forms plumbing of the new controls.
- **Focus and portal utilities** in `shirkasoft-ui-components/utils`:
  `ShkFocusTrapDirective` (`shkFocusTrap`, also
  `[shkFocusTrap]="false"` to keep the initial focus and its return without
  trapping Tab for non-modal panels), `PortalDirective` (`[shkPortal]`) and
  `portalToBody()`.
- **Accessible dialogs.** `shk-modal` is a `role="dialog"` and
  `shk-confirm-dialog` a `role="alertdialog"`, named by their title, with
  `aria-modal`; the focus moves inside on open, Tab stays inside and the focus
  returns to the trigger on close. Header buttons of the modal have names.
- **Keyboard tabs.** Arrow keys (with wrap-around), Home and End move between
  tabs, skipping disabled ones; only the active tab is in the Tab order, and
  each tab is linked to its panel (`aria-controls` / `aria-labelledby`).
- **Tooltip read by screen readers.** The trigger is described by the tooltip
  text through `aria-describedby`; Escape hides a visible tooltip.
- **Table accessibility.** Sortable headers hold a real `<button>` (the cell
  keeps `aria-sort`), the filter button has a 24px target, resize handles
  expose `aria-valuenow` / `aria-valuemin`, and a new `ariaLabel` input names
  the table and its pagination.
- **Date picker accessibility.** The label is a `<label for>` (generated id
  when `id` is empty), the field is a `combobox` with `aria-controls`, ↓ /
  Alt+↓ open the calendar with the focus on a day, days are read as full dates
  and closing returns the focus to the field.
- **Breadcrumb `ariaLabel` input** (`breadcrumb.label`); wizard step dots
  announce "1. Step" and `aria-current="step"`; the timeline add button keeps
  its visible text as its name; sidebar separators are hidden from the list.
- **Text field `ariaLabel`.** Accessible name for fields without a visible
  label (e.g. a percentage in a table row).
- **Escape closes the top-most modal.** Like the backdrop click and the
  cancel button; it does nothing while the accept action is processing. A
  select, date picker, table filter, theme picker, mobile rail sidebar or
  tooltip open inside the modal closes first and the modal stays open.
- **Progress bar in notifications.** `addNotification(…, showProgress = true)`
  now draws a bar with the percentage (`role="progressbar"`), and
  `updateProgress()` moves it.
- **Components work without Transloco configured.** Table, select, modal,
  text field, price input, date picker and file upload resolve their texts
  through `ShkLabels` (`withLabels()` → Transloco → English). New
  `ShkLabels.t(key, params)` and `SHK_DEFAULT_LABELS` with the English text of
  every key. The package still has to be installed.
- **Contrast tokens.** New `--shk-primary-solid` / `--shk-primary-solid-hover`
  tokens (700/800 in light mode, 800/900 in dark, also in generated themes)
  and `--shk-success-700`, `--shk-warning-700` and `--shk-info-700`.
- **Charts follow the theme.** Text, axes, grid, legend, tooltip and series
  without their own colors use the `--shk-*` colors and repaint on theme or dark
  mode changes (opt out with `[themed]="false"`). New helpers
  `cloneChartConfig`, `mergeChartOptions`, `themeChartOptions`, `themeChartData`.
- **Showcase demos** for autocomplete, segmented, checkbox group, radio cards,
  menu and date range picker.
- **README:** new **Accessibility** section with the keyboard support of every
  component.

### Changed

- Sidebar: `groups` now show their `label` as a section title (one labelled
  list per group). New `routerLinks` input renders items with a `route` as
  router links with `aria-current="page"`, new `ariaLabel` names the `<nav>`,
  and `--shk-sidebar-brand-height` sets the brand height. New `singleExpand`
  input (accordion: one group open at a time; the showcase menu uses it). An open group is
  tinted as soon as it is opened (closed, its title turns primary when it holds
  the current page) and the current child page gets the solid colour, like a
  top-level item; before, the group only lit up once one of its children was
  active. The showcase menu is now `shk-sidebar`, grouped by category.
- The focus trap returns the focus on close only when it was lost (it is on
  `<body>`): clicking another field outside a dialog keeps that field focused.
- **Contrast pass.** Every fill behind white text now uses the solid tokens
  (buttons, active sidebar/rail items, badges, wizard, table and timeline
  buttons, checked checkbox group). Primary text in light mode moved from 600
  to 700, muted text from `surface-400` to `surface-500`, and tag text uses the
  700 shades.

### Removed

- **`baseline.css`.** The frozen snapshot of Tailwind utilities (`flex`,
  `p-4`, `text-sm`…) is no longer published, and `theme.css` now only imports
  `tokens.css`. No component used it any more: each one carries its own
  encapsulated CSS. If your own templates relied on those utility classes,
  generate them in your app (e.g. with Tailwind) or write your own CSS. The
  `build:baseline` script and the `shk-properties` / `shk-theme` /
  `shk-utilities` CSS layers are gone too.

### Fixed

- **`shk-price-input` empty value with Signal Forms.** The field can now be
  emptied (`null`) instead of being forced back to `0`. Clearing the input or
  blurring an empty field leaves the model as `null`, so `required()` detects
  it correctly and the red border / `aria-invalid` show once touched. An
  explicit `0` is still a valid, distinct value.
- **`shk-price-input` required marker.** Added `aria-required` on the native
  input alongside the visible `*` asterisk.
- **Tooltip listeners after hiding.** The scroll and resize listeners stayed
  attached once the tooltip was hidden, until it was shown again; they are
  removed on hide now.
- **Labels for keys such as `toString`.** `ShkLabels` could return an
  inherited method instead of text for keys named like `Object.prototype`
  members; only own keys and string translations are used now.
- **Chart option callbacks were lost.** Options were copied with
  `structuredClone`, which fails on functions, and then with JSON, which drops
  them: a `ticks.callback` formatting "$" never ran. Functions are kept now.
- **File upload messages.** The Spanish default texts were passed to
  Transloco as the _language_ argument; they are now English defaults
  (`fileUpload.*` keys) and translatable.
- **Dark mode contrast.** In dark mode the `--shk-surface-*` scale is
  inverted, and several rules used the wrong end of it: the active option of
  `shk-segmented` and of the table filter (match all / any) was a light pill
  with light text; `shk-radio-cards` were always white (`--shk-surface-0` was
  never defined) with near-white titles; the off `shk-toggle` track was light
  gray under a white thumb and its label dark gray; the table pagination
  buttons and the date picker calendar icon got darker on hover.
- **Table styles no longer read Tailwind variables.** The body border, the
  header letter spacing and the loading spinner used `--tw-border-style`,
  `--tracking-wider` and `--animate-spin`, which only `baseline.css` defined.
  They are plain CSS values now.
- **Text field label linked to its input.** The label was a `<div>`; it is
  now a `<label for>` pointing at the input (with a generated `id` when none
  is given). Screen readers announce it and clicking it focuses the field.

## [2.2.3] — 2026-12-17

### Added

- **Required field indicator (`*`).** `shk-text-field`, `shk-select`,
  `shk-date-picker`, `shk-price-input`, `shk-file-upload` and `shk-toggle`
  show a red asterisk next to the label when the field is required. The
  `required` input can be set explicitly, detected from a bound `FormControl`
  with `Validators.required`, or forwarded automatically by the Signal Forms
  `[formField]` directive when the schema uses `required()` (including
  conditional `when`). The asterisk color can be overridden with the
  `--shk-required-color` CSS variable (defaults to `--shk-error-500`).
- **Reactive `control` / `formGroup` inputs on `shk-file-upload` and
  `shk-toggle`.** Used to resolve the bound `FormControl` and auto-detect the
  required validator.

### Fixed

- **`shk-select` multiple mode with a reactive `FormControl`.** Selecting or
  deselecting an option now updates the control value, so validation errors
  clear once the selection satisfies the validator.
- **`shk-price-input` initial value with Signal Forms.** `writeValue` now
  stores the incoming value in the internal model when no reactive `control`
  is bound, so a loaded value (e.g. `80`) is displayed instead of being
  replaced by the initial `0`. This also prevents losing the value on focus or
  blur.

## [2.2.2] — 2026-12-10

### Added

- **`shk-autocomplete`.** Free text field with suggestions loaded by the
  caller while the user types: debounced `search` from `minChars`
  characters, `pick` with the chosen value, combobox keyboard and ARIA, and
  the list rendered in the body so modals do not clip it.
- **`shk-radio-cards`.** Single choice from a list of cards with several lines
  each, optional scroll (`maxHeight`) and a projectable card template. For
  long option lists where `shk-segmented` does not fit.
- **`ariaLabel` on `shk-toggle` and `shk-select`.** Accessible name for
  controls without a visible label (a checkbox or a select in a table row).
  It takes precedence over `label` for screen readers. The select trigger now
  also exposes `role="combobox"`, `aria-haspopup`, `aria-expanded` and
  `aria-disabled`.
- **Text field `prefixIcon` and `readonly`.** `prefixIcon` draws an icon
  inside the field, before the text (e.g. `'mail'` or `'key-round'`).
  `readonly` lets the value be selected and copied but not edited.
- **File upload `display="trigger"` and `open()`.** In trigger mode the
  component draws only the projected content and the error message. `open()`
  opens the native picker from your own button (e.g. "Change" next to a large
  preview, or the last cell of a sortable grid). It also works in box mode.

### Changed

- **Password reveal button of `shk-text-field`.** It is always shown for
  `type="password"` (before, only once something was typed). It has an
  accessible name (`ui.textField.showPassword` / `ui.textField.hidePassword`)
  and `aria-pressed`, and a larger 32 px hit area.

## [2.2.1] — 2026-12-10

### Added

- **Table `paginator` input.** With `[paginator]="false"` every filtered row is
  shown and the pager is hidden: for short read-only tables (e.g. inside a
  modal). Switching it at runtime re-slices the rows. Ignored with
  `serverSide`.
- **Table clickable rows.** `rowClickable` makes each row focusable and
  emits `rowClick` on click, Enter or Space (controls inside the row are
  ignored). `activeRow` highlights the current row by `dataKey`, with
  `aria-current`.
- **Column `align`.** `'left' | 'center' | 'right'` aligns the header and the
  cells of a column, e.g. `'right'` for amounts.
- **Button ARIA inputs.** `ariaExpanded`, `ariaPressed`, `ariaHaspopup`,
  `ariaControls` and `ariaKeyshortcuts` are forwarded to the inner `<button>`,
  so toggles that open a menu, a drawer or a panel can announce their state
  (setting them on the `shk-button` host had no effect).
- **`shk-date-range-picker`** (`shirkasoft-ui-components/date-picker`): the
  range picker with a typed `{ start, end } | null` value. Implements
  `FormValueControl`, so date ranges work with `[formField]` and `[(value)]`
  instead of needing a loose `FormControl`.
- **`shk-segmented`** (`shirkasoft-ui-components/segmented`): segmented control
  / radio group with roving focus and arrow keys. Implements
  `FormValueControl<T | null>`.
- **`shk-checkbox-group`** (`shirkasoft-ui-components/checkbox-group`): list of
  checkboxes whose value is the array of checked values, in option order.
  Implements `FormValueControl<T[]>`.
- **`shk-menu`** (`shirkasoft-ui-components/menu`): dropdown menu following the
  ARIA menu button pattern, with projected trigger content, icons, secondary
  text, danger items, separators and a `shkMenuHeader` slot.
- **`ModalService.closeModal(config)`** closes a given modal of the stack.

### Changed

- **Modals stack.** `<shk-modal>` renders every open modal, each over the
  previous one, instead of only the top-most: opening a modal from inside
  another no longer destroys the one below (its component, form and state).
  The modals below are `inert` and their backdrop is lighter. Each modal
  closes its own entry, so a modal below never closes the one on top. The
  per-modal logic moved to `ModalLayerComponent` (`shk-modal-layer`), which
  `<shk-modal>` renders; the public API of `<shk-modal>` and `ModalService`
  is unchanged.

## [2.2.0] — 2026-12-07

Every built-in text of the components is translatable and falls back to English
instead of being hardcoded in Spanish.

### Added

- **`ui.*` translation keys for component copy.** The confirm dialog, file
  upload, timeline, wizard, rail sidebar, sidebar, fieldset, select, loading
  indicators and modal resolve their own labels through `ShkLabels`
  (`ui.confirmDialog.*`, `ui.fileUpload.*`, `ui.timeline.*`, `ui.wizard.*`,
  `ui.railSidebar.*`, `ui.sidebar.*`, `ui.fieldset.*`, `ui.select.*`,
  `ui.loading.*`, `ui.modal.*`), then `withLabels()` and finally English.
- **`ShkLabels.get(key, fallback, params?)`** interpolates `{{name}}`
  placeholders in the translation, the explicit override and the English
  fallback, so counts and step names work with or without Transloco.
- **New accessible-name inputs** on the loading indicators (`ariaLabel` of
  `shk-loading-spinner`, `-dots` and `-bar`) and a translated placeholder for
  the wizard's step without content (`ui.wizard.emptyStep`).

### Changed

- **Label inputs are overrides.** `label`, `message`, `confirmLabel`,
  `placeholder`, `openMenuLabel`, the timeline/wizard texts, the sidebar and
  fieldset tooltips and the modal buttons now default to `undefined`; the
  component resolves its key. Passing a string behaves exactly as before.
- **Table fallbacks are English**: filter modes, row severities, `Clear`,
  pagination and `Resize column` labels.
- **Select**: the placeholder, the "no selection" option, the search box and
  the loading-more footer resolve `ui.select.*`.
- **Select `errorMessages`** defaults to `{}`, so the built-in
  `validation.required` key applies instead of a hardcoded Spanish message.
- **ConfirmDialogService** only forwards the labels the caller sets, instead of
  filling the rest with Spanish literals.

## [2.1.1] — 2026-12-06

### Added

- **`corporative` theme pack.** The corporate navy (`#2a3f8b`) with slate
  surfaces joins the built-in packs (`default`, `ocean`, `violet`, `sunset`).
  Its light and dark scales are pinned by hand, so `theme.name:
'corporative'` looks the same in both modes. It is also shipped as a static
  file (`shirkasoft-ui-components/themes/corporative.css`).

### Fixed

- **`ShkLabels` now reacts to translations that load after startup.** The
  service only bumped its revision on `langChanges$`, which fires _before_ the
  translation file is loaded, so theme packs and option names kept their
  English fallback until something else forced a re-render. It now also
  listens to `selectTranslation()` and recomputes as soon as the translation
  arrives (and on every later language change).
- **Showcase dark-mode toggle.** The header button now writes `theme.scheme`
  through `ShkConfigService` instead of only applying it, so the choice is
  stored and survives a preset change and a page reload.
- **An explicit layer now bypasses an active preview.** `ShkConfigService.set()`
  sent every write to the draft while `beginDraft()` was active, so toggling
  light/dark from the header inside a settings screen ended up in the draft
  and was discarded on exit. Passing the layer (`set('theme.scheme', 'dark',
'device')`) now writes it where it belongs.

## [2.1.0] — 2026-12-06

Configuration layers, theme packs as data and a runtime dark palette.

### Added

#### Configuration layers (`shirkasoft-ui-components/config`)

- **Three layers** for every option, read in this order: `draft` (an admin
  preview), `device` (the user's own choice), `shared` (the system-wide value)
  and finally the option's default. `ShkOptionEntry.source` tells a settings
  screen where the current value comes from (`draft`, `device`, `shared` or
  `default`).
- **`scope` per option** (`'device' | 'shared'`): `ShkConfigService.set()`
  writes to the option's scope (`device` by default). The layer can also be
  forced per call: `set('theme.primary', '#2563eb', 'shared')`.
- **Preview and commit**: `beginDraft()`, `commitDraft()`, `discardDraft()`,
  `setShared()` and the `isPreviewing` signal. While a preview is active every
  `set()` goes to the draft, so the same settings screen works for users and
  administrators.
- **`ShkConfigSync`** (`SHK_CONFIG_STORE`): `load()`, `preview()`, `save()`,
  `discard()`, with `status`, `revision`, `error` and `isDirty`.
- **`ShkConfigConflictError`** and **`configRevision()`**
  (`sha256(canonical_json(values))`, first 16 hex characters) for optimistic
  locking: a store rejects a save made on a stale revision.
- **`withSharedConfig(store)`** to plug the shared layer (usually the backend)
  and **`withLabels({ … })`** for apps that do not use Transloco.

#### Theme

- **Theme packs are data**: a pack is `{ primary, label?, surface?, vars?,
darkVars? }`, and the stylesheet is generated at runtime, so `theme.name`
  works without importing `themes/*.css`. The published CSS files are still
  shipped for apps that prefer a static import.
- **Dark scale for any primary color** (`primaryScaleDark`): dark tints for
  `primary-50…200`, light tones for `300…500`, the brand color for `600` and a
  light hover for `700`. Every theme, including custom ones, has a usable dark
  mode; the default theme gets one too (`html.dark`).
- **`theme.surface`** neutral palette (`slate`, `gray`, `zinc`, `neutral`,
  `stone`) applied with `data-shk-surface`, with its own dark variant.
- **`withTheme({ primary, surface, scope })`**: a runtime primary color and
  surface override on top of any theme, written to the configured layer.
- **`shk-theme-picker [inline]`**: the same customizer renders embedded in a
  page (no trigger, no popover), in the order presets → primary → surface.
  Picking the preset's own color clears the override instead of pinning it.

#### Translations

- **`ShkLabels`**: the library's own labels (option names, descriptions,
  theme packs, color names, surface palettes) are translated through Transloco
  when it is configured, then `withLabels()` overrides, then the English
  fallback. Labels follow `langChanges$` without a reload.
- Every option definition now carries `labelKey`/`descriptionKey`, and
  `ShkOptionChoice` carries `labelKey`.

### Changed

- **`provideShk()` persists by default** in `localStorage` under `shk-config`;
  `withPersistence({ storageKey })` still overrides the key.
- **`ShkThemeService` only applies the theme.** `theme.name` and
  `theme.scheme` are options of `ShkConfigService`, which owns the value and
  its persistence. The old `shk-theme`/`shk-scheme` keys are migrated once and
  removed.
- The primary override is a generated stylesheet
  (`html[data-shk-primary][data-shk-primary]` plus `html.dark[…]`) instead of
  an inline style, so it has a dark variant and out-ranks the theme packs.
- `reset(key)` clears the local layer only; a shared value belongs to the
  system.
- `@lucide/angular` updated to 1.88.0 and the icon data regenerated
  (108 icons).

### Fixed

- **`apply()` callbacks no longer fight the service they drive.** They run
  untracked, so a callback that reads the signals of its own service (as
  `ShkThemeService.setScheme()` does) cannot make the registry effect re-run
  and put the previous value back. Before, calling
  `ShkThemeService.setScheme('light')` from the app was immediately reverted
  to the registry's value.
- **Table: changing `rowsPerPage` now re-slices the page.** The rows-per-page
  signal is observed with an `effect` and the current page is clamped, so the
  table no longer keeps showing the previous slice (or skips rows) while the
  pager already computed the new page count.

### Testing

- Unit tests run locally with Vitest + jsdom (`ng test ui-components`, 32
  tests) covering the palette, the layers, the sync/conflict flow, the
  `apply()` tracking regression and the table pagination regression. They are
  not part of CI.

## [2.0.1] — 2026-12-04

### Added

- Full **Signal Forms** support: `errors`, `invalid`, `touched` and `dirty`
  inputs on `shk-text-field`, `shk-select`, `shk-date-picker`,
  `shk-price-input` and `shk-file-upload`, so `[formField]` binds them
  automatically.
- `utils/field-errors.ts` helpers (`signalErrorsToMap`, `errorMessagesFromMap`)
  shared by Reactive Forms and Signal Forms.

### Fixed

- `shk-text-field`: proxy control for the native input when there is no
  `FormControl`, model/DOM synchronization and `hasValue` based on the model.
- `shk-date-picker`: blurring the input marks the field as touched.
- `shk-file-upload`: local type/size errors are combined with the Signal Forms
  ones.

## [2.0.0] — 2026-12-03

### Added

- **Angular 22.3** and TypeScript 6 support with the new build pipeline.
- **Signal Forms** contracts (`FormValueControl`, `FormCheckboxControl`) in the
  seven form controls, imported with `import type` (no runtime cost), next to
  the existing `ControlValueAccessor`.
- **Icons as SVG data** in `shirkasoft-ui-components/icons`, painted with
  `ShkIconDirective` (`<svg [shkIcon]="icon">`). `@lucide/angular` is no longer
  a peer dependency.
- **Four built-in themes** (`default`, `ocean`, `violet`, `sunset`) plus
  `withTheme({ themes })` to generate a pack from one color.
- **`ShkThemeService`** and `provideShkTheme()` in
  `shirkasoft-ui-components/theme`.
- **Lighthouse CI** (`lighthouserc.json` + workflow) and `pnpm lighthouse` to
  run it locally.

### Changed

- **No Tailwind dependency.** The library compiles its own CSS and publishes
  `baseline.css`; consumers do not need Tailwind. The showcase still uses
  Tailwind 4 as application code.
- **Zoneless**: the showcase uses `provideZonelessChangeDetection()` with
  `polyfills: []`; `zone.js` is no longer a dependency.
- The `rose` theme was retired to keep red for danger states.
- Initial showcase load went from 952 kB to 500 kB uncompressed (−47.4 %);
  `main` from 788 kB to 425 kB.
- `pnpm` 12.25.1 pinned with `packageManager`.

[2.1.0]: https://github.com/Ansem13/shirkasoft-ui-components/compare/v2.0.1...v2.1.0
[2.0.1]: https://github.com/Ansem13/shirkasoft-ui-components/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/Ansem13/shirkasoft-ui-components/releases/tag/v2.0.0
