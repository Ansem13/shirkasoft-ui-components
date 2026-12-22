# Shirkasoft UI Components

<p align="center">
  <a href="https://github.com/Ansem13/shirkasoft-ui-components/releases"><img src="https://img.shields.io/npm/v/shirkasoft-ui-components?style=flat&logo=npm&label=version" alt="npm version" /></a>
  <a href="https://github.com/Ansem13/shirkasoft-ui-components/issues"><img src="https://img.shields.io/github/issues/Ansem13/shirkasoft-ui-components?style=flat&logo=github" alt="GitHub issues" /></a>
  <a href="https://github.com/Ansem13/shirkasoft-ui-components"><img src="https://img.shields.io/badge/source-github-181717?style=flat&logo=github" alt="GitHub source" /></a>
  <a href="https://ui-library.shirkasoft.com/"><img src="https://img.shields.io/badge/showcase-online-10b981?style=flat&logo=githubpages" alt="Showcase" /></a>
  <a href="#accessibility"><img src="https://img.shields.io/badge/a11y-WCAG%202.2%20AA-047857?style=flat" alt="Accessibility: WCAG 2.2 AA" /></a>
</p>

<p align="center">
  Created by <a href="https://shirkasoft.com" target="_blank"><strong>Shirkasoft</strong></a>
</p>

<p align="center">
  <img src="projects/showcase/public/readme.png" alt="Shirkasoft UI Components showcase" />
</p>

## Accessibility

Accessibility is a first-class requirement of every component, not an add-on:
the target is **WCAG 2.2 level AA**, following the
[WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) patterns.

**How it is checked.** Every showcase page (45 pages, light and dark mode) is
audited with [axe-core](https://github.com/dequelabs/axe-core) against the
`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa` and `best-practice` rules, and the
keyboard flows below are exercised in a real browser. The last audit reports
**no violations** except the reduced contrast of *disabled* toggles, which
WCAG exempts (inactive controls, SC 1.4.3).

**What you get out of the box**

- **Keyboard**: every interactive part is reachable with <kbd>Tab</kbd> and
  works with the keys of its ARIA pattern (table below). Focus is always
  visible (`:focus-visible` ring).
- **Focus management**: modal, drawer and confirm dialog trap the focus, move it
  inside on open and give it back to the trigger on close
  (`ShkFocusTrapDirective`). For non-modal panels use `[shkFocusTrap]="false"`:
  it still moves the focus in and returns it on close, but lets Tab leave.
  <kbd>Escape</kbd> closes only the topmost layer (a select open inside a modal
  closes first).
- **Names and states**: fields are bound to their `<label>` (or take
  `ariaLabel`), errors are linked with `aria-describedby` and announced with
  `aria-invalid`; toggles, tabs, trees, menus and listboxes expose
  `aria-checked`, `aria-selected`, `aria-expanded`, `aria-current` and
  `aria-sort` as they change. Decorative icons are `aria-hidden`.
- **Live regions**: `shk-notification` toasts use `role="alert"`; `shk-alert`
  uses `role="alert"` for errors and warnings and `role="status"` for info and
  success (override with its `role` input).
- **Contrast**: text colors meet 4.5:1 in light and dark mode. Fills behind
  white text use `--shk-primary-solid` (700 in light mode, 800 in dark), so a
  custom primary color stays readable; set it yourself if your brand needs a
  different shade.
- **Built-in texts** (close, remove, pagination, "Select…") come in English and
  follow your Transloco language or `withLabels()`, so screen readers hear
  them in the user's language.

**Keyboard support**

| Component | Keys |
| --- | --- |
| Accordion | <kbd>↑</kbd> <kbd>↓</kbd> move between headers, <kbd>Home</kbd> / <kbd>End</kbd>, <kbd>Enter</kbd> / <kbd>Space</kbd> toggle |
| Tabs | <kbd>←</kbd> <kbd>→</kbd> move and select, <kbd>Home</kbd> / <kbd>End</kbd> |
| Segmented, radio cards | Arrow keys move the selection, <kbd>Home</kbd> / <kbd>End</kbd> |
| Select, autocomplete, tags input | <kbd>↓</kbd> <kbd>↑</kbd> move in the list, <kbd>Enter</kbd> picks, <kbd>Escape</kbd> closes; tags: <kbd>Enter</kbd> or comma adds, <kbd>Backspace</kbd> removes the last |
| Menu | <kbd>↓</kbd> <kbd>↑</kbd> <kbd>Home</kbd> <kbd>End</kbd>, <kbd>Enter</kbd> runs, <kbd>Escape</kbd> / <kbd>Tab</kbd> close |
| Tree, tree select | <kbd>↑</kbd> <kbd>↓</kbd> move, <kbd>→</kbd> expands / enters, <kbd>←</kbd> collapses / goes to the parent, <kbd>Home</kbd> / <kbd>End</kbd>, <kbd>Enter</kbd> / <kbd>Space</kbd> select or check |
| Date picker | Type the date, or <kbd>↓</kbd> / <kbd>Alt</kbd>+<kbd>↓</kbd> opens the calendar on the selected day (or today); <kbd>Tab</kbd> moves through the days (each one is read as a full date), <kbd>Enter</kbd> picks, <kbd>PageUp</kbd> / <kbd>PageDown</kbd> change month, <kbd>Escape</kbd> closes and returns to the field |
| OTP input | Type to advance, <kbd>←</kbd> <kbd>→</kbd> <kbd>Home</kbd> <kbd>End</kbd>, <kbd>Backspace</kbd> goes back, paste fills every box |
| Knob | Arrow keys change the value |
| Table | <kbd>Enter</kbd> / <kbd>Space</kbd> on a header sorts, <kbd>←</kbd> <kbd>→</kbd> on a column border resize it (<kbd>Shift</kbd> = bigger steps) |
| Command palette | <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> opens, <kbd>↑</kbd> <kbd>↓</kbd> <kbd>Home</kbd> <kbd>End</kbd>, <kbd>Enter</kbd> runs, <kbd>Escape</kbd> closes |
| Modal, drawer, confirm dialog, popover | <kbd>Tab</kbd> stays inside, <kbd>Escape</kbd> closes and returns the focus |
| Tooltip | Shows on focus as well as hover, <kbd>Escape</kbd> hides it |
| Sidebar | Groups are buttons with `aria-expanded`; with `routerLinks` the items are links with `aria-current="page"` |

**Your part.** Give every field a `label` (or `ariaLabel` when the label is
visual only), give `ariaLabel` to tables, breadcrumbs and sidebars when a page
has more than one, and keep your own colors at 4.5:1 for text. Found a barrier?
Please [open an issue](https://github.com/Ansem13/shirkasoft-ui-components/issues).

## Shirkasoft UI Components 2.3

> **Version 2.3 has arrived.** It adds **13 new components** (Avatar, Badge,
> Card, Alert, Stat card, Drawer, Popover, Accordion, Tree/TreeSelect,
> PhoneInput, OtpInput, TagsInput and Command palette), shared form-control
> plumbing (`ShkValueControl`, `SHK_FIELD_STYLES`), focus-trap and portal
> utilities, and a full **WCAG 2.2 AA** accessibility pass over every showcase
> page. `baseline.css` is removed: the library is plain CSS only.
>
> See the [Accessibility](#accessibility) section for keyboard support and the
> [CHANGELOG](./CHANGELOG.md#230--2026-12-18) for every change.

### What's new in 2.3.1

- **File upload drag & drop toggle**: new `dragAndDrop` input (default
  `true`) accepts drops in `display="box"` and over the projected content of
  `display="trigger"`, highlights the target while dragging, ignores non-file
  drags and can be disabled with `[dragAndDrop]="false"`. New
  `fileUpload.maxReached` label key for the maximum-files notice. See
  [FileUpload](#fileupload-shk-file-upload).
- **Table toolbar**: the left slot is only reserved when there is search,
  clear-button or filter content, so header actions align left when search is
  hidden.
- **Showcase**: added a `display="trigger"` file upload example and translated
  the remaining English/Spanish page texts; fixed command palette spacing,
  expanded example menu clipping, mobile sidebar stacking and table example
  title.

### What's new in 2.3

- **New components**: Avatar and avatar group, Badge, Card, Alert, Stat card,
  Drawer, Popover, Accordion, Tree and TreeSelect, PhoneInput, OtpInput,
  TagsInput and Command palette. Each one is documented under
  [Components](#components) and published from its own subpath.
- **Shared form-control base**: `ShkValueControl<T>` and `SHK_FIELD_STYLES` in
  `shirkasoft-ui-components/utils`. TreeSelect, PhoneInput, OtpInput and
  TagsInput implement both `ControlValueAccessor` and Signal Forms'
  `FormValueControl<T>` through it, and inherit the common form inputs
  (`label`, `ariaLabel`, `hint`, `required`, `disabled`, `readonly`, `errors`,
  `invalid`, `touched`, `errorMessages`) plus the `touch` output.
- **Focus and portal utilities**: `ShkFocusTrapDirective` (`[shkFocusTrap]`,
  also `[shkFocusTrap]="false"` for non-modal panels), `PortalDirective`
  (`[shkPortal]`) and `portalToBody()` in `shirkasoft-ui-components/utils`.
- **Accessibility**: dialogs are named `role="dialog"` / `role="alertdialog"`
  with `aria-modal` and focus management; Escape closes only the top-most
  layer; tabs, tooltips, table headers, date picker, breadcrumb, wizard,
  timeline, sidebar and loading indicators gained accessible names, states and
  keyboard behavior. See [Accessibility](#accessibility).
- **Contrast tokens**: `--shk-primary-solid` / `--shk-primary-solid-hover` and
  `--shk-success-700`, `--shk-warning-700`, `--shk-info-700`; every fill behind
  white text uses them.
- **Other additions**: modals stack instead of replacing each other and
  `ModalService.closeModal(config)` closes a given one; Escape closes the
  top-most modal; notifications can show a progress bar; charts follow the
  active theme (`[themed]` opt-out); Sidebar gained section labels via
  `groups`, `routerLinks`, `ariaLabel`, `singleExpand` and
  `--shk-sidebar-brand-height`; Button forwards `ariaExpanded`,
  `ariaPressed`, `ariaHaspopup`, `ariaControls` and `ariaKeyshortcuts`; Text
  field gained `ariaLabel`.
- **Removed**: `baseline.css` and its `build:baseline` script / CSS layers. If
  your templates relied on its Tailwind-like utilities, generate them in your
  app or write your own CSS.

## Shirkasoft UI Components 2.2

> **Version 2.2 has arrived.** Every built-in text of the components (confirm
> dialog, uploader, timeline, wizard, sidebars, select, loading indicators and
> modal) now resolves through **Transloco** with an English fallback instead of
> being hardcoded in Spanish. Inputs are optional overrides, so passing your own
> text keeps working exactly as before.

### What's new in 2.2

- **Translatable component copy**: built-in labels use the `ui.*` keys
  (`ui.confirmDialog.*`, `ui.fileUpload.*`, `ui.timeline.*`, `ui.wizard.*`,
  `ui.railSidebar.*`, `ui.sidebar.*`, `ui.fieldset.*`, `ui.select.*`,
  `ui.loading.*`, `ui.modal.*`), then `withLabels()` overrides, then English.
  (Later components such as breadcrumb, autocomplete and timeline also resolve
  their own keys through the same mechanism.)
- **Inputs are overrides**: every label input defaults to `undefined`, so the
  component resolves it. Bind it to replace the text or to localize it yourself.
- **`ShkLabels.get(key, fallback, params?)`** interpolates `{{placeholders}}` in
  translations, overrides and fallbacks (counts, step names).
- **English fallbacks in the table**: filter modes, row severities, clear,
  pagination and resize labels. The select no longer overrides
  `validation.required` with a hardcoded message.

### What's new in 2.2.1–2.2.3

- **2.2.1 — new controls and table/button options**: `shk-date-range-picker`
  (`FormValueControl<DateRangeValue | null>`), `shk-segmented`
  (`FormValueControl<T | null>`), `shk-checkbox-group`
  (`FormValueControl<T[]>`), `shk-menu`, and
  `ModalService.closeModal(config)`. Modals now stack, keeping the lower ones
  alive and `inert`. Table gained `paginator`, `rowClickable`, `activeRow` and
  column `align`; Button forwards ARIA attributes (`ariaExpanded`,
  `ariaPressed`, `ariaHaspopup`, `ariaControls`, `ariaKeyshortcuts`).
- **2.2.2 — autocomplete, radio cards and field improvements**:
  `shk-autocomplete` and `shk-radio-cards`; `ariaLabel` on Toggle and Select;
  `prefixIcon` and `readonly` on Text field; `display="trigger"` and `open()`
  on File upload; the password reveal button is always shown for
  `type="password"` with an accessible name and `aria-pressed`.
- **2.2.3 — required indicator and form fixes**: a red `*` appears next to the
  label of Text field, Select, Date picker, Price input, File upload and Toggle
  when required (explicit `required`, detected from a `FormControl` with
  `Validators.required`, or forwarded automatically by `[formField]` from
  `required()`); `control` / `formGroup` inputs on File upload and Toggle;
  fixes for Select multiple mode with a reactive `FormControl` and Price input
  initial value with Signal Forms.

## Shirkasoft UI Components 2.1

> **Version 2.1 has arrived.** Version 2.1 turns the configuration registry into
> **layers** (device / shared / draft) with an admin preview, ships **theme
> packs as data** with a generated **dark scale for any primary color**, and
> adds an **inline theme picker**, translated library labels and a table
> pagination fix.

### What's new in 2.1

- **Configuration layers**: every option is read from `draft` → `device` →
  `shared` → `default`. `ShkConfigService.set()` writes to the layer of the
  option's `scope` (`device` by default), or to the draft while a preview is
  active (`beginDraft()`/`commitDraft()`/`discardDraft()`).
- **`ShkConfigSync` + `ShkConfigStore`**: load, preview and save the system
  configuration, with `isDirty`, `status`, `revision` and conflict handling
  through `ShkConfigConflictError`.
- **Theme packs as data** (`vars`/`darkVars`): the CSS is generated at runtime,
  so `theme.name` works without importing `themes/*.css`.
- **Dark scale for any primary color**: every theme (custom ones included) gets
  its generated dark variant.
- **`shk-theme-picker [inline]`** to embed it in a settings screen, and library
  labels translatable with Transloco (`withLabels()` as an alternative), with
  English as the fallback.
- **Table**: changing rows per page splits the page again and adjusts the
  current page instead of keeping the previous slice.

## Shirkasoft UI Components 2.0

> **Version 2.0 has arrived.** Version 2.0 is built on **Angular 22.3** and drops Tailwind from the library in favor of plain CSS driven by `--shk-*` custom properties. It ships **five color themes**, provider-based configuration and explicit `OnPush` change detection across every component.

Angular 22 UI component library built with **standalone components**, **Angular signals**, **pure CSS + CSS custom properties**, and **light/dark theme** support.

### Angular compatibility

| Angular version | Library line | npm dist-tag      | Docs                                  |
| --------------- | ------------ | ----------------- | ------------------------------------- |
| 22.3+           | `2.x`        | `latest`, `ng22`  | https://ui-library.shirkasoft.com/    |
| 21.2+           | `1.x`        | `ng21`            | https://ui-library.shirkasoft.com/v1/ |

Both lines get the same features (configuration, theme picker, themes, pure
CSS…) and fixes; each one is built and tested with its own Angular major. If
your app is on Angular 21:

```bash
pnpm add shirkasoft-ui-components@ng21
```

## Installation

There is one release line per Angular major, each with its own npm dist-tag and
documentation site:

| Line  | Angular | Install                                    | Docs                                    |
| ----- | ------- | ------------------------------------------ | --------------------------------------- |
| `2.x` | 22      | `npm install shirkasoft-ui-components`     | https://ui-library.shirkasoft.com/      |
| `1.x` | 21      | `npm install shirkasoft-ui-components@ng21`| https://ui-library.shirkasoft.com/v1/   |

```bash
pnpm add shirkasoft-ui-components          # Angular 22 (latest / @ng22)
pnpm add shirkasoft-ui-components@ng21     # Angular 21
```

### Peer Dependencies

| Package            | Minimum version | Required by                     |
| ------------------ | --------------- | ------------------------------- |
| @angular/common    | ^22.3.0         | always                          |
| @angular/core      | ^22.3.0         | always                          |
| @angular/forms     | ^22.3.0         | form controls (CVA / Signal Forms) |
| @angular/router    | ^22.3.0         | components that link routes     |
| rxjs               | ^7.8.0          | always                          |
| @jsverse/transloco | >= 8.0.0        | installed; configuring it is optional |
| chart.js           | ^4.4.0          | chart                           |

`@jsverse/transloco` and `chart.js` are declared as **optional** peers.
No component needs Transloco to be *configured*: without `provideTransloco()`
every built-in text (validation messages, table labels, page report…) falls
back to English, and `withLabels()` can translate them. The package itself
must still be **installed**, because the `config` entry imports it to use it
when it is there. Icons
ship with the library as SVG data, so there is no icon peer to install. The root entry point is empty, so you only pay for (and only
need to install) the peers of the components you actually import.

**No Tailwind.** The library is plain CSS: `--shk-*` custom properties plus each component's own encapsulated styles. Consumers do not need Tailwind at all. The showcase site uses Tailwind 4, but that is app code, not part of the published package.

## Icons

The library renders Lucide icons from plain SVG data through the
`shirkasoft-ui-components/icons` entry point. No icon package is required and
no Angular component is created per icon, which keeps the initial bundle small:

```typescript
import { ICON_NODES, ShkIconDirective } from 'shirkasoft-ui-components/icons';

@Component({ imports: [ShkIconDirective], /* ... */ })
export class MyComponent {
  protected readonly plus = ICON_NODES.LucidePlus;
}
```

```html
<svg [shkIcon]="plus" class="w-4 h-4"></svg>
```

The icons used by the library are exported as data (`LucidePlus`,
`LucideChevronDown`, …) and also by kebab-case name in `ICON_BY_NAME`. The same
data can be passed to the `icon` inputs of the components, either directly or
through `getIcon('plus')` from `shirkasoft-ui-components/utils`. To add a new
icon, import its `LucideX` name anywhere under `projects/` and run
`pnpm build:icons`: the entry point is generated from the Lucide sources.

`ShkIconDirective` (`svg[shkIcon]`) renders `IconNode` SVG data inside the
`<svg>` and accepts `shkIcon` (an `IconNode` or `null`; use `getIcon()` to
resolve a registered name, or pass the data directly), `size` (default `24`),
`strokeWidth` (default `2`) and `color` (default `'currentColor'`). It sets
`aria-hidden="true"` on the SVG unless you give it `aria-label`,
`aria-labelledby` or `role`. The `utils` entry also exports `getIcon(icon,
fallback?)` (resolves a registered name from `ICONS` / `ICON_BY_NAME` or
returns an `IconNode`), `ICONS`, and `isIconResolver` (detects per-row
resolver functions such as `(row) => 'pencil'`); `icons` exports `IconNode`,
`ICON_NODES`, `ICON_BY_NAME` and the generated icon data.

## Theme Setup

Import the base theme in your global `styles.css`:

```css
@import 'shirkasoft-ui-components/theme.css';
```

`theme.css` only imports `tokens.css`: the `--shk-*` variables, dark mode, the
`shk-control` form-control base and a small closed list of `shk-*` utilities
(`shk-sr-only`, `shk-block`, `shk-inline-block`, `shk-flex`, `shk-inline-flex`,
`shk-grid`, `shk-hidden`, `shk-truncate`, `shk-nowrap`,
`shk-pointer-events-none`, `shk-text-center`, `shk-w-full`). You can import
either file. Each component carries its own layout CSS, so nothing else is
needed.

In addition to the primary/surface scales, the tokens include the solid fill
pair `--shk-primary-solid` / `--shk-primary-solid-hover` (700/800 in light
mode, 800/900 in dark, also generated for custom themes) used behind white
text, and `--shk-success-700`, `--shk-warning-700`, `--shk-info-700` for
readable solid status fills.

> **Removed in 2.3.0: `baseline.css`.** It was a frozen snapshot of Tailwind
> utilities (`flex`, `p-4`, `text-sm`…) that `theme.css` used to import. No
> component uses it any more. If your own templates relied on those classes,
> generate them in your app (for example with Tailwind) or write your own CSS.

The theme is based on `--shk-*` CSS variables. To customize colors, override the variables in `:root` (light mode) and `.dark` (dark mode):

```css
:root {
  --shk-primary-500: #3b82f6;
  --shk-primary-600: #2563eb;
  /* ... */
}
```

### Built-in color themes

The default (emerald) palette lives in `theme.css`. Five theme packs in total
are published (`theme.css`, `corporative.css`, `ocean.css`, `sunset.css`,
`violet.css`), scoped by a `data-shk-theme` attribute:

| Theme         | Import                                                    | Attribute                        |
| ------------- | --------------------------------------------------------- | -------------------------------- |
| `default`     | `shirkasoft-ui-components/theme.css`                      | — (no attribute)                 |
| `ocean`       | `shirkasoft-ui-components/themes/ocean.css`               | `data-shk-theme="ocean"`         |
| `violet`      | `shirkasoft-ui-components/themes/violet.css`              | `data-shk-theme="violet"`        |
| `sunset`      | `shirkasoft-ui-components/themes/sunset.css`              | `data-shk-theme="sunset"`        |
| `corporative` | `shirkasoft-ui-components/themes/corporative.css`         | `data-shk-theme="corporative"`   |

```css
@import 'shirkasoft-ui-components/theme.css';
@import 'shirkasoft-ui-components/themes/ocean.css';
@import 'shirkasoft-ui-components/themes/violet.css';
@import 'shirkasoft-ui-components/themes/sunset.css';
@import 'shirkasoft-ui-components/themes/corporative.css';
```

```html
<html data-shk-theme="ocean">
```

### Zero `::ng-deep`

The library ships only CSS custom properties (`--shk-*`), a few `shk-*`
utility classes and each component's own encapsulated styles. There is **zero `::ng-deep`** in the library: theme overrides are
done through CSS variables in `:root` / `.dark` and through the `data-shk-theme`
attribute, not by piercing component encapsulation.

### Theme service and providers

The `shirkasoft-ui-components/theme` entry point exposes `ShkThemeService` and
`provideShkTheme()`. The service **only applies** the theme: it flips an
attribute and a class on `<html>`, follows `prefers-color-scheme` when the
scheme is `system`, and never re-renders components.

Since 2.1 the values are owned by the configuration registry
(`theme.name`/`theme.scheme` in `shirkasoft-ui-components/config`), which also
persists them (device layer, shared layer or an admin preview). The recommended
setup is `provideShk(withTheme(...))`; `provideShkTheme()` still works for
existing apps but no longer persists — a pre-2.1 `shk-theme`/`shk-scheme`
selection is migrated once into `shk-config` and removed.

```typescript
// app.config.ts — recommended
import { provideShk, withTheme } from 'shirkasoft-ui-components/config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideShk(withTheme({ defaultTheme: 'ocean', defaultScheme: 'system' })),
  ],
};
```

```typescript
// app.config.ts — previous releases, still supported
import { provideShkTheme } from 'shirkasoft-ui-components/theme';

export const appConfig: ApplicationConfig = {
  providers: [provideShkTheme({ defaultTheme: 'ocean', defaultScheme: 'system' })],
};
```

```typescript
import { ShkThemeService } from 'shirkasoft-ui-components/theme';

@Component({ /* ... */ })
export class ThemeSwitcher {
  readonly theme = inject(ShkThemeService);

  setOcean()        { this.theme.setTheme('ocean'); }
  toggleDarkMode()  { this.theme.toggleDark(); }
  useSystem()       { this.theme.setScheme('system'); }
}
```

`setTheme`/`setScheme` on the service apply the value without storing it; the
settings UI should write the options instead (`config.set('theme.name', …)`) so
the choice survives a reload.

The service also exposes `availableThemes` (`SHK_THEMES`), `theme`, `scheme`,
`isDark` and `isSystem` as signals, plus `previewTheme(theme)` to apply a pack
for a live preview without storing it. The `theme` entry exports `SHK_THEMES`,
`DEFAULT_SHK_THEME_CONFIG`, the `ShkThemeName`, `ShkColorScheme`,
`ShkThemeConfig` and `ResolvedShkThemeConfig` types, and `provideShkTheme()`.

| Option             | Default           | Description                                    |
| ------------------ | ----------------- | ---------------------------------------------- |
| `defaultTheme`     | `'default'`       | Theme applied when nothing is stored.          |
| `defaultScheme`    | `'system'`        | `light`, `dark` or `system`.                   |
| `attribute`        | `'data-shk-theme'`| Attribute written on `<html>`.                 |
| `darkClass`        | `'dark'`          | Class toggled on `<html>` for dark mode.       |
| `persist`          | `true`            | Deprecated: the registry persists the values.  |
| `storageKey`       | `'shk-theme'`     | Deprecated: only read to migrate pre-2.1 keys. |
| `schemeStorageKey` | `'shk-scheme'`    | Deprecated: only read to migrate pre-2.1 keys. |

### Dark mode

Dark mode uses the `.dark` class on `<html>` and inverts `--shk-surface-50..900`.
Every primary color gets its own dark scale (dark tints for `primary-50…200`,
light tones for `300…500`, the brand color for `600` and a light hover for
`700`), so buttons keep their brand color and white text stays readable.
`ShkThemeService` handles the class for you; without the service, toggle it
manually:

```typescript
document.documentElement.classList.toggle('dark');
```

To avoid a flash of the wrong theme, apply the stored values before first paint.
Since 2.1 the options live in the `shk-config` JSON:

```html
<script>
  (function () {
    try {
      var config = JSON.parse(localStorage.getItem('shk-config') || '{}');
      var scheme = config['theme.scheme'];
      var theme = config['theme.name'];
      var dark = scheme === 'dark' || (scheme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
      if (dark) document.documentElement.classList.add('dark');
      if (theme && theme !== 'default') document.documentElement.setAttribute('data-shk-theme', theme);
      if (config['theme.primary']) document.documentElement.setAttribute('data-shk-primary', '');
      if (config['theme.surface']) document.documentElement.setAttribute('data-shk-surface', config['theme.surface']);
    } catch (e) { /* storage blocked or empty */ }
  })();
</script>
```

---

## Configuration (`shirkasoft-ui-components/config`)

Library-wide options live in a single **options registry**: every option has a
key (`dates.format`), a module, a type and a default. Configure the modules you
need at bootstrap; change any option at runtime and every component that uses it
updates by itself. Component inputs always win over the configured value.

```typescript
// app.config.ts
import {
  provideShk, withDates, withNumbers, withTheme, withOptions, withLabels,
} from 'shirkasoft-ui-components/config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideShk(
      withDates({ locale: 'es', format: 'dd/MM/yyyy', hourFormat: '24' }),
      withNumbers({ locale: 'es-ES', currency: 'EUR', decimals: 2 }),
      withTheme({
        defaultTheme: 'indigo',
        defaultScheme: 'system',
        themes: { indigo: { primary: '#4f46e5', label: 'Indigo' }, brand: '#0f766e' },
      }),
      withOptions([{ key: 'app.pageSize', module: 'app', type: 'number', default: 20, label: 'Rows' }]),
      withLabels({ 'theme.presets.indigo': 'Indigo' }), // optional, for non-Transloco apps
    ),
  ],
};
```

Options persist in `localStorage` (`shk-config`) by default; use
`withPersistence({ storageKey })` only to change the key.

| Module            | Options                                                                                       | Used by                                   |
| ----------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `withDates`       | `dates.locale` · `dates.format` · `dates.displayStyle` · `dates.hourFormat` · `dates.weekStart` | date picker, table `date` columns        |
| `withNumbers`     | `numbers.locale` · `numbers.currency` · `numbers.currencySymbol` · `numbers.decimals`          | price input, table `currency` columns     |
| `withTheme`       | `theme.name` · `theme.scheme` · `theme.primary` · `theme.surface`                              | the whole UI (CSS variables)              |
| `withOptions`     | your own keys                                                                                 | your app                                  |
| `withPersistence` | — (storage key)                                                                               | the registry                              |
| `withSharedConfig`| — (a `ShkConfigStore`)                                                                        | the shared layer (usually the backend)    |
| `withLabels`      | — (translation overrides)                                                                     | the library's own labels                  |

Without any configuration the components behave as before: dates `dd/MM/yyyy`
(`MM/dd/yyyy` for English locales), month names in Spanish, `$` and two decimals.

**Runtime changes and settings screens.** `ShkConfigService` is the registry:

```typescript
const config = inject(ShkConfigService);

config.options();                        // every option: definition + value + source
config.modules();                        // ['dates', 'numbers', 'theme', 'app']
config.get('dates.format')();            // signal → 'dd/MM/yyyy'
config.set('numbers.currency', 'CUP');   // validated; invalid values throw
config.set('theme.primary', '#2563eb', 'shared'); // force a layer
config.reset('numbers.currency');        // back to the default (or reset() for all)
```

`set` validates against the definition (type, `choices`, `min`/`max`). Options
with `allowCustom` (locales, currency codes, date patterns) also accept values
outside their suggested choices.

**Other `ShkConfigService` members:**

| Member | Description |
| ------ | ----------- |
| `options()` | Signal with every option: definition, value and source (`draft` / `device` / `shared` / `default`). |
| `modules()` | Signal with the registered module names. |
| `get(key)` | Signal with the option value. |
| `value(key)` | Current value read once (non-reactive). |
| `has(key)` | Whether the option is registered (e.g. `theme.*` only exists with `withTheme()`). |
| `set(key, value, layer?)` | Validates and writes to the draft while previewing, otherwise to `layer` or the option's `scope` (`device` by default). |
| `reset(key?)` | Restores one option (or all) to its default. |
| `register(defs)` | Adds more option definitions at runtime. |
| `device()`, `shared()`, `draft()` | Read-only signals of each layer's explicit values (`draft` is `null` when no preview is active). |
| `isPreviewing()` | Signal: whether a draft preview is active. |
| `beginDraft()`, `commitDraft()`, `discardDraft()` | Start, commit or cancel an admin preview. |
| `setShared(values)` | Replaces the shared layer with values loaded from a store; invalid or unknown keys are ignored. |
| `apply(key, callback)` | Runs `callback` with the current value and on every change; used by `withTheme()` to apply options to the DOM. |
| `bind(key, source)` | Deprecated: binds an option to an external value source (`ShkOptionSource`). Use `apply()` for reactions and let the layers store the value. |

**Config helpers** exported from `shirkasoft-ui-components/config`:
`DATE_OPTIONS`, `NUMBER_OPTIONS`, `SHK_THEME_PRESETS`, `configRevision`,
`ShkConfigConflictError`, `ShkConfigSync`, `SHK_CONFIG_STORE`,
`withPersistence({ storageKey? })`, `withSharedConfig(store)`, `withLabels(map)`
and `provideShk(...features)`. Formatting helpers: `formatDate`,
`formatDateStyle`, `formatCurrency`, `formatNumber`, `currencySymbol`,
`currencyDecimals`, `numberSeparators`, `resolveDateFormat`, `toDate` and
`typedDateLayout` (types `ShkIntlStyle`, `TypedDateLayout`). Theme-palette
helpers: `BUILT_IN_PRESETS`, `DEFAULT_PRIMARY`, `PRIMARY_VARS`,
`SURFACE_PALETTES`, `primaryScale`, `primaryScaleDark` (types
`ShkCustomTheme`, `ShkThemePreset`), plus the types `ShkConfigKey`,
`ShkConfigLayer`, `ShkConfigSource`, `ShkConfigValues`, `ShkDateDisplayStyle`,
`ShkOptionChoice`, `ShkOptionDef`, `ShkOptionEntry`, `ShkOptionType`.

**Date patterns** (`dates.format`, `Column.dateFormat`): `yyyy y yy` year ·
`MMMM MMM MM M` month · `dd d` day · `EEEE EEE` weekday · `HH H hh h` hour ·
`mm` · `ss` · `a` · `'literal'` — the common Angular `DatePipe` tokens, so
existing column patterns such as `'MMM d, y'` keep working. Table columns also
accept the Angular named formats `shortDate`, `mediumDate`, `longDate`,
`fullDate`, `short`, `medium`, `long` and `full`. Month and weekday names keep
the locale's casing (`31 dic 2026`, `Dec 31, 2026`).

**Decimals**: `numbers.decimals` defaults to `null`, meaning the currency's own
digits (`$1,234.50`, `¥1,000`, `BD 1.500`); set a number to force them. The helpers `formatDate`, `formatCurrency`,
`formatNumber` and `currencySymbol` are exported for app code too.

### Layers, preview and shared configuration

Every option is read from four places, in this order:

1. `draft` — the preview an admin screen is editing.
2. `device` — the user's own choice (localStorage).
3. `shared` — the system-wide value (the backend).
4. the option's `default`.

`set()` writes to the draft while a preview is active; otherwise to the layer
given as third argument, or to the option's `scope` (`device` by default).
An explicit layer (`set('theme.scheme', 'dark', 'device')`) bypasses the
preview, so a settings screen never swallows the user's own choice.
`ShkOptionEntry.source` tells a settings screen where the current value comes
from, so the same screen serves users and administrators.

```typescript
import { SHK_CONFIG_STORE, ShkConfigStore, ShkConfigSync } from 'shirkasoft-ui-components/config';

// The app implements the store (usually over HTTP); the library never does.
@Injectable({ providedIn: 'root' })
export class ApiConfigStore implements ShkConfigStore {
  load() { /* GET /config → { values, revision } */ }
  save(values, revision) { /* PUT /config → { values, revision } */ }
}

provideShk(
  withTheme({ scope: 'shared' }),            // system-wide theme
  withSharedConfig({ provide: SHK_CONFIG_STORE, useClass: ApiConfigStore }),
);
```

```typescript
const sync = inject(ShkConfigSync);

await sync.load();   // shared values from the backend
sync.preview();      // the screen now edits a draft (live preview)
sync.isDirty();      // true once something changed
await sync.save();   // draft → backend
sync.discard();      // throw the draft away
```

`save()` sends the revision it loaded; a store must reject a stale one with
`ShkConfigConflictError` so a lost update is detected instead of overwriting
another admin. `configRevision(values)` (`sha256(canonical_json(values))`, first
16 hex characters) computes the same string the library uses, and
`sync.status()` / `sync.error()` expose the operation state.

### Library labels

The library's own texts — option names, descriptions, theme pack names, color
names, surface palettes **and every built-in component label** — are translated
through **Transloco** when it is configured (they follow the active language and
its translation load, without a reload), then through `withLabels()` overrides,
and finally fall back to **English**. The keys are `theme.options.*`,
`theme.schemes.*`, `theme.surfaces.*`, `theme.presets.*`, `theme.colors.*`,
`theme.picker.*` and the `ui.*` block below.

Component label inputs (`label`, `placeholder`, `confirmLabel`,
`openMenuLabel`…) are **overrides**: they default to `undefined` and the
component resolves its own key. Pass a translated string, or translate the
`ui.*` key once and let every instance pick it up.

`ShkLabels` exposes `get(key, fallback, params?)` (falls back to the given
text) and `t(key, params?)` (falls back to the English text in
`SHK_DEFAULT_LABELS`, or to the key itself when unknown, so literal messages
still show). `{{name}}` placeholders are interpolated in translations,
`withLabels()` overrides and English fallbacks. `withLabels()` installs a
`SHK_LABEL_OVERRIDES` map, which takes precedence over Transloco.

| Namespace | Keys |
| --------- | ---- |
| `breadcrumb` | `label` |
| `common` | `actions`, `close`, `loading`, `more_options`, `no_records`, `remove`, `search_placeholder` |
| `validation` | `required`, `email`, `minlength`, `maxlength`, `pattern`, `invalid`, `min`, `max`, `minDate`, `maxDate` |
| `ui.autocomplete` | `loading`, `noResults` |
| `ui.confirmDialog` | `title`, `message`, `confirm`, `cancel`, `loading` |
| `ui.fieldset` | `expand`, `collapse` |
| `ui.fileUpload` | `label`, `select`, `change` |
| `ui.loading` | `loading`, `progress` (accessible names) |
| `ui.modal` | `cancel`, `close`, `expand`, `accept`; `modal.formInvalid` |
| `ui.railSidebar` | `home`, `logout`, `collapse`, `openMenu`, `closeMenu` |
| `ui.select` | `placeholder`, `noSelection`, `search`, `loadMore` |
| `ui.sidebar` | `expand`, `collapse` |
| `ui.textField` | `showPassword`, `hidePassword` |
| `ui.timeline` | `add`, `addItem`, `addSubItem`, `items`, `empty`, `optional` |
| `ui.wizard` | `back`, `step`, `prev`, `cancel`, `next`, `finish`, `emptyStep` (`{{step}}`) |
| `fileUpload` (errors) | `invalidType`, `fileTooLarge`, `sizeWarning`, `maxFiles`, `maxReached` |
| `table` | `pageReport`, `rows`, `filterAll`, `selected`, `selectAll`, `selectRow`, `clearSelection`, `clear`, `clearFilters`, `resizeColumn`, `pagination`, `firstPage`, `prevPage`, `nextPage`, `lastPage`, `tooltips.sort`, `tooltips.filter`, `severity.{low,moderate,critical}`, `filter.{matchAll,matchAny,addRule,removeRule,apply,clear,any,selectedCount,yes,no}`, `filter.matchModes.*` |
| new components | `avatar.more`, `statCard.{increase,decrease,noChange,trend}`, `treeSelect.{placeholder,search}`, `phone.{country,invalid}`, `otp.digit`, `tags.add`, `commandPalette.{placeholder,empty,label}` |

```typescript
// A Spanish translation, for an app that does not use Transloco.
withLabels({
  'theme.presets.ocean': 'Océano',
  'theme.options.name': 'Tema',
  'theme.surfaces.slate': 'Pizarra',
});
```

### Theme packs as data

A pack is plain data — `{ primary, label?, surface?, vars?, darkVars? }` — and
the stylesheet is generated at runtime, so `theme.name` works **without**
importing `themes/*.css` (those files are still published for apps that prefer a
static import). `vars` are light-mode custom properties, `darkVars` are merged
over the generated dark scale:

```typescript
withTheme({
  themes: {
    brand: {
      primary: '#0f766e',                       // --shk-primary-600 + derived scale
      surface: 'stone',                         // neutral palette
      darkVars: { '--shk-surface-900': '#0b1120' },
    },
  },
});
```

**Custom themes** are generated from one color with CSS `color-mix()`: the color
becomes `--shk-primary-600` and the rest of the 50–950 scale is derived. The
dark scale is generated too, so any primary color works in both schemes.
`theme.primary` overrides the primary color on top of any theme at runtime
(`<html data-shk-primary>`), and `withTheme()` replaces `provideShkTheme()`; do
not register both.

**Surface palettes** (`theme.surface`): `slate`, `gray`, `zinc`, `neutral`,
`stone` replace the neutral scale (backgrounds, borders, text) on top of any
theme, in light and dark mode (`<html data-shk-surface="slate">`).

### Theme picker (`shk-theme-picker`)

A palette button that opens a panel to change the theme at runtime: **presets**
(the theme packs, `theme.name`; picking one clears the color/surface overrides),
**primary color** (`theme.primary`) and **surface** (`theme.surface`). It needs
`withTheme()`; options persist by default.

```typescript
import { ThemePickerComponent } from 'shirkasoft-ui-components/theme-picker';
```

```html
<!-- User preference (header) -->
<shk-theme-picker />

<!-- Embedded in a settings screen, no button or popover -->
<shk-theme-picker [inline]="true" />

<!-- Custom colors / labels -->
<shk-theme-picker
  [primaryColors]="[{ color: '#0f766e', label: 'Brand' }, { color: '#2563eb', label: 'Blue' }]"
  [showPresets]="false"
  triggerLabel="Customize theme"
/>
```

While `ShkConfigSync.preview()` is active, every write of the picker goes to the
draft, so the same component serves users and administrators.

| Input           | Type               | Default                                      |
| --------------- | ------------------ | -------------------------------------------- |
| `primaryColors` | `ShkPickerColor[]` | 16 colors (600 shades, no red/rose)          |
| `showSurface`   | `boolean`          | `true`                                       |
| `showPresets`   | `boolean`          | `true` (shown with more than one preset)     |
| `inline`        | `boolean`          | `false` (renders the panel without a trigger)|
| `triggerLabel`  | `string`           | translated, `'Customize theme'` fallback     |
| `primaryLabel`  | `string`           | translated, `'Primary'` fallback             |
| `surfaceLabel`  | `string`           | translated, `'Surface'` fallback             |
| `presetsLabel`  | `string`           | translated, `'Themes'` fallback              |

`theme-picker` also exports `DEFAULT_PRIMARY_COLORS` and the `ShkPickerColor`
type (`{ color, label }`).

## Signal Forms (Angular 22)

The form controls implement the new Angular Signal Forms contracts, so they can
be bound with `[formField]` in addition to `ControlValueAccessor`:

| Component        | Contract                                        | Also `ControlValueAccessor` |
| ---------------- | ----------------------------------------------- | --------------------------- |
| Knob             | `FormValueControl<number>`                      | yes                         |
| Toggle           | `FormCheckboxControl`                           | yes                         |
| TextField        | `FormValueControl<any>`                         | yes                         |
| Select           | `FormValueControl<any>`                         | yes                         |
| DatePicker       | `FormValueControl<string \| null>`              | yes                         |
| DateRangePicker  | `FormValueControl<DateRangeValue \| null>`      | no (use `shk-date-picker [range]` + `[control]` for reactive forms) |
| PriceInput       | `FormValueControl<number \| null>`              | yes                         |
| FileUpload       | `FormValueControl<File[]>`                      | no                          |
| Segmented        | `FormValueControl<T \| null>`                   | no                          |
| CheckboxGroup    | `FormValueControl<T[]>`                         | no                          |
| RadioCards       | `FormValueControl<T \| null>`                   | no                          |
| Autocomplete     | `FormValueControl<string>`                      | no                          |
| TreeSelect       | `FormValueControl<any>` via `ShkValueControl`   | yes                         |
| PhoneInput       | `FormValueControl<string \| null>` via `ShkValueControl` | yes                |
| OtpInput         | `FormValueControl<string>` via `ShkValueControl`| yes                         |
| TagsInput        | `FormValueControl<string[]>` via `ShkValueControl` | yes                      |

The components without `ControlValueAccessor` work with `[formField]` and
`[(value)]` (or `[(checked)]`) only. `FormValueControl` and
`FormCheckboxControl` are TypeScript-only contracts imported with `import type`,
so they add no runtime cost.

```typescript
import { signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField, KnobComponent, ToggleComponent],
  /* ... */
})
export class VolumeForm {
  model = signal({ volume: 60, notifications: true });
  volumeForm = form(this.model);
}
```

```html
<shk-knob [formField]="volumeForm.volume" [size]="120" />
<shk-toggle [formField]="volumeForm.notifications" mode="toggle" label="Notificaciones" />
```

The contracts are imported with `import type`, so they add **zero runtime cost**
to the library. Controls marked "yes" above keep their `ControlValueAccessor`
support for reactive and template-driven forms.

### Required field indicator (`*`) with `required`

The form controls (`shk-text-field`, `shk-select`, `shk-date-picker`,
`shk-price-input`, `shk-file-upload`, `shk-toggle`, `shk-tree-select`,
`shk-phone-input`, `shk-otp-input`, `shk-tags-input`) show a red asterisk (`*`)
next to the label when the field is required. The asterisk can come from three
sources:

**1. Signal Forms (`[formField]`)** — automatic, no binding needed:

```html
<shk-date-picker [formField]="f.start_date" [label]="'Start date'" />
```

Angular's `FormField` directive forwards the field's required state to the
component's `required` input. Declaring `required(p.start_date)` in the form
schema makes the asterisk appear automatically, including conditional rules:

```typescript
const f = form(model, (p) => {
  required(p.start_date);
  required(p.operation_pct, { when: () => this.isStandard() });
});
```

> ⚠️ Do **not** add `[required]="true"` to an element that uses `[formField]`:
> Angular rejects that binding with error NG8022 because `[formField]` already
> manages the `required` state.

**2. Explicit input** — for reactive and template-driven forms:

```html
<shk-text-field [label]="'Name'" [control]="myControl" [required]="true" />
<shk-toggle [label]="'Accept terms'" [control]="termsCtrl" [required]="true" />
```

**3. Auto-detection from the `FormControl` validator** — reactive forms only:

If the bound `FormControl` has `Validators.required`, the asterisk shows
automatically, no need to pass `[required]="true"`:

```html
<shk-text-field [label]="'Name'" [control]="nameCtrl" />
<!-- nameCtrl = new FormControl('', Validators.required) → shows * -->
```

> **Note:** The Signal Forms indicator is driven by the `required()` schema
> rule. A custom validator that returns `{ kind: 'required' }` by hand does not
> register the `required` metadata, so use `required(p.field)` when the field
> should show the asterisk.

The asterisk color follows the `--shk-required-color` CSS variable (it defaults
to the theme's `--shk-error-500`):

```css
:root {
  --shk-required-color: #d97706; /* amber asterisk */
}
```

## Components

| #   | Component     | Selector             | ControlValueAccessor | Associated service     |
| --- | ------------- | -------------------- | -------------------- | ---------------------- |
| 1   | TextField     | `shk-text-field`     | ✅                   | —                      |
| 2   | Toggle        | `shk-toggle`         | ✅                   | —                      |
| 3   | Select        | `shk-select`         | ✅                   | —                      |
| 4   | DatePicker    | `shk-date-picker`    | ✅                   | —                      |
| 5   | PriceInput    | `shk-price-input`    | ✅                   | —                      |
| 6   | FileUpload    | `shk-file-upload`    | —                    | —                      |
| 7   | Table         | `shk-table`          | —                    | —                      |
| 8   | Modal         | `shk-modal`          | —                    | `ModalService`         |
| 9   | Notification  | `shk-notification`   | —                    | `NotificationService`  |
| 10  | ConfirmDialog | `shk-confirm-dialog` | —                    | `ConfirmDialogService` |
| 11  | Chart         | `shk-chart`          | —                    | —                      |
| 12  | Tooltip       | `shk-tooltip`        | —                    | —                      |
| 13  | Sidebar       | `shk-sidebar`        | —                    | —                      |
| 14  | Rail Sidebar  | `shk-rail-sidebar`   | —                    | —                      |
| 15  | Timeline      | `shk-timeline`       | —                    | —                      |
| 16  | Fieldset      | `shk-fieldset`       | —                    | —                      |
| 17  | Wizard        | `shk-wizard`         | —                    | —                      |
| 18  | Skeleton      | `shk-skeleton`       | —                    | —                      |
| 19  | Tag           | `shk-tag`            | —                    | —                      |
| 20  | Button        | `shk-button`         | —                    | —                      |
| 21  | Knob          | `shk-knob`           | ✅                   | —                      |
| 22  | Loading       | `shk-loading-*`      | —                    | —                      |
| 23  | Tabs          | `shk-tabs`           | —                    | —                      |
| 24  | Breadcrumb    | `shk-breadcrumb`     | —                    | `BreadcrumbService`    |
| 25  | DateRangePicker | `shk-date-range-picker` | — (Signal Forms) | —                      |
| 26  | Segmented     | `shk-segmented`      | — (Signal Forms)     | —                      |
| 27  | CheckboxGroup | `shk-checkbox-group` | — (Signal Forms)     | —                      |
| 28  | Menu          | `shk-menu`           | —                    | —                      |
| 29  | RadioCards    | `shk-radio-cards`    | — (Signal Forms)     | —                      |
| 30  | Autocomplete  | `shk-autocomplete`   | — (Signal Forms)     | —                      |
| 31  | Avatar        | `shk-avatar`, `shk-avatar-group` | —        | —                      |
| 32  | Badge         | `shk-badge`          | —                    | —                      |
| 33  | Card          | `shk-card`           | —                    | —                      |
| 34  | Alert         | `shk-alert`          | —                    | —                      |
| 35  | StatCard      | `shk-stat-card`      | —                    | —                      |
| 36  | Drawer        | `shk-drawer`         | —                    | —                      |
| 37  | Popover       | `shk-popover`        | —                    | —                      |
| 38  | Accordion     | `shk-accordion`, `shk-accordion-item` | —   | —                      |
| 39  | Tree          | `shk-tree`           | —                    | —                      |
| 40  | TreeSelect    | `shk-tree-select`    | ✅                   | —                      |
| 41  | PhoneInput    | `shk-phone-input`    | ✅                   | —                      |
| 42  | OtpInput      | `shk-otp-input`      | ✅                   | —                      |
| 43  | TagsInput     | `shk-tags-input`     | ✅                   | —                      |
| 44  | CommandPalette | `shk-command-palette` | —                  | `ShkCommandPaletteService` |

Form controls implement the Signal Forms contract listed above; those marked
`✅` also implement `ControlValueAccessor` for reactive (`control` /
`formGroup`) and template-driven forms. `DateRangePicker`, `FileUpload`,
`Segmented`, `CheckboxGroup`, `RadioCards` and `Autocomplete` are Signal Forms
controls (and two-way `value`/`checked` models) only. See
[Signal Forms](#signal-forms-angular-22) for the full table.

---

### TextField (`shk-text-field`)

Text input with support for input, textarea, password, search, credit card formatting, and error validation. Implements `ControlValueAccessor`.

```html
<shk-text-field
  [label]="'Name'"
  [control]="myControl"
  [type]="'text'"
  [placeholder]="'Enter your name'"
  [disabled]="false"
  [errorMessages]="{ required: 'This field is required' }"
  [isTextArea]="false"
  [searchMode]="false"
  (searchButtonClick)="onSearch()"
/>
```

| Input               | Type                        | Default          |
| ------------------- | --------------------------- | ---------------- |
| `id`                | `string`                    | `''` (generated `shk-text-field-N`) |
| `label`             | `string`                    | `''`             |
| `ariaLabel`         | `string` (without visible label) | `''`        |
| `type`              | `string`                    | `'text'`         |
| `placeholder`       | `string`                    | `''`             |
| `disabled`          | `boolean`                   | `false`          |
| `readonly`          | `boolean`                   | `false`          |
| `value`             | `model<any>`                | `''`             |
| `control`           | `FormControl`               | `undefined`      |
| `formGroup`         | `FormGroup`                 | `undefined`      |
| `errorMessage`      | `string`                    | `''`             |
| `errorMessages`     | `{ [key: string]: string }` | `{}`             |
| `errors`            | Signal Forms validation errors | `[]`          |
| `invalid`           | `boolean`                   | `false`          |
| `touched`           | `boolean`                   | `false`          |
| `dirty`             | `boolean`                   | `false`          |
| `isTextArea`        | `boolean`                   | `false`          |
| `textAreaHeight`    | `string`                    | `''` (base height 7rem) |
| `autoResize`        | `boolean` (textarea grows with content) | `true` |
| `textAreaMaxHeight` | `number` (px, then scrolls) | `320`            |
| `searchMode`        | `boolean`                   | `false`          |
| `numbersOnly`       | `boolean`                   | `false`          |
| `allowDecimals`     | `boolean`                   | `false`          |
| `maxLength`         | `number`                    | `undefined`      |
| `formatCard`        | `boolean`                   | `false`          |
| `preventNegative`   | `boolean`                   | `false`          |
| `displayValue`      | `string`                    | `''`             |
| `autocomplete`      | `string`                    | `''`             |
| `prefixIcon`        | `string \| IconNode` (registered name, e.g. `'mail'`) | `null` |
| `required`          | `boolean`                   | `false`          |

| Output              | Type      |
| ------------------- | --------- |
| `searchButtonClick` | `void`    |
| `touch`             | `void`    |

> Also exposes `inputElement` and `textareaElement` as `viewChild`. The label
> is a `<label for>` linked to the input (a generated id is used when `id` is
> empty). For `type="password"` a show/hide button is always rendered with
> `aria-pressed` and the accessible names `ui.textField.showPassword` /
> `ui.textField.hidePassword`.

---

### Toggle (`shk-toggle`)

Switch or checkbox. Implements `ControlValueAccessor` and the Signal Forms
`FormCheckboxControl` contract.

```html
<shk-toggle
  [label]="'Enable notifications'"
  [mode]="'toggle'"
  [(checked)]="isChecked"
  (checkedChange)="onChange($event)"
/>
```

| Input       | Type                     | Default     |
| ----------- | ------------------------ | ----------- |
| `label`     | `string`                 | `''`        |
| `ariaLabel` | `string` (takes precedence over `label` for screen readers) | `''` |
| `mode`      | `'toggle' \| 'checkbox'` | `'toggle'`  |
| `checked`   | `model<boolean>`         | `false`     |
| `disabled`  | `boolean`                | `false`     |
| `required`  | `boolean`                | `false`     |
| `control`   | `FormControl<boolean \| null>` | `undefined` (auto-detects `Validators.required`) |
| `formGroup` | `FormGroup`              | `undefined` |

| Output          | Type      |
| --------------- | --------- |
| `checkedChange` | `boolean` |
| `touch`         | `void`    |

---

### Select (`shk-select`)

Searchable dropdown with pagination, multiple selection, custom options, and validation. Implements `ControlValueAccessor`.

```html
<shk-select
  [options]="options"
  [label]="'Country'"
  [control]="countryControl"
  [multiple]="false"
  [isSearchable]="true"
  [usePagination]="true"
  [itemsPerPage]="10"
  [allowCustomEntries]="false"
  [placeholder]="'Select...'"
  [isLoading]="false"
  (selectionChange)="onSelect($event)"
  (search)="onSearch($event)"
/>
```

```typescript
interface SelectOption {
  label: string;
  value: any;
  custom?: boolean;
}
```

| Input                  | Type                        | Default                                  |
| ---------------------- | --------------------------- | ---------------------------------------- |
| `options`              | `SelectOption[]`            | `[]`                                     |
| `label`                | `string`                    | `undefined`                              |
| `ariaLabel`            | `string` (takes precedence over `label` for screen readers) | `''` |
| `placeholder`          | `string`                    | `undefined` (`ui.select.placeholder`)    |
| `disabled`             | `boolean`                   | `false`                                  |
| `value`                | `model<any>`                | `null`                                   |
| `control`              | `FormControl`               | `undefined`                              |
| `formGroup`            | `FormGroup`                 | `undefined`                              |
| `errors`               | Signal Forms validation errors | `[]`                                  |
| `invalid`              | `boolean`                   | `false`                                  |
| `touched`              | `boolean`                   | `false`                                  |
| `dirty`                | `boolean`                   | `false`                                  |
| `multiple`             | `boolean`                   | `false`                                  |
| `isSearchable`         | `boolean`                   | `false`                                  |
| `usePagination`        | `boolean` (paginates the option list locally) | `false`               |
| `itemsPerPage`         | `number`                    | `10`                                     |
| `allowCustomEntries`   | `boolean`                   | `false`                                  |
| `isLoading`            | `boolean`                   | `false`                                  |
| `isAllDataLoaded`      | `boolean`                   | `false`                                  |
| `preserveSearchOnLoad` | `boolean`                   | `false`                                  |
| `dropdownUpward`       | `boolean`                   | `false`                                  |
| `showEmptyOption`      | `boolean`                   | `true`                                   |
| `emptyMessageKey`      | `string` (key or literal text) | `'common.no_records'`                 |
| `validCombinations`    | `string[][]`                | `undefined`                              |
| `errorMessages`        | `{ [key: string]: string }` | `{}` (built-in `validation.*` keys)      |
| `required`             | `boolean`                   | `false`                                  |

| Output            | Type     |
| ----------------- | -------- |
| `selectionChange` | `any`    |
| `search`          | `string` |
| `touch`           | `void`   |

**Notes on the current behavior:**

- Searching emits `search` immediately on input and again after a 300 ms
  debounce. `usePagination` paginates the options locally (`totalPages`,
  `nextPage()`, `previousPage()`, `currentPage`); with a remote source use
  `isLoading` / `isAllDataLoaded` and load more from the footer.
- When `options` reload, the current page and search term are reset unless
  `preserveSearchOnLoad` is true.
- `allowCustomEntries` adds a synthetic option for the typed term. The option
  label ends with `(nuevo)` and the dropdown shows the hardcoded Spanish text
  `Crear nuevo:`. The empty-result text (`No se encontraron coincidencias`) and
  the pagination footer (`{{currentPage}} de {{totalPages}}`) are also currently
  hardcoded in Spanish; the remaining texts come from `ui.select.*`.
- `validCombinations` restricts which value sets can be selected in multiple
  mode; `showEmptyOption` adds a `null` option labelled
  `ui.select.noSelection`.

---

### DatePicker (`shk-date-picker`)

Date, week, month, or year picker with optional time selection. Implements
`ControlValueAccessor` and `FormValueControl<string | null>`. Supports
`'date'`, `'week'`, `'month'`, `'year'` views, `[range]="true"` and time-only
mode.

```html
<shk-date-picker
  [label]="'Start date'"
  [control]="dateControl"
  [view]="'date'"
  [locale]="'es'"
  [minValue]="'2024-01-01'"
  [maxValue]="'2026-12-31'"
/>
```

| Input            | Type                          | Default     |
| ---------------- | ----------------------------- | ----------- |
| `id`             | `string`                      | `''` (generated `shk-date-picker-N`, linked to the label) |
| `label`          | `string`                      | `''`        |
| `placeholder`    | `string`                      | `''`        |
| `view`           | `'date' \| 'week' \| 'month' \| 'year'` | `'date'` |
| `weekStart`      | `number \| null` (0 = Sunday … 6 = Saturday) | `null` (uses `dates.weekStart`, else locale: Sunday for `en`, Monday otherwise) |
| `range`          | `boolean`                     | `false`     |
| `markedDates`    | `string[]` (ISO `YYYY-MM-DD`) | `[]` (shown with a dot) |
| `control`        | `FormControl`                 | `undefined` |
| `formGroup`      | `FormGroup`                   | `undefined` |
| `controlName`    | `string`                      | `''`        |
| `disabled`       | `boolean`                     | `false`     |
| `errors`         | Signal Forms validation errors | `[]`       |
| `invalid`        | `boolean`                     | `false`     |
| `touched`        | `boolean`                     | `false`     |
| `dirty`          | `boolean`                     | `false`     |
| `errorMessage`   | `string`                      | `''`        |
| `errorMessages`  | `{ [key: string]: string }`   | `{}`        |
| `minValue`       | `string`                      | `''`        |
| `maxValue`       | `string`                      | `''`        |
| `locale`         | `string`                      | `''` (uses `dates.locale`, documented default `'es'`) |
| `dateFormat`     | `string`                      | `''` (uses `dates.format` or automatic by locale) |
| `displayStyle`   | `'long' \| 'medium' \| 'short' \| 'format'` | `undefined` (uses `dates.displayStyle`, default `'long'`) |
| `timeOnly`       | `boolean` (edit only the time portion) | `false` |
| `showTime`       | `boolean`                     | `false`     |
| `hourFormat`     | `'12' \| '24'`                | `undefined` (uses `dates.hourFormat`, default `'24'`) |
| `showSeconds`    | `boolean`                     | `false`     |
| `minuteStep`     | `number` (1–30, clamped)      | `1`         |
| `valueFormat`    | `string`                      | `''`        |
| `required`       | `boolean`                     | `false`     |

| Output   | Type   |
| -------- | ------ |
| `touch`  | `void` |

**Return value** (when `valueFormat` is empty) depends on `view`:

- `'date'` → `'YYYY-MM-DD'`
- `'week'` → `'YYYY-MM-DD'` (the selected day of the week)
- `'month'` → `'YYYY-MM'`
- `'year'` → `'YYYY'`
- with `showTime` → `'YYYY-MM-DDTHH:mm'`; with `timeOnly` → `'HH:mm'`

**Range mode.** `[range]="true"` shows two consecutive months and produces the
value `"start|end"` in the control (each end in `valueFormat`, ISO by default).
Use `<shk-date-range-picker>` for a typed `{ start, end } | null` value. Time
selection is not available in range mode (`showTime` is ignored and
`timeOnly` cannot be combined with `range`). `markedDates` adds a dot under
those days, and `weekStart` overrides the first day of the week.

#### Custom value format (`valueFormat`)

Use `valueFormat` to set the format in which the form control **receives and returns** the date. Supported tokens: `YYYY`, `MM`, `DD`, `HH`, `mm`, `ss`, with any separator.

```html
<!-- control value: '05-05-2026' -->
<shk-date-picker [control]="dateControl" valueFormat="DD-MM-YYYY" />

<!-- control value: '05/05/2026 14:30' -->
<shk-date-picker [control]="dateTimeControl" [showTime]="true" valueFormat="DD/MM/YYYY HH:mm" />

<!-- control value: '05/2026' -->
<shk-date-picker [control]="monthControl" view="month" valueFormat="MM/YYYY" />
```

- Without `valueFormat`, the ISO formats above are used (backwards compatible).
- `minValue` / `maxValue` still use ISO (`YYYY-MM-DD`).
- Values that cannot be parsed are ignored (a `console.warn` is logged) instead of breaking the component.

---

### DateRangePicker (`shk-date-range-picker`)

`<shk-date-picker [range]="true">` with a typed value for Signal Forms and
plain signals: `{ start, end } | null` (each end in `valueFormat`, ISO by
default). Implements `FormValueControl<DateRangeValue | null>`. For reactive
forms keep using `shk-date-picker [range]="true"` with `[control]`.

```html
<shk-date-range-picker [formField]="f.period" label="Period" />
<shk-date-range-picker [(value)]="range" label="Period" />
```

Inputs: `label`, `placeholder`, `id`, `minValue`, `maxValue`, `locale`,
`dateFormat`, `displayStyle`, `valueFormat`, `weekStart`, `markedDates`,
`errorMessage`, `errorMessages`, plus the Signal Forms state (`disabled`,
`errors`, `invalid`, `touched`, `dirty`). Outputs: `valueChange`, `touch`.

---

### Segmented (`shk-segmented`)

Row of mutually exclusive options (a radio group drawn as joined buttons) for
2-5 short choices such as a mode or a unit. Implements
`FormValueControl<T | null>`. Arrow keys move and select (skipping disabled
options); Home/End jump to the ends.

```html
<shk-segmented [options]="modes" [formField]="f.mode" label="Risk" />
<shk-segmented [options]="units" [(value)]="unit" ariaLabel="Unit" size="small" />
```

```typescript
modes: SegmentedOption<Mode>[] = [
  { label: 'General', value: 'general' },
  { label: 'Per range', value: 'per_gama', icon: 'layers' },
];
```

| Input           | Type                         | Default    |
| --------------- | ---------------------------- | ---------- |
| `options`       | `SegmentedOption<T>[]`       | `[]`       |
| `value`         | `model<T \| null>`           | `null`     |
| `label`         | `string`                     | `''`       |
| `ariaLabel`     | `string` (without `label`)   | `''`       |
| `size`          | `'small' \| 'medium'`        | `'medium'` |
| `fullWidth`     | `boolean`                    | `false`    |
| `disabled`      | `boolean`                    | `false`    |
| `errors`        | Signal Forms validation errors | `[]`     |
| `invalid`       | `boolean`                    | `false`    |
| `touched`       | `boolean`                    | `false`    |
| `errorMessages` | `Record<string, string>`     | `{}`       |

`SegmentedOption<T>`: `{ label, value, icon?, disabled? }`. Outputs:
`valueChange`, `touch`.

---

### CheckboxGroup (`shk-checkbox-group`)

Group of checkboxes whose value is the array of checked values, in the order
of `options`. Implements `FormValueControl<T[]>`. For "at least one" use
`minLength(path, 1)`: Signal Forms' `required` does not treat an empty array
as empty. For a single boolean use `shk-toggle mode="checkbox"`.

```html
<shk-checkbox-group [options]="days" [formField]="f.days" label="Days" [columns]="2" />
```

| Input           | Type                     | Default |
| --------------- | ------------------------ | ------- |
| `options`       | `CheckboxOption<T>[]`    | `[]`    |
| `value`         | `model<T[]>`             | `[]`    |
| `label`         | `string` (legend)        | `''`    |
| `columns`       | `number`                 | `1`     |
| `disabled`      | `boolean`                | `false` |
| `errors`        | Signal Forms validation errors | `[]` |
| `invalid`       | `boolean`                | `false` |
| `touched`       | `boolean`                | `false` |
| `errorMessages` | `Record<string, string>` | `{}`    |

`CheckboxOption<T>`: `{ label, value, hint?, disabled? }`. Outputs:
`valueChange`, `touch`.

---

### RadioCards (`shk-radio-cards`)

Single choice from a list of cards, each with several lines. Use it when the
options are many or long (a contract with its hotels and dates); for 2-5
short choices use `shk-segmented`. Implements `FormValueControl<T | null>`.
Arrows move and select (skipping disabled cards), Home/End jump to the ends.

```html
<shk-radio-cards [options]="contracts()" [formField]="f.contract_id" label="Contract" maxHeight="18rem" />

<!-- Richer card: the template receives the option and whether it is selected -->
<shk-radio-cards [options]="contracts()" [(value)]="contractId" ariaLabel="Contract">
  <ng-template let-option let-selected="selected">
    <strong>{{ option.label }}</strong>
    <small>{{ option.data.hotels.join(', ') }}</small>
  </ng-template>
</shk-radio-cards>
```

| Input           | Type                     | Default |
| --------------- | ------------------------ | ------- |
| `options`       | `RadioCardOption<T>[]`   | `[]`    |
| `value`         | `model<T \| null>`       | `null`  |
| `label`         | `string`                 | `''`    |
| `ariaLabel`     | `string`                 | `''`    |
| `maxHeight`     | CSS length (scrolls)     | `null`  |
| `disabled`      | `boolean`                | `false` |
| `errors`        | Signal Forms validation errors | `[]` |
| `invalid`       | `boolean`                | `false` |
| `touched`       | `boolean`                | `false` |
| `errorMessages` | `Record<string, string>` | `{}`    |

`RadioCardOption<T>`: `{ value, label, description?, disabled?, data? }`.
Outputs: `valueChange`, `touch`.

---

### Autocomplete (`shk-autocomplete`)

Free text field with suggestions that you load while the user types. The
value is the typed text. The field emits `search` (debounced, from
`minChars` characters), you pass the matching `suggestions`, and picking one
writes its label and emits `pick` with its value. Keyboard and ARIA follow the
combobox pattern (Down/Up, Enter, Escape, `aria-activedescendant`). The list
is rendered in the body, so a modal does not clip it. Implements
`FormValueControl<string>`.

```html
<shk-autocomplete
  [formField]="f.customer_name"
  label="Customer"
  [suggestions]="customerSuggestions()"
  [loading]="searching()"
  (search)="searchCustomers($event)"
  (pick)="pickCustomer($event)"
/>
```

| Input           | Type                          | Default         |
| --------------- | ----------------------------- | --------------- |
| `suggestions`   | `AutocompleteSuggestion<T>[]` | `[]`            |
| `value`         | `model<string>`               | `''`            |
| `loading`       | `boolean`                     | `false`         |
| `label`         | `string`                      | `''`            |
| `ariaLabel`     | `string`                      | `''`            |
| `placeholder`   | `string`                      | `''`            |
| `minChars`      | `number`                      | `2`             |
| `debounce`      | ms                            | `300`           |
| `noResultsText` | `string` (shows an empty row) | — (`ui.autocomplete.noResults`) |
| `disabled`      | `boolean`                     | `false`         |
| `readonly`      | `boolean`                     | `false`         |
| `errors`        | Signal Forms validation errors | `[]`           |
| `invalid`       | `boolean`                     | `false`         |
| `touched`       | `boolean`                     | `false`         |
| `errorMessages` | `Record<string, string>`      | `{}`            |

`AutocompleteSuggestion<T>`: `{ label, description?, value, disabled? }`.
Outputs: `search`, `pick`, `valueChange`, `touch`. Rows can be customized with
`<ng-template let-suggestion let-active="active">` (the template context is
`{ $implicit: suggestion, active }`). Translatable texts:
`ui.autocomplete.noResults`, `ui.autocomplete.loading`.

---

### Menu (`shk-menu`)

Dropdown menu: a trigger button whose content is projected, and a list of
actions. Follows the ARIA menu button pattern (Enter/Space/ArrowDown open on
the first item, ArrowUp on the last, arrows/Home/End move, Escape closes and
returns focus, Tab and a click outside close). Free content above the items
goes in an element with the `shkMenuHeader` attribute.

```html
<shk-menu [items]="userItems" ariaLabel="User menu" width="16rem">
  <img [src]="avatar" alt="" />
</shk-menu>
```

```typescript
userItems: MenuItem[] = [
  { label: user.name, description: user.email, command: () => this.goToProfile() },
  { label: 'Change password', icon: 'key-round', separator: true, command: () => this.changePassword() },
  { label: 'Log out', icon: 'log-out', danger: true, command: () => this.logout() },
];
```

| Input          | Type                   | Default |
| -------------- | ---------------------- | ------- |
| `items`        | `MenuItem[]`           | `[]`    |
| `open`         | `model<boolean>`       | `false` |
| `align`        | `'start' \| 'end'`     | `'end'` |
| `width`        | `string \| null`       | `null`  |
| `ariaLabel`    | `string`               | `''`    |
| `triggerClass` | `string`               | `''`    |
| `disabled`     | `boolean`              | `false` |

`MenuItem`: `{ label, description?, icon?, danger?, disabled?, separator?, command? }`.
Outputs: `itemClick` (`MenuItem`), `openChange`.

---

### PriceInput (`shk-price-input`)

Numeric input with toggle between amount (`$`) and percentage (`%`). Implements
`ControlValueAccessor` and `FormValueControl<number | null>`, and uses
`model()` for two-way binding. The value can be `null` (empty field); an
explicit `0` is distinct. `min` / `max` are clamped on blur.

```html
<shk-price-input
  [(value)]="price"
  [(isPercentage)]="isPercent"
  [label]="'Price'"
  [min]="0"
  [max]="10000"
  [required]="true"
  [showError]="hasError"
  [errorMessage]="'Invalid value'"
/>
```

| Input            | Type             | Default      |
| ---------------- | ---------------- | ------------ |
| `value`          | `model<number \| null>` | `0`   |
| `isPercentage`   | `model<boolean>` | `false`      |
| `label`          | `string`         | `''`         |
| `inputId`        | `string`         | `''`         |
| `ariaLabel`      | `string`         | `''`         |
| `control`        | `FormControl<number \| null>` | `undefined` |
| `required`       | `boolean`        | `false`      |
| `disabled`       | `boolean`        | `false`      |
| `errors`         | Signal Forms validation errors | `[]` |
| `invalid`        | `boolean`        | `false`      |
| `touched`        | `boolean`        | `false`      |
| `dirty`          | `boolean`        | `false`      |
| `min`            | `number \| undefined` | `0`     |
| `max`            | `number \| undefined` | `Infinity` |
| `decimals`       | `number \| undefined` | `undefined` (uses `numbers.decimals`, then the currency's digits) |
| `currency`       | `string`         | `''` (uses `numbers.currencySymbol` / `numbers.currency`) |
| `placeholder`    | `string`         | `''`         |
| `preventNegative`| `boolean`        | `false`      |
| `showError`      | `boolean`        | `false`      |
| `errorMessage`   | `string`         | `''`         |

| Output   | Type   |
| -------- | ------ |
| `touch`  | `void` |

The required state also sets `aria-required` on the native input.

---

### FileUpload (`shk-file-upload`)

File upload with drag & drop, image preview, file type and size validation,
and existing (already saved) files. Implements `FormValueControl<File[]>` and
exposes `value` / `touch` for `[formField]` (no `ControlValueAccessor`).

```html
<shk-file-upload
  [label]="'Upload your photo'"
  [accept]="'image/*'"
  [maxFileSize]="5 * 1024 * 1024"
  [maxFiles]="3"
  [multiple]="true"
  (fileSelected)="onFilesSelected($event)"
  (fileRemoved)="onFileRemoved()"
  (fileError)="onFileError($event)"
/>
```

```typescript
interface FileUploadError {
  type: 'size' | 'type';
  message: string;
  file: File;
}

interface ExistingFile {
  id?: number | string;
  name: string;
  url?: string;
  mimeType?: string;
  size?: number;
}
```

| Input                | Type      | Default                 |
| -------------------- | --------- | ----------------------- |
| `label`              | `string \| undefined` | `undefined` → `ui.fileUpload.label` (`'Upload file'`) |
| `accept`             | `string`  | `'image/*'`             |
| `maxFileSize`        | `number`  | `2 * 1024 * 1024` (2MB) |
| `maxFiles`           | `number`  | `0` (unlimited)         |
| `multiple`           | `boolean` | `false`                 |
| `fileUploadText`     | `string \| undefined` | `undefined` → `ui.fileUpload.select` (`'Select file'`) |
| `changeFilesText`    | `string \| undefined` | `undefined` → `ui.fileUpload.change` (`'Change files'`) |
| `fileRecommendation` | `string`  | `''`                    |
| `required`           | `boolean` | `false`                 |
| `control`            | `FormControl<File[] \| null>` | `undefined` (only used to detect `Validators.required`; does not bind the value, use `[(value)]` or `[formField]`) |
| `formGroup`          | `FormGroup` | `undefined`           |
| `value`              | `model<File[]>` | `[]`              |
| `errors`             | Signal Forms validation errors | `[]` |
| `invalid`            | `boolean` | `false`                 |
| `touched`            | `boolean` | `false`                 |
| `dirty`              | `boolean` | `false`                 |
| `existingFiles`      | `ExistingFile[]` | `[]` (read-only; parent owns them) |
| `existingDisplay`    | `'chips' \| 'tiles'` | `'chips'`    |
| `display`            | `'box' \| 'trigger'` | `'box'`     |
| `dragAndDrop`        | `boolean` | `true`                  |

| Output               | Type              |
| -------------------- | ----------------- |
| `fileSelected`       | `File[]`          |
| `fileRemoved`        | `void`            |
| `fileError`          | `FileUploadError` |
| `fileWarning`        | `FileUploadError` |
| `existingFileAction` | `ExistingFile`    |
| `existingFileRemove` | `ExistingFile`    |
| `touch`              | `void`            |

`dragAndDrop` (default `true`) accepts files dropped over the dashed box or,
in `display="trigger"`, over the projected content; dropping highlights the
target and drags without files are ignored. Set it to `false` to leave only the
native picker. `display="trigger"` draws only the projected content and the
error message; call `open()` on the component (also available in box mode) to
open the native picker from your own button, e.g.:

```html
<shk-file-upload #uploader display="trigger" [multiple]="true" [(value)]="files">
  <shk-button label="Select files" (click)="uploader.open()" />
</shk-file-upload>
```

`existingFiles` are rendered as chips or tiles and
emit `existingFileAction` (view/download) or `existingFileRemove` (the parent
deletes them). `fileError` / `fileWarning` and the "maximum files reached"
notice resolve the `fileUpload.*` keys (`invalidType`, `fileTooLarge`,
`sizeWarning`, `maxFiles`, `maxReached`).

---

### Table (`shk-table`)

Data table with sorting, column filter menus (match modes, multiple rules with Match All / Match Any, typed filters), global search, a "Clear" button, optional gridlines with resizable columns (`showGridlines`), pagination, row actions, and header actions. Supports client and server-side mode.

```html
<shk-table
  [data]="users"
  [columns]="columns"
  [loading]="isLoading"
  [serverSide]="true"
  [totalRecords]="totalUsers"
  [rowActions]="rowActions"
  [headerActions]="headerActions"
  [rowsPerPage]="25"
  [showSearch]="true"
  (pageChange)="onPageChange($event)"
  (searchChange)="onSearch($event)"
  (refresh)="loadData()"
/>
```

```typescript
interface Column {
  field: string;                 // dot paths allowed: 'country.name'
  header: string;
  sortable?: boolean;
  filter?: boolean;
  filterPlaceholder?: string;
  width?: string;                // min width on narrow containers
  minWidth?: string;             // min width always (e.g. '12rem')
  defaultSort?: true;
  filterType?: 'text' | 'exact' | 'numeric' | 'date' | 'select' | 'multiselect' | 'boolean' | 'range';
  filterOptions?: { label: string; value: any; image?: string }[];
  filterField?: string;          // property used to filter/sort when different from `field`
  filterMatchMode?: FilterMatchMode;
  showMatchModes?: boolean;      // default true for text/numeric/date
  showOperator?: boolean;        // "Match All / Match Any", default true for text/numeric/date
  showAddButton?: boolean;       // "Add Rule", default true for text/numeric/date
  maxConstraints?: number;       // default 2
  filterMenuTitle?: string;      // e.g. 'Agent Picker'
  filterMin?: number;            // range filter bounds/step (0, 100, 1)
  filterMax?: number;
  filterStep?: number;
  template?: 'text' | 'tag' | 'progress' | 'boolean' | 'date' | 'currency';
  align?: 'left' | 'center' | 'right'; // header + cells, default 'left'
  dateFormat?: string;           // template 'date', default 'dd/MM/yyyy'
  currency?: string;             // template 'currency', default 'USD'
  image?: (row: any) => string | undefined; // avatar/flag before the text
  imageWidth?: number;           // default 28
  format?: (row: any) => string;
  tagValue?: (row: any) => string;
  tagSeverity?: (row: any) => 'success' | 'danger' | 'warn' | 'info' | undefined;
  tagRounded?: boolean | ((row: any) => boolean);
  tagIcon?: string | ((row: any) => string);
  tagStyle?: (row: any) => { [key: string]: string } | undefined;
}

interface TableAction {
  label: string;
  icon: string;
  onClick: () => void;
  class?: string;
  isVisible?: () => boolean;
  isDisabled?: () => boolean;
}

interface RowAction {
  label: string | ((data: any) => string);
  icon: string | ((data: any) => string);
  onClick: (rowData: any) => void;
  class?: string | ((data: any) => string);
  isVisible?: (rowData: any) => boolean;
  isDisabled?: (rowData: any) => boolean;
}

interface BulkAction {
  label: string;
  icon?: string;
  onClick: (selectedRows: any[]) => void;
  class?: string;
  isVisible?: (selectedRows: any[]) => boolean;
  isDisabled?: (selectedRows: any[]) => boolean;
}

interface PageChangeEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

type FilterMatchMode =
  | 'startsWith' | 'contains' | 'notContains' | 'endsWith' | 'equals' | 'notEquals' // text
  | 'lt' | 'lte' | 'gt' | 'gte'                                                     // numeric
  | 'dateIs' | 'dateIsNot' | 'dateBefore' | 'dateAfter'                             // date
  | 'in' | 'between';                                                               // multiselect / range

interface ColumnFilterState {
  operator: 'and' | 'or';
  rules: { matchMode: FilterMatchMode; value: any }[];
}

interface FilterChangeEvent {
  filters: { [key: string]: any };                  // first active rule value per column
  filterMeta: { [key: string]: ColumnFilterState }; // full state per column
}

type RowSeverity = 'low' | 'moderate' | 'critical';

interface RowValidation {
  condition: (value: any, row: any) => boolean;
  severity: RowSeverity;
  message?: string;                 // i18n key or literal text
  messageParams?: (value: any, row: any) => Record<string, unknown>;
}

interface RowViolation {
  field: string;
  severity: RowSeverity;
  message?: string;
}
```

| Input                | Type                                 | Default        |
| -------------------- | ------------------------------------ | -------------- |
| `data`               | `any[]`                              | `[]`           |
| `columns`            | `Column[]`                           | `[]`           |
| `rowsPerPage`        | `number`                             | `10`           |
| `rowsPerPageOptions` | `number[]`                           | `[10, 25, 50]` |
| `loading`            | `boolean`                            | `false`        |
| `showActionRow`      | `boolean`                            | `true`         |
| `headerActions`      | `TableAction[]`                      | `[]`           |
| `rowActions`         | `RowAction[]`                        | `[]`           |
| `hasShadow`          | `boolean`                            | `true`         |
| `defaultSortField`   | `string`                             | `''`           |
| `defaultSortOrder`   | `number`                             | `1`            |
| `showSearch`         | `boolean`                            | `true`         |
| `searchPlaceholder`  | `string`                             | `''`           |
| `globalFilterFields` | `string[]` (dot paths)               | `[]` (all primitive values) |
| `showGridlines`      | `boolean`                            | `false`        |
| `rowValidations`     | `Record<string, RowValidation>`      | `{}`           |
| `resizableColumns`   | `boolean` (only with `showGridlines`) | `true`        |
| `columnWidths`       | `Record<string, number>` (two-way `[(columnWidths)]`) | `{}` |
| `stateKey`           | `string` (persists column widths)    | `''`           |
| `stateStorage`       | `'local' \| 'session'`               | `'local'`      |
| `rowHover`           | `boolean`                            | `true`         |
| `showClearButton`    | `boolean`                            | `false`        |
| `showPageReport`     | `boolean`                            | `true`         |
| `showRowsPerPage`    | `boolean`                            | `true`         |
| `paginator`          | `boolean` (`false`: every row, no pager) | `true`     |
| `emptyMessage`       | `string`                             | `''`           |
| `ariaLabel`          | `string` (names the table and its pagination) | `''` |
| `serverSide`         | `boolean`                            | `false`        |
| `totalRecords`       | `number`                             | `0`            |
| `filters`            | `{ label: string; value: string }[]` | `[]`           |
| `activeFilter`       | `string`                             | `''`           |
| `customTemplates`    | `{ [key: string]: any }`             | `{}`           |
| `selectable`         | `boolean`                            | `false`        |
| `selectOnRowClick`   | `boolean`                            | `false`        |
| `dataKey`            | `string`                             | `'id'`         |
| `isRowSelectable`    | `(row: any) => boolean`              | `undefined`    |
| `bulkActions`        | `BulkAction[]`                       | `[]`           |
| `selection`          | `any[]` (two-way `[(selection)]`)    | `[]`           |
| `rowClickable`       | `boolean`                            | `false`        |
| `activeRow`          | `any` (compared by `dataKey`)        | `null`         |

| Output            | Type                |
| ----------------- | ------------------- |
| `pageChange`      | `PageChangeEvent`   |
| `filterChange`    | `FilterChangeEvent` |
| `searchChange`    | `string`            |
| `filterClick`     | `string`            |
| `refresh`         | `void`              |
| `columnResize`    | `{ field: string; width: number \| null }` |
| `selectionChange` | `any[]`             |
| `rowClick`        | `any` (the row)     |

**Server-side mode (`[serverSide]="true"`).** `data` is only the current page;
`totalRecords` supplies the total used by the paginator and the page report,
and `paginator` is ignored. The table does not slice, search, filter or sort
locally: the server returns the rows and the outputs tell the parent what to
load.

- `pageChange` emits `{ first, rows, page, pageCount }` when the page changes
  (`goToPage(page)` is 0-based; `goToFirst()`, `goToLast()`,
  `onRowsPerPageChange(rows)` resetting to page 0, `next()`, `prev()`, `reset()`).
- `filterChange` emits `{ filters, filterMeta }` 300 ms after column filters
  change or are cleared. `clearAll()` emits it too and emits `searchChange('')`
  when there was a search term.
- `searchChange` emits the global search term after a 300 ms debounce.
- Sorting updates the public `sortField` / `sortOrder` signals and resets the
  page to 0, but the table does **not** emit a sort output in server mode;
  read those signals (for example in an `effect`) to reload sorted data.
- Selection is not pruned when `data` changes; reset it via `[(selection)]` or
  `clearSelection()`.
- `clearAll()` resets search, column filters, sort (to the defaults) and page.

**Public methods** (useful through a `viewChild`):

| Method | Description |
| ------ | ----------- |
| `goToPage(page)` | Goes to a 0-based page; emits `pageChange` in server mode. |
| `goToFirst()`, `goToLast()` | Jump to the first/last page. |
| `next()`, `prev()`, `reset()` | Page helpers (`reset()` goes to the first page). |
| `onRowsPerPageChange(rows)` | Changes rows per page and goes to page 0. |
| `refreshData()` | Emits `refresh`. |
| `clearAll()` | Clears search, filters, sort and page. |
| `getPageReport()` | Returns the translated `X to Y of Z` report. |
| `clearSelection()`, `toggleRowSelection(row)`, `toggleSelectAllPage()` | Selection helpers. |
| `resetColumnWidths()`, `resetColumnWidth(col)` | Reset all / one stored column width. |
| `validateRow(obj)` | Returns translated violations `[{ field, severity, message }]` for any object. |
| `rowSeverity(row)`, `rowViolationsOf(row)` | Worst severity (`'low' \| 'moderate' \| 'critical' \| null`) / violations of a displayed row. |

**Filter chips and cell templates.** `filters` (`{ label, value }[]`) renders
prefabricated chips above the table; `activeFilter` highlights the matching
value with `aria-pressed`, and clicking a chip emits `filterClick` with its
`value`. `customTemplates[col.field]` replaces the cell of that column and
receives the context `{ $implicit: rowData, field }` (for example
`<ng-template #actions let-row let-field="field">`); `Column.format` takes
precedence over the custom template.

**Row selection.** With `[selectable]="true"` a leading checkbox column is rendered. The header checkbox selects/deselects the rows of the current page (indeterminate when partially selected); selection persists across pages and is keyed by `dataKey`. While rows are selected, `bulkActions` appear in the header and receive the selected rows. In client mode, rows removed from `data` are dropped from the selection automatically (not while `loading` is true, nor while `data` is still empty before the first load); in server mode, reset it via `[(selection)]` or `clearSelection()`. The selection is independent of the global search and column filters: rows hidden by a filter stay selected and are passed to `bulkActions` too. With `[selectOnRowClick]="true"` a click anywhere on the row toggles it (clicks on buttons, links and form controls inside the row are ignored).

**Clickable rows.** With `[rowClickable]="true"` each row works as a button: pointer cursor, focusable with Tab, and click, Enter or Space emit `(rowClick)` with the row (clicks on buttons, links and form controls inside it are ignored). `[activeRow]` highlights the current row, compared by `dataKey`, and marks it with `aria-current`. Typical use: open a detail below the table.

```html
<shk-table [data]="versions()" [columns]="columns" [rowClickable]="true"
           [activeRow]="selected()" (rowClick)="open($event)" />
```

```html
<shk-table [data]="users()" [columns]="columns" [selectable]="true"
  [bulkActions]="bulkActions" [(selection)]="selectedUsers" />
```

i18n keys used: `table.pageReport` (`{{from}}`, `{{to}}`, `{{total}}`),
`table.rows`, `table.pagination`, `table.selected` (`{{count}}`),
`table.selectAll`, `table.selectRow` (`{{index}}`), `table.clearSelection`,
`table.filterAll`, `table.clear`, `table.clearFilters`, `table.resizeColumn`,
`table.tooltips.sort`, `table.tooltips.filter`,
`table.severity.{low,moderate,critical}` and `table.filter.*` (see the labels
table above).

**Column filters.** Each filterable column shows a filter button that opens a menu:

- `text` / `exact` / `numeric` / `date`: match mode selector, up to `maxConstraints` rules combined with *Match All* / *Match Any*, **Add Rule** / **Remove Rule**, and **Clear** / **Apply** buttons. Changes apply on *Apply* or Enter. Text matching ignores case and accents; the default text match mode is `contains` (`equals` for `exact`).
- `select` / `multiselect`: option list (with optional `image`), applied immediately.
- `boolean`: tri-state checkbox (any → yes → no), applied immediately.
- `range`: two-thumb slider between `filterMin` and `filterMax`, applied on release.

**Row severity validation.** `[rowValidations]` takes one rule per payload field (the key is the field; dot paths like `'invoice.total'` work). Each rule applies a `condition(value, row)` and, when it returns `true`, paints the **whole row** with a tinted tone: `low` blue (informational), `moderate` amber (needs attention) or `critical` red (blocks). When a row has several issues the worst severity wins (`critical` > `moderate` > `low`). Nothing is written into the cells: they keep showing their real values. The rows that have issues also get a severity icon (info / triangle / octagon in the row color) at the beginning of the **actions column**, before the row actions; its tooltip lists every message, one per line, on hover or keyboard focus.

```typescript
rowValidations: Record<string, RowValidation> = {
  invoice_total: {
    condition: (value, row) => !row.invoice_id || value == null || Number(value) <= 0,
    severity: 'critical',
    message: 'items.validation.invoiceTotal',                    // i18n key (Transloco)
    messageParams: (value, row) => ({ invoice: row.invoice_id ?? '—' }),
  },
  documents:    { condition: (value) => !value?.trim(), severity: 'moderate', message: 'items.validation.documents' },
  gross_weight: { condition: (value, row) => Number(value) > Number(row.net_weight), severity: 'low' },
};
```

```html
<shk-table [data]="items" [columns]="cols" [rowValidations]="rowValidations" />
```

`message` is a translation key resolved with the table's Transloco service (`{{param}}` interpolation included); when the app doesn't register the key, the string is used as literal text. `rowSeverity(row)` returns `'low' | 'moderate' | 'critical' | null`. The actions column is rendered automatically when there are violations, even if the table has no `rowActions`.

**Validating a modal payload.** `validateRow(obj)` returns the violations of any object (`[{ field, severity, message }]`, empty when clean) with the messages already translated. It doesn't need the row to be displayed, so it can be used before adding it:

```typescript
table = viewChild.required(TableComponent);

this.modalSrv.open({
  title: 'New user',
  component: NewUserFormComponent, // submitSuccess.emit(this.form.getRawValue())
  onAccept: (payload) => {
    const issues = this.table().validateRow(payload); // [{ field, severity, message }]
    this.users.update((u) => [...u, payload]);        // the new row is painted by severity
    if (issues.length) this.notify(issues.map((i) => i.message).join(' · '), 'warning');
  },
});
```

i18n: none — the messages belong to the app (`message` key of each rule).

**Resizable columns.** With `[showGridlines]="true"` each header has a handle on its right border: drag it to widen/narrow the column (minimum 60px; the table scrolls horizontally when it no longer fits), use the arrow keys on it (Shift = 50px steps), or double click it to go back to the automatic width. Disable it with `[resizableColumns]="false"`. Every change emits `columnResize`. The row actions column can be resized too (its width is stored under the `actions` key); its automatic width fits the most actions visible in a row of the current page (honouring each action's `isVisible`), not every action defined.

To keep the widths, either give the table a `stateKey` (saved in `localStorage` under `<stateKey>:columnWidths`, or `sessionStorage` with `stateStorage="session"`, and restored on load), or bind `[(columnWidths)]` to save them yourself (e.g. in the user's preferences). With both, the stored widths win on load. `resetColumnWidths()` resets every column (and clears the stored state).

```html
<shk-table [data]="customers" [columns]="columns" [showGridlines]="true" stateKey="customers" />

<!-- or handle the persistence yourself -->
<shk-table [data]="customers" [columns]="columns" [showGridlines]="true"
  [(columnWidths)]="widths" (columnResize)="savePreferences()" />
```

With `[showClearButton]="true"`, a **Clear** button next to the search resets the search, every column filter, the sort and the page. In server mode, `filterChange` carries both the simple `filters` map and the full `filterMeta`.

```typescript
columns: Column[] = [
  { field: 'name', header: 'Name', filter: true, filterPlaceholder: 'Search by name' },
  { field: 'agent', header: 'Agent', filter: true, filterType: 'multiselect', filterMenuTitle: 'Agent Picker',
    filterOptions: agents.map((a) => ({ label: a.name, value: a.name, image: a.avatar })), image: (r) => r.avatar },
  { field: 'date', header: 'Date', filter: true, filterType: 'date', template: 'date' },
  { field: 'balance', header: 'Balance', filter: true, filterType: 'numeric', template: 'currency', currency: 'USD' },
  { field: 'status', header: 'Status', filter: true, filterType: 'select', filterOptions: statuses, template: 'tag' },
  { field: 'activity', header: 'Activity', filter: true, filterType: 'range', template: 'progress' },
  { field: 'verified', header: 'Verified', filter: true, filterType: 'boolean', template: 'boolean' },
];
```

```html
<shk-table [data]="customers" [columns]="columns" [showGridlines]="true"
  [globalFilterFields]="['name', 'country.name', 'agent', 'status']" searchPlaceholder="Search keyword" />
```

Filter i18n keys (built-in English fallbacks when missing): `table.clear`, `table.clearFilters`, `table.resizeColumn`, `table.tooltips.sort`, `table.tooltips.filter`, `table.pageReport`, `table.rows`, `table.pagination`, `table.filter.{matchAll, matchAny, addRule, removeRule, apply, clear, any, selectedCount, yes, no}`, `table.filter.matchModes.<mode>`, `table.{firstPage, prevPage, nextPage, lastPage}` and `table.severity.{low, moderate, critical}`.

---

### Modal (`shk-modal`)

Dynamic modal that loads components via `ModalService`. Supports forms, fullscreen expansion, and accept/cancel buttons.

Modals stack: opening one from inside another keeps the one below alive (its
component, form and state); only the top-most is interactive, the ones below
are `inert`. `ModalService.close()` closes the top-most modal and
`closeModal(config)` closes a given one. <kbd>Escape</kbd> closes the top-most
modal (unless the accept action is processing); navigating to another route
closes every open modal.

```html
<shk-modal />
```

```typescript
interface ModalConfig {
  title: string;
  component: Type<any>;
  data?: Record<string, any>;
  width?: string;
  showButtons?: boolean;
  showExpandButton?: boolean;
  acceptLabel?: string;
  cancelLabel?: string;
  onClose?: () => void;
  onAccept?: (payload: any) => void; // optional: receives the form payload on accept
}
```

The injected component **must** expose:

- `form?: FormGroup` (optional, for validation)
- `onSubmit()` → calls `submitSuccess` or `submitError`
- `submitSuccess?: EventEmitter<void | any>` (optional; the emitted value is passed to `onAccept`, otherwise `form.getRawValue()` is used)
- `submitError?: EventEmitter<void>` (optional)
- `handleCancel?: () => void` (optional)

```typescript
constructor(private modalSrv: ModalService) {}

openModal() {
  this.modalSrv.open({
    title: 'Edit user',
    component: EditUserComponent,
    data: { userId: 123 },
    width: '600px',
    showButtons: true,
    showExpandButton: true,
  });
}

closeModal() {
  this.modalSrv.close();
}
```

**Service methods:**

| Method                      | Description                                                |
| --------------------------- | ---------------------------------------------------------- |
| `open(config: ModalConfig)` | Opens a new modal on top of the stack                      |
| `close()`                   | Closes the top-most modal (runs its `onClose`)             |
| `accept()`                  | Closes the top-most modal (alias for `close`)              |
| `closeModal(config)`        | Closes one specific modal of the stack, not necessarily the top-most |
| `clear()`                   | Closes all modals                                          |

**Reactive state** (signals / computed):

| Property       | Type                 | Description |
| -------------- | -------------------- | ----------- |
| `modalStack`   | `Signal<ModalConfig[]>` | Every open modal, bottom to top. |
| `currentModal` | `Signal<ModalConfig \| null>` | Top-most modal, or `null`. |
| `closeRequest` | `Signal<number>`     | Counter bumped on every close (used to trigger close animations). |

The library also exports `ModalLayerComponent` (`shk-modal-layer`), the
internal layer `<shk-modal>` renders for each entry of the stack.

---

### Notification (`shk-notification`)

Toast notification system with configurable positions and optional progress bar.

```html
<shk-notification position="right-top" />
```

```typescript
interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  progress?: number;
  showProgress?: boolean;
}
```

```typescript
constructor(private notifSrv: NotificationService) {}

showNotif() {
  const id = this.notifSrv.addNotification(
    'Operation successful',
    'success',
    false,  // showProgress
    3000    // duration (ms)
  );
}

updateProgress(id: string, progress: number) {
  this.notifSrv.updateProgress(id, progress);
}
```

| Input      | Type                                        | Default        |
| ---------- | ------------------------------------------- | -------------- |
| `position` | `'center-top' \| 'right-top' \| 'left-top'` | `'center-top'` |

**Behavior notes:**

- `addNotification(message, type = 'info', showProgress = false, duration = 5000)`
  returns the notification `id`. Without progress, it auto-removes after
  `duration` ms when `duration > 0` (pass `0` to keep it until closed).
- With `showProgress = true` the toast draws a percentage bar with
  `role="progressbar"` (`aria-valuemin="0"`, `aria-valuemax="100"`,
  `aria-valuenow` = rounded percentage, accessible name = the message). The
  bar has no timer; `updateProgress(id, progress)` clamps the value to 0–100
  and schedules removal 2 seconds after it reaches 100.
- Each toast has `role="alert"`, the newest notification is rendered first,
  and the close button has the accessible name `"Close"`.
- The service exposes the read-only `notifications` signal (array of
  `Notification`).

**Service methods:**

| Method                                                  | Description               |
| ------------------------------------------------------- | ------------------------- |
| `addNotification(msg, type?, showProgress?, duration?)` | Adds a notification and returns its `id` |
| `updateProgress(id, progress)`                          | Updates the progress bar (0–100) |
| `removeNotification(notification)`                      | Removes a notification    |
| `removeNotificationById(id)`                            | Removes by ID             |
| `clearAll()`                                            | Removes all notifications |

---

### ConfirmDialog (`shk-confirm-dialog`)

Programmatic confirmation dialog. Used via `ConfirmDialogService` which dynamically creates it.

```html
<!-- No need to add it to the template -->
```

```typescript
interface ConfirmConfig {
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loadingText?: string;
  type?: 'danger' | 'info' | 'warning';
  showCancel?: boolean;
  loading?: boolean;
}
```

```typescript
constructor(private confirmSrv: ConfirmDialogService) {}

async deleteItem() {
  const confirmed = await this.confirmSrv.confirm({
    title: 'Delete user',
    message: 'Are you sure you want to delete this user?',
    confirmLabel: 'Delete',
    type: 'danger',
  });

  if (confirmed) {
    // proceed with deletion
  }
}
```

All text inputs default to `undefined` and resolve their `ui.confirmDialog.*`
key (`title`, `message`, `confirm`, `cancel`, `loading`) with an English
fallback; `ConfirmDialogService.confirm(config)` only forwards the keys the
caller set. `message` is the only required field of `ConfirmConfig`.

The dialog is cancelled when the router navigates. Call
`ConfirmDialogService.close()` to cancel it yourself; in both cases the pending
promise resolves with `false`.

| Input          | Type                              | Default            |
| -------------- | --------------------------------- | ------------------ |
| `title`        | `string \| undefined`             | `undefined` → `ui.confirmDialog.title` (`'Confirm action'`) |
| `message`      | `string \| undefined`             | `undefined` → `ui.confirmDialog.message` (`'Are you sure you want to continue?'`) |
| `confirmLabel` | `string \| undefined`             | `undefined` → `ui.confirmDialog.confirm` (`'Confirm'`) |
| `cancelLabel`  | `string \| undefined`             | `undefined` → `ui.confirmDialog.cancel` (`'Cancel'`) |
| `loadingText`  | `string \| undefined`             | `undefined` → `ui.confirmDialog.loading` (`'Processing…'`) |
| `type`         | `'danger' \| 'info' \| 'warning'` | `'danger'`         |
| `loading`      | `boolean`                         | `false`            |
| `showCancel`   | `boolean`                         | `true`             |

| Output   | Type   |
| -------- | ------ |
| `closed` | `void` |

---

### Chart (`shk-chart`)

Chart.js wrapper supporting the main chart types. Text, axes, grid, legend,
tooltip and the datasets that do not define their own colors follow the active
`--shk-*` theme and dark mode, and repaint when the `<html>` attributes change
(the `dark` class, `data-shk-theme`, or inline `--shk-*` variables) and the
colors actually differ. Anything set in `options` or in a dataset wins over
those defaults, and option callbacks (for example `scales.y.ticks.callback` to
format `"$"`) are preserved. Data and options are copied before being passed to
Chart.js, so the input objects are never mutated.

```html
<shk-chart [type]="'bar'" [data]="chartData" [options]="chartOptions" />
```

```typescript
import {
  COLOR_PALETTE,
  readThemeColors,
  themeChartData,
  themeChartOptions,
} from 'shirkasoft-ui-components/chart';

const colors = readThemeColors(); // current theme colors
```

| Input     | Type                                                    | Default            |
| --------- | ------------------------------------------------------- | ------------------ |
| `type`    | `'line' \| 'bar' \| 'pie' \| 'doughnut' \| 'polarArea'` | `'bar'`            |
| `data`    | `any`                                                   | `{ datasets: [] }` |
| `options` | `any`                                                   | `{}`               |
| `themed`  | `boolean` (boolean attribute; opt out with `[themed]="false"`) | `true`      |

**Exported utilities** (`shirkasoft-ui-components/chart`):

| Export                                   | Description |
| ---------------------------------------- | ----------- |
| `COLOR_PALETTE`                          | Predefined color array (`{ bg, border }` per series). |
| `readThemeColors()`                      | Reads the current `--shk-*` theme colors as `ShkChartThemeColors` (`text`, `muted`, `border`, `primary`, `tooltipBg`, `tooltipText`), normalized to `rgb()`. |
| `cloneChartConfig(value)`                | Deep-copies plain objects/arrays while keeping functions and other non-plain values by reference. |
| `mergeChartOptions(base, override)`      | Deep merge where `override` wins; callbacks are preserved. |
| `themeChartOptions(type, colors)`        | Chart.js options painted with the theme colors. |
| `themeChartData(type, data, colors)`     | Applies the theme colors to the datasets that do not set their own. |

---

### Tooltip (`shk-tooltip`)

Tooltip with two modes: `hover` (CSS positioning) and `fixed` (JS-calculated positioning).

```html
<shk-tooltip [text]="'Additional info'" [position]="'bottom'" [mode]="'hover'">
  <button>Hover me</button>
</shk-tooltip>
```

| Input      | Type                           | Default    |
| ---------- | ------------------------------ | ---------- |
| `text`     | `string`                       | `''`       |
| `position` | `'top' \| 'bottom' \| 'right'` | `'bottom'` |
| `mode`     | `'hover' \| 'fixed'`           | `'hover'`  |
| `offset`   | `number`                       | `8`        |

---

### Sidebar (`shk-sidebar`)

Brand/logo header, round collapse toggle with tooltip, expandable groups with nested children, standalone items, Lucide icons, badges, separators, disabled items, active-item highlighting (`primary`-600 with white text), projected `header`/`content`/`footer` slots, tooltips on collapsed items, and a responsive off-canvas mode below 1024px. Uses the same theme tokens (`--shk-*`) as the rest of the library.

```html
<shk-sidebar
  [items]="items"
  [(collapsed)]="collapsed"
  [activeItemId]="activeId"
  title="WS Admin"
  subtitle="Control panel"
  logo="/logo.svg"
  [defaultExpanded]="['products']"
  (itemClick)="onItemClick($event)"
>
  <div sidebarFooter>
    <button (click)="logout()">Sign out</button>
  </div>
</shk-sidebar>
```

```typescript
interface SidebarItem {
  id: string;
  label: string;
  icon?: string; // Lucide icon name
  badge?: string | number;
  disabled?: boolean;
  separator?: boolean; // renders a divider before the item
  route?: string; // navigation target (optional)
  roles?: string[]; // when `userRole` is set, items are filtered
  children?: SidebarItem[]; // renders an expandable group with nested items
}

interface SidebarGroup {
  id?: string;
  label?: string;
  items: SidebarItem[];
}
```

| Input             | Type                        | Default                                       |
| ----------------- | --------------------------- | --------------------------------------------- |
| `items`           | `SidebarItem[]`             | `[]`                                          |
| `groups`          | `SidebarGroup[]`            | `[]` (when set, overrides `items`; each `label` is shown as a section title) |
| `title`           | `string`                    | `''`                                          |
| `subtitle`        | `string`                    | `''`                                          |
| `logo`            | `string`                    | `''` (image URL shown in the brand header)    |
| `collapsed`       | `model<boolean>`            | `false`                                       |
| `mobileOpen`      | `model<boolean>`            | `false` (off-canvas state on mobile)          |
| `collapsible`     | `boolean`                   | `true`                                        |
| `showToggle`      | `boolean`                   | `true`                                        |
| `responsive`      | `boolean`                   | `true` (off-canvas below 1024px)              |
| `fixed`           | `boolean`                   | `false` (uses `position: fixed` + `h-screen`) |
| `hasShadow`       | `boolean`                   | `true`                                        |
| `expandedWidth`   | `string`                    | `'16rem'`                                     |
| `collapsedWidth`  | `string`                    | `'5rem'`                                      |
| `activeItemId`    | `string`                    | `''`                                          |
| `userRole`        | `string`                    | `''` (filters items by `roles`)               |
| `defaultExpanded` | `string[]`                  | `[]` (groups expanded on init)                |
| `labelPipe`       | `(label: string) => string` | identity (e.g. pass a Transloco translate fn) |
| `expandTooltip`   | `string`                    | `undefined` (`ui.sidebar.expand`)             |
| `collapseTooltip` | `string`                    | `undefined` (`ui.sidebar.collapse`)           |
| `routerLinks`     | `boolean`                   | `false` (items with `route` become `<a routerLink>` with `aria-current="page"`) |
| `ariaLabel`       | `string`                    | `''` (accessible name of the `<nav>`)         |
| `singleExpand`    | `boolean`                   | `false` (accordion: opening a group closes the others) |

> Both tooltips resolve their `ui.sidebar.*` key (English fallback: `Expand` /
> `Collapse`); pass your own text to override them.

| Output      | Type          |
| ----------- | ------------- |
| `itemClick` | `SidebarItem` |
| `toggle`    | `boolean`     |

**Projected slots:**

| Slot             | Description                                         |
| ---------------- | --------------------------------------------------- |
| `sidebarHeader`  | Brand/logo area (rendered before the title)         |
| `sidebarContent` | Custom content between the header and the nav       |
| `sidebarFooter`  | Footer area (e.g. logout button); hidden when empty |

> With `groups`, each group is its own list labelled by its title, like the
> sections of a docs site; collapsed, the titles turn into separators. With
> `[routerLinks]="true"` the items are real links (new tab, copy address) and the
> router navigates by itself; `itemClick` still fires. Set
> `--shk-sidebar-brand-height` (default `5rem`) to line the brand up with your
> app header.
>
> Icons are resolved by name via a Lucide map with a `Menu` fallback. Use `[fixed]="true"` for a full-screen sidebar (as in ws-admin) or leave it embedded in a container for previews.

### Rail Sidebar (`shk-rail-sidebar`)

Rail + nav sidebar: a vertical column of icons (one per section) and a panel with the active section menu, with expandable subgroups, language toggle, sign-out button and collapse.

```html
<shk-rail-sidebar
  [sections]="sections"
  [activeUrl]="router.url"
  [(activeSectionKey)]="activeSectionKey"
  [(collapsed)]="collapsed"
  [activeLang]="transloco.getActiveLang()"
  appName="WAC Bookings"
  logo="/logo.png"
  (sectionSelected)="onSectionSelected($event)"
  (itemClick)="onItemClick($event)"
  (setLang)="onSetLanguage($event)"
  (logoutRequested)="requestLogout()"
/>
```

```ts
interface RailSidebarSection {
  key: string;
  label: string;
  icon?: string; // Lucide icon name
  routerLink?: string; // section route (auto-selected from the URL)
  matchPrefixes?: string[]; // URL prefixes that activate the section
  items?: RailSidebarItem[]; // panel menu while the section is active
}

interface RailSidebarItem {
  id: string;
  label: string;
  icon?: string;
  routerLink?: string;
  children?: RailSidebarItem[]; // expandable subgroup
  roles?: string[]; // role filter (userRole)
  badge?: string | number;
  disabled?: boolean;
  separator?: boolean;
}
```

| Input              | Type                   | Default                                                   |
| ------------------ | ---------------------- | --------------------------------------------------------- |
| `sections`         | `RailSidebarSection[]` | `[]`                                                      |
| `activeUrl`        | `string`               | `''` — selects the section from `matchPrefixes`/`routerLink` |
| `activeSectionKey` | `string` (model)       | `''`                                                      |
| `collapsed`        | `boolean` (model)      | `false`                                                   |
| `activeLang`       | `string`               | `'es'`                                                    |
| `langs`            | `string[]`             | `['es', 'en']` — languages the toggle cycles              |
| `logo`             | `string`               | `''` — workspace image                                    |
| `appName`          | `string`               | `''` — panel title                                        |
| `userRole`         | `string`               | `''` — filters `items.roles`                              |
| `labelPipe`        | `(label) => string`    | identity (e.g. a Transloco translate fn)                  |
| `railWidth`        | `string`               | `'4.5rem'`                                                |
| `expandedWidth`    | `string`               | `'16.5rem'`                                               |
| `responsive`       | `boolean`              | `true` — hamburger + drawer below `mobileBreakpoint`      |
| `mobileBreakpoint` | `number`               | `1024` (viewport width in px)                             |
| `mobileOpen`       | `boolean` (model)      | `false` — drawer open on mobile                           |
| `showMobileToggle` | `boolean`              | `true` — renders its own hamburger button                 |
| `openMenuLabel`    | `string`               | `undefined` (`ui.railSidebar.openMenu`)                   |
| `closeMenuLabel`   | `string`               | `undefined` (`ui.railSidebar.closeMenu`)                  |
| `workspaceTooltip` | `string`               | `undefined` (`ui.railSidebar.home`, `'Home'`; title of the workspace button) |
| `logoutTooltip`    | `string`               | `undefined` (`ui.railSidebar.logout`, `'Sign out'`; title of the logout button) |
| `collapseTooltip`  | `string`               | `undefined` (`ui.railSidebar.collapse`, `'Collapse'`; title/`aria-label` of the collapse button) |
| `expandTooltip`    | `string`               | `undefined` (accepted for compatibility; not used by the current template) |

> Label and tooltip inputs resolve their `ui.railSidebar.*` key (English
> fallback: `Open menu` / `Close menu` / `Home` / `Sign out` / `Collapse`); pass
> your own text to override them.

The mobile hamburger uses `z-index: var(--shk-rail-hamburger-z, 1)`, enough to sit
above the rail's own content without covering your app's fixed layers. If a positioned
sibling covers it, raise it: `shk-rail-sidebar { --shk-rail-hamburger-z: 20; }`.

| Output            | Type                   |
| ----------------- | ---------------------- |
| `sectionSelected` | `{ key, routerLink? }` |
| `itemClick`       | `RailSidebarItem`      |
| `setLang`         | `string`               |
| `logoutRequested` | `void`                 |
| `toggleSidebar`   | `void`                 |
| `workspaceClick`  | `void`                 |

**Mobile.** Below `mobileBreakpoint` the sidebar takes no width: it shows a hamburger button (top left) and the whole menu (rail + panel) opens as a drawer over the content. It closes on backdrop click, Escape, the panel's X or picking an item; while open the page does not scroll. If your app already has a top bar, use `[showMobileToggle]="false"` and open/close it with `[(mobileOpen)]`:

```html
<button class="lg:hidden" (click)="menuOpen.set(true)">☰</button>
<shk-rail-sidebar [sections]="sections" [showMobileToggle]="false" [(mobileOpen)]="menuOpen" />
```

---

### Skeleton (`shk-skeleton`)

Placeholder block shown while content is loading. Rectangular or circular, with `wave`, `pulse` or no animation.

```html
<shk-skeleton height="1.5rem" width="60%" />
<shk-skeleton shape="circle" size="5rem" />
<shk-skeleton width="16rem" height="5rem" borderRadius="12px" animation="pulse" />
```

| Input          | Type                          | Default      |
| -------------- | ----------------------------- | ------------ |
| `shape`        | `'rectangle' \| 'circle'`     | `'rectangle'`|
| `size`         | `string`                      | `''` (circle)|
| `width`        | `string`                      | `'100%'`     |
| `height`       | `string`                      | `'1rem'`     |
| `borderRadius` | `string`                      | `'0.25rem'`  |
| `animation`    | `'wave' \| 'pulse' \| 'none'` | `'wave'`     |
| `style`        | `object`                      | `{}`         |
| `styleClass`   | `string`                      | `''`         |

---

### Tag (`shk-tag`)

Small label used to highlight a value, status or category.

```html
<shk-tag value="Active" severity="success" [rounded]="true" />
<shk-tag value="Price" severity="contrast" icon="dollar-sign" />
```

```typescript
type TagSeverity = 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'contrast';
```

| Input        | Type           | Default       |
| ------------ | -------------- | ------------- |
| `value`      | `string \| number` | `''`       |
| `severity`   | `TagSeverity`  | `'secondary'` |
| `rounded`    | `boolean`      | `false`       |
| `icon`       | `string`       | `''` (lucide) |
| `style`      | `object`       | `{}`          |
| `styleClass` | `string`       | `''`          |

---

### Button (`shk-button`)

Generic button with severity variants, lucide icons, sizes and a loading state. Icons are resolved by name from a built-in lucide registry (`plus`, `pencil`, `trash-2`, `search`, `arrow-right`, …).

```html
<shk-button label="Add" icon="plus" (onClick)="create()" />
<shk-button label="Delete" severity="danger" [outlined]="true" />
<shk-button [label]="loading() ? 'Loading…' : 'Save'" [loading]="loading()" />
<shk-button icon="search" severity="secondary" [rounded]="true" ariaLabel="Search" />
```

```typescript
type ButtonSeverity = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'help' | 'contrast';
type ButtonSize = 'small' | 'large';
type ButtonIconPosition = 'left' | 'right' | 'top' | 'bottom';
```

| Input         | Type               | Default      |
| ------------- | ------------------ | ------------ |
| `label`       | `string`           | `''`         |
| `icon`        | `string`           | `''` (lucide)|
| `iconPos`     | `ButtonIconPosition`| `'left'`     |
| `severity`    | `ButtonSeverity`   | `'primary'`  |
| `outlined`    | `boolean`          | `false`      |
| `text`        | `boolean`          | `false`      |
| `raised`      | `boolean`          | `false`      |
| `rounded`     | `boolean`          | `false`      |
| `size`        | `ButtonSize`       | `undefined`  |
| `disabled`    | `boolean`          | `false`      |
| `loading`     | `boolean`          | `false`      |
| `loadingIcon` | `string`           | `'refresh'`  |
| `loadingText` | `string`           | `''`         |
| `type`        | `'button' \| 'submit' \| 'reset'` | `'button'` |
| `ariaLabel`   | `string`           | `''`         |
| `ariaExpanded` | `boolean \| undefined` | `undefined` |
| `ariaPressed` | `boolean \| undefined` | `undefined` |
| `ariaHaspopup` | `'menu' \| 'listbox' \| 'tree' \| 'grid' \| 'dialog' \| 'true' \| ''` | `''` |
| `ariaControls` | `string`          | `''`         |
| `ariaKeyshortcuts` | `string`      | `''`         |
| `title`       | `string`           | `''`         |
| `style`       | `object`           | `{}`         |
| `styleClass`  | `string`           | `''`         |

| Output   | Type         |
| -------- | ------------ |
| `onClick`| `MouseEvent` |

---

### Knob (`shk-knob`)

SVG radial knob with pointer drag and keyboard (arrow keys) support. Implements
`ControlValueAccessor` (reactive forms / `[(ngModel)]`), the Signal Forms
`FormValueControl<number>` contract, and also offers `[(value)]`.

```html
<shk-knob [formControl]="scoreCtrl" [min]="0" [max]="10" [step]="0.5" [size]="120" />
<shk-knob [(value)]="value" valueColor="#3b82f6" rangeColor="#e2e8f0" />
```

| Input         | Type      | Default                          |
| ------------- | --------- | -------------------------------- |
| `value`       | `model<number>` | `0`                        |
| `min`         | `number \| undefined` | `0`                |
| `max`         | `number \| undefined` | `100`              |
| `step`        | `number`  | `1`                              |
| `size`        | `number`  | `100` (px)                       |
| `strokeWidth` | `number`  | `14`                             |
| `valueColor`  | `string`  | `var(--shk-primary-600)`         |
| `rangeColor`  | `string`  | `var(--shk-surface-200)`         |
| `showValue`   | `boolean` | `true`                           |
| `disabled`    | `boolean` | `false`                          |
| `readonly`    | `boolean` | `false`                          |
| `ariaLabel`   | `string`  | `''`                             |

| Output   | Type     |
| -------- | -------- |
| `change` | `number` |
| `end`    | `number` |
| `touch`  | `void`   |

---

### Loading (`shk-loading-*`)

A set of reusable loading indicators: spinner, indeterminate/determinate bar, dots and overlay.

```html
<shk-loading-spinner [size]="'2.5rem'" [thickness]="4" label="Loading…" />
<shk-loading-bar [indeterminate]="true" height="0.5rem" />
<shk-loading-bar [indeterminate]="false" [progress]="progress()" />
<shk-loading-dots [count]="5" label="Sending…" />
<shk-loading-overlay [visible]="loading" message="Loading data…" [backdrop]="'light'">
  <!-- content to cover -->
</shk-loading-overlay>
```

**`shk-loading-spinner`**

| Input      | Type     | Default |
| ---------- | -------- | ------- |
| `size`     | `string` | `'2rem'`|
| `thickness`| `number` | `3`     |
| `color`    | `string` | primary token |
| `label`    | `string` | `''`    |
| `ariaLabel`| `string \| undefined` | `undefined` → `ui.loading.loading` (`'Loading'`) |

**`shk-loading-bar`**

| Input          | Type      | Default      |
| -------------- | --------- | ------------ |
| `height`       | `string`  | `'0.25rem'`  |
| `indeterminate`| `boolean` | `true`       |
| `progress`     | `number`  | `0` (0-100)  |
| `color`        | `string`  | primary token|
| `rounded`      | `boolean` | `true`       |
| `ariaLabel`    | `string \| undefined` | `undefined` → `ui.loading.progress` (`'Progress'`) |

**`shk-loading-dots`**

| Input   | Type     | Default      |
| ------- | -------- | ------------ |
| `size`  | `string` | `'0.5rem'`   |
| `color` | `string` | primary token|
| `count` | `number` | `3`          |
| `label` | `string` | `''`         |
| `ariaLabel` | `string \| undefined` | `undefined` → `ui.loading.loading` (`'Loading'`) |

**`shk-loading-overlay`**

| Input        | Type                               | Default        |
| ------------ | ---------------------------------- | -------------- |
| `visible`    | `boolean`                          | `false`        |
| `message`    | `string`                           | `''`           |
| `spinnerSize`| `string`                           | `'2.5rem'`     |
| `color`      | `string`                           | primary token  |
| `backdrop`   | `'transparent' \| 'light' \| 'dark'` | `'transparent'` |

> The spinner carries `role="status"` and the accessible name `ariaLabel`
> (default `ui.loading.loading`, independent of the visible `label`); the bar
> carries `role="progressbar"` with `aria-valuenow` only in determinate mode;
> the dots carry `role="status"` and use `ariaLabel` too.
> `shk-loading-overlay` shows `message` as the spinner's visible `label` and has
> no `ariaLabel` input of its own (the inner spinner still announces `Loading`
> unless you render your own).

---

### Tabs (`shk-tabs`)

Tabbed content with a PrimeNG-like nested API. Values can be numbers or strings; the active value is two-way bindable.

```html
<shk-tabs [value]="activeTab()" (valueChange)="onTabChange($event)" [scrollable]="true">
  <shk-tablist [scrollable]="true">
    <shk-tab [value]="0">General</shk-tab>
    <shk-tab [value]="1">Detalle</shk-tab>
    <shk-tab [value]="2" [disabled]="true">Bloqueado</shk-tab>
  </shk-tablist>
  <shk-tabpanels>
    <shk-tabpanel [value]="0">Contenido General</shk-tabpanel>
    <shk-tabpanel [value]="1">Contenido Detalle</shk-tabpanel>
  </shk-tabpanels>
</shk-tabs>
```

| Selector      | Inputs                   | Outputs         |
| ------------- | ------------------------ | --------------- |
| `shk-tabs`    | `value` (model), `scrollable` | `valueChange` |
| `shk-tablist` | `scrollable`, `styleClass` | —              |
| `shk-tab`     | `value`, `disabled`, `styleClass` | —        |
| `shk-tabpanels`| —                       | —              |
| `shk-tabpanel`| `value`                  | —              |

> Panels are rendered lazily: only the active panel exists in the DOM.

---

### Breadcrumb (`shk-breadcrumb`) — `shirkasoft-ui-components/breadcrumb`

Navigation trail showing the current page hierarchy. It can be fed with static
items or driven by the shared `BreadcrumbService`.

```html
<shk-breadcrumb [items]="[{ label: 'Home', route: '/home' }, { label: 'Users', route: '/users' }, { label: 'Edit' }]" />
<shk-breadcrumb separator="slash" [useService]="true" ariaLabel="Current page path" />
```

```typescript
import { BreadcrumbService } from 'shirkasoft-ui-components/breadcrumb';

breadcrumbs.set([{ label: 'Home', route: '/home' }, { label: 'Edit user' }]);
breadcrumbs.clear();
```

```typescript
interface BreadcrumbItem {
  label: string;
  route?: string;
}
```

| Input       | Type                                | Default |
| ----------- | ----------------------------------- | ------- |
| `items`     | `BreadcrumbItem[]`                  | `[]` (takes precedence over the service) |
| `separator` | `'chevron' \| 'slash' \| 'arrow'`   | `'chevron'` |
| `useService`| `boolean`                           | `true`  |
| `ariaLabel` | `string`                            | `''` → `breadcrumb.label` (`'Breadcrumb'`) |

Every non-last item with a `route` renders a `<a routerLink>`; items without a
`route` render as a `<span>`. The last item is the current page
(`aria-current="page"`) and separators are `aria-hidden="true"`.

**`BreadcrumbService`** (`providedIn: 'root'`):

| Member           | Description |
| ---------------- | ----------- |
| `set(items)`     | Replaces the whole trail. |
| `clear()`        | Empties the trail. |
| `getCurrent()`   | Returns the current trail snapshot. |
| `breadcrumbs$`   | Observable emitting the latest trail (starts as `[]`). |

The entry point exports `BreadcrumbComponent`, `BreadcrumbService` and the
types `BreadcrumbItem` and `BreadcrumbSeparator`.

---

### Fieldset (`shk-fieldset`) — `shirkasoft-ui-components/fieldset`

Collapsible content group with a legend header, optional leading icon, badge
and action buttons on the right. The body is the projected content and is only
rendered while expanded.

```html
<shk-fieldset legend="Advanced settings" icon="settings" [badge]="3"
  [(collapsed)]="collapsed" [headerActions]="actions" (toggle)="onToggle($event)">
  <p>Projected content</p>
</shk-fieldset>
```

```typescript
interface FieldsetHeaderAction {
  label: string;
  icon: string | any;
  onClick: () => void;
  class?: string;
  isVisible?: () => boolean;
  isDisabled?: () => boolean;
}
```

| Input            | Type                         | Default |
| ---------------- | ---------------------------- | ------- |
| `legend`         | `string`                     | `''`    |
| `collapsed`      | `model<boolean>`             | `true` (starts collapsed) |
| `toggleable`     | `boolean`                    | `true`  |
| `showToggleIcon` | `boolean`                    | `true`  |
| `icon`           | `string \| any`              | `''`    |
| `badge`          | `string \| number`           | `''`    |
| `badgeClass`     | `string`                     | `''` (uses `shk-fieldset-badge` when empty) |
| `collapsedIcon`  | `string`                     | `'chevron-right'` |
| `expandedIcon`   | `string`                     | `'chevron-down'` |
| `headerActions`  | `FieldsetHeaderAction[]`     | `[]`    |
| `customTemplates`| `{ [key: string]: any }`     | `{}` — key `'legend'`, context `{ $implicit: collapsed, expanded }` |
| `hasShadow`      | `boolean`                    | `true`  |
| `expandLabel`    | `string \| undefined`        | `undefined` → `ui.fieldset.expand` (`'Expand'`) |
| `collapseLabel`  | `string \| undefined`        | `undefined` → `ui.fieldset.collapse` (`'Collapse'`) |

| Output    | Type      |
| --------- | --------- |
| `toggle`  | `boolean` (the new expanded state) |
| `expand`  | `void`    |
| `collapse`| `void`    |

The header trigger is a `<button>` with `aria-expanded` and `aria-controls`
pointing at the content region; when `toggleable` is false it is disabled.
Header actions render an icon button with `action.label` as accessible name and
tooltip, gated by `isVisible()` / `isDisabled()`.

---

### Timeline (`shk-timeline`) — `shirkasoft-ui-components/timeline`

Vertical timeline of events with markers, cards, optional opposite info column
and sub-items (for example activities inside a day). It supports left,
alternating and split layouts, custom templates, header/item/sub-item actions
and image or icon mapping by sub-item `type`.

```html
<shk-timeline
  [items]="days"
  alignment="alternate"
  markerSize="md"
  [showAddItem]="true"
  [showAddSubItem]="true"
  [headerActions]="headerActions"
  [itemActions]="itemActions"
  [subItemActions]="subItemActions"
  (addItem)="addDay()"
  (addSubItem)="addActivity($event)"
  (itemClick)="openDay($event)"
  (subItemClick)="openActivity($event.item, $event.subItem)"
/>
```

```typescript
interface TimelineMeta {
  icon: string | any;
  label?: string;
  value: string;
}

interface TimelineSubItem {
  id: string | number;
  title: string;
  subtitle?: string;
  type?: string;                 // looked up in iconMap / iconColors
  icon?: string | any;           // overrides the resolved icon
  color?: string;
  colorText?: string;
  iconClass?: string;            // CSS classes, win over inline colors
  optional?: boolean;
  optionalLabel?: string;
  meta?: TimelineMeta[];
  price?: string | number;
}

interface TimelineItem {
  id: string | number;
  markerText?: string | number;  // falls back to the 1-based index
  title?: string;
  subtitle?: string;
  description?: string;
  badge?: string | number;
  badgeIcon?: string | any;
  color?: string;                // CSS classes for the marker
  subItems?: TimelineSubItem[];
}

interface TimelineAction { // header button
  label: string;
  icon: string | any;
  onClick: () => void;
  class?: string;
  isVisible?: () => boolean;
  isDisabled?: () => boolean;
}

interface TimelineItemAction {
  label: string | ((item: TimelineItem) => string);
  icon: string | any | ((item: TimelineItem) => string | any);
  onClick: (item: TimelineItem) => void;
  class?: string | ((item: TimelineItem) => string);
  isVisible?: (item: TimelineItem) => boolean;
  isDisabled?: (item: TimelineItem) => boolean;
}

interface TimelineSubItemAction {
  label: string | ((item: TimelineItem, subItem: TimelineSubItem) => string);
  icon: string | any | ((item: TimelineItem, subItem: TimelineSubItem) => string | any);
  onClick: (item: TimelineItem, subItem: TimelineSubItem) => void;
  isVisible?: (item: TimelineItem, subItem: TimelineSubItem) => boolean;
  isDisabled?: (item: TimelineItem, subItem: TimelineSubItem) => boolean;
}
```

| Input                 | Type                          | Default |
| --------------------- | ----------------------------- | ------- |
| `items`               | `TimelineItem[]`              | `[]`    |
| `alignment`           | `'left' \| 'alternate' \| 'split'` | `'alternate'` |
| `showLine`            | `boolean`                     | `true`  |
| `markerSize`          | `'sm' \| 'md' \| 'lg'`        | `'md'`  |
| `markerGradients`     | `string[]`                    | `DEFAULT_MARKER_GRADIENTS` (`shk-timeline-gradient-1..10`) |
| `showOpposite`        | `boolean`                     | `true`  |
| `showDescription`     | `boolean`                     | `true`  |
| `showSubItemMeta`     | `boolean`                     | `true`  |
| `showSubItemPrice`    | `boolean`                     | `true`  |
| `showSubItemCount`    | `boolean`                     | `false` |
| `subItemCountLabel`   | `string \| undefined`         | `undefined` → `ui.timeline.items` (`'items'`) |
| `showHeader`          | `boolean`                     | `true`  |
| `headerTitle`         | `string`                      | `''`    |
| `showAddItem`         | `boolean`                     | `false` |
| `addItemLabel`        | `string \| undefined`         | `undefined` → `ui.timeline.add` (`'Add'`) |
| `addItemIcon`         | `string`                      | `'plus'` |
| `addItemTooltip`      | `string \| undefined`         | `undefined` → `ui.timeline.addItem` (`'Add item'`) |
| `headerActions`       | `TimelineAction[]`            | `[]`    |
| `showAddSubItem`      | `boolean`                     | `false` |
| `addSubItemLabel`     | `string \| undefined`         | `undefined` → `ui.timeline.add` (`'Add'`) |
| `addSubItemTooltip`   | `string \| undefined`         | `undefined` → `ui.timeline.addSubItem` (`'Add sub-item'`) |
| `itemActions`         | `TimelineItemAction[]`        | `[]`    |
| `subItemActions`      | `TimelineSubItemAction[]`     | `[]`    |
| `iconMap`             | `{ [type: string]: string \| any }` | `{}` |
| `iconColors`          | `{ [type: string]: { bg: string; text: string } }` | `{}` |
| `fallbackIcon`        | `string \| any`               | `'circle-help'` |
| `showEmptyState`      | `boolean`                     | `true`  |
| `emptyMessage`        | `string \| undefined`         | `undefined` → `ui.timeline.empty` (`'No items'`) |
| `emptyIcon`           | `string \| any`               | `'calendar-days'` |
| `editTooltip`         | `string \| undefined`         | `undefined` (kept for backwards compatibility) |
| `deleteTooltip`       | `string \| undefined`         | `undefined` (kept for backwards compatibility) |
| `optionalLabel`       | `string \| undefined`         | `undefined` → `ui.timeline.optional` (`'Optional'`) |
| `noSubItemsMessage`   | `string`                      | `''` (empty hides the placeholder) |
| `customTemplates`     | `{ [key: string]: any }`      | `{}` — keys `marker`, `opposite`, `content`, `description`, `subItem`, `empty` |

`subItemCountLabel` also feeds the `showSubItemCount` suffix (`"N items"`).
Sub-item icons resolve as `sub.icon || iconMap[sub.type] || fallbackIcon`, and
colors resolve from `iconColors[sub.type]`, then `sub.color`/`sub.colorText`,
unless `sub.iconClass` is set. Markers cycle through `markerGradients` when the
item has no `color`. Custom template contexts: `marker`, `content` and
`opposite` receive `{ $implicit: item, index }` (`opposite` in split mode also
gets `showDescription`), `description` receives `{ $implicit: item }`, `subItem`
receives `{ $implicit: item, subItem, last, hasFooter }`, and `empty` has no
context.

| Output         | Type                                       |
| -------------- | ------------------------------------------ |
| `addItem`      | `void`                                     |
| `addSubItem`   | `TimelineItem`                             |
| `itemClick`    | `TimelineItem`                             |
| `subItemClick` | `{ item: TimelineItem; subItem: TimelineSubItem }` |

Also exported from the entry point: `DEFAULT_SUPPLIER_ICON_COLORS` and
`DEFAULT_SUPPLIER_TYPE_ICONS`, plus the `TimelineMeta`, `TimelineSubItem`,
`TimelineItem`, `TimelineAction`, `TimelineItemAction`,
`TimelineSubItemAction`, `TimelineAlignment` and `TimelineMarkerSize` types.

---

### Wizard (`shk-wizard`) — `shirkasoft-ui-components/wizard`

Multi-step wizard with a sticky header, progress stepper, footer navigation and
step content declared with the `ShkWizardStepContent` directive
(`ng-template[shkWizardStepContent]`). The active step id is two-way bindable
with `[(currentStep)]`.

```html
<shk-wizard
  [steps]="steps"
  [(currentStep)]="step"
  headerTitle="New booking"
  headerSubtitle="Fill in the details"
  headerIcon="calendar-days"
  [showStepCounter]="true"
  [stepperClickable]="true"
  [primaryLoading]="saving()"
  (finish)="save()"
  (cancel)="close()"
>
  <button shkWizardHeaderActions>Help</button>

  <ng-template shkWizardStepContent="client" let-step let-index="index">
    <p>Step {{ index + 1 }}: {{ step.label }}</p>
  </ng-template>
  <ng-template shkWizardStepContent="confirm">Review and finish.</ng-template>
</shk-wizard>
```

```typescript
interface WizardStep {
  id: string | number;
  label: string;
  icon?: string;           // shown inside the step circle
  primaryLabel?: string;   // overrides the primary button for this step
  primaryIcon?: string;
}
```

| Input             | Type                       | Default |
| ----------------- | -------------------------- | ------- |
| `steps`           | `WizardStep[]`             | `[]`    |
| `currentStep`     | `model<string \| number \| null>` | `null` (resolves to the first step) |
| `showHeader`      | `boolean`                  | `true`  |
| `headerTitle`     | `string`                   | `''`    |
| `headerSubtitle`  | `string`                   | `''`    |
| `showBackButton`  | `boolean`                  | `true`  |
| `backTooltip`     | `string \| undefined`      | `undefined` → `ui.wizard.back` (`'Back'`) |
| `headerIcon`      | `string`                   | `''`    |
| `showStepper`     | `boolean`                  | `true` (stepper renders when there is more than one step) |
| `stepperClickable`| `boolean`                  | `false` (only previous steps become clickable) |
| `showFooter`      | `boolean`                  | `true`  |
| `showStepCounter` | `boolean`                  | `false` |
| `stepCounterPrefix`| `string \| undefined`     | `undefined` → `ui.wizard.step` (`'Step'`) |
| `showCancel`      | `boolean`                  | `true` (Cancel on the first step instead of Back) |
| `advanceOnNext`   | `boolean`                  | `true`  |
| `prevLabel`       | `string \| undefined`      | `undefined` → `ui.wizard.prev` (`'Back'`) |
| `prevIcon`        | `string`                   | `'chevron-left'` |
| `cancelLabel`     | `string \| undefined`      | `undefined` → `ui.wizard.cancel` (`'Cancel'`) |
| `cancelIcon`      | `string`                   | `'x'`   |
| `nextLabel`       | `string \| undefined`      | `undefined` → `ui.wizard.next` (`'Continue'`) |
| `nextIcon`        | `string`                   | `'chevron-right'` |
| `finishLabel`     | `string \| undefined`      | `undefined` → `ui.wizard.finish` (`'Finish'`) |
| `finishIcon`      | `string`                   | `'check'` |
| `primaryLabel`    | `string \| null`           | `null` (overrides the primary button for every step) |
| `primaryIcon`     | `string \| null`           | `null`  |
| `primaryLoading`  | `boolean`                  | `false` (spinner + disabled primary button) |
| `primaryDisabled` | `boolean`                  | `false` |

| Output       | Type |
| ------------ | ---- |
| `back`       | `void` — header back button |
| `cancel`     | `void` — Cancel button on the first step |
| `prev`       | `void` — back footer button on later steps |
| `next`       | `void` — before advancing to the next step |
| `finish`     | `void` — primary button on the last step |
| `stepChange` | `{ step: WizardStep \| null; index: number }` |

**Behavior and methods:**

- `goTo(stepId)` sets `currentStep` and emits `stepChange`; unknown ids are
  ignored. `onNext()` emits `next` and advances when `advanceOnNext` is true;
  `onPrev()` emits `prev` and moves to the previous step. The primary footer
  button emits `finish` on the last step and calls `onNext()` on the others,
  and is ignored while `primaryLoading` or `primaryDisabled`.
- The primary button label/icon precedence is `primaryLabel`/`primaryIcon`
  input, then the step's `primaryLabel`/`primaryIcon`, then `finishLabel`/
  `finishIcon` on the last step or `nextLabel`/`nextIcon` otherwise.
- Step content templates receive `{ step, index }`. A step without a template
  shows `ui.wizard.emptyStep` (`'No content defined for step "{{step}}".'`).
- Step dots announce `"N. label"`, mark the active step with
  `aria-current="step"`, and the header back button uses `backTooltip` as its
  accessible name/title. The `[shkWizardHeaderActions]` slot renders at the
  right of the header row.

The entry point exports `WizardComponent`, `ShkWizardStepContent` and the
`WizardStep` type.

---

### Avatar (`shk-avatar`, `shk-avatar-group`) — `shirkasoft-ui-components/avatar`

Picture of a person: image, initials taken from `name` (with a stable color
picked from the name) or an icon. A broken image falls back to the initials.

```html
<shk-avatar name="Ana López" image="/ana.jpg" size="large" />
<shk-avatar-group [items]="team" [max]="4" ariaLabel="Team" />
```

| Input        | Type                                        | Default  |
| ------------ | ------------------------------------------- | -------- |
| `name`       | `string`                                    | `''`     |
| `image`      | `string`                                    | `''`     |
| `icon`       | `string \| any` (name, `IconNode` or resolver) | `''`  |
| `alt`        | `string`                                    | `''`     |
| `size`       | `'small' \| 'medium' \| 'large' \| 'xlarge'` | `'medium'` |
| `shape`      | `'circle' \| 'square'`                      | `'circle'` |
| `decorative` | `boolean` (hidden from assistive technology) | `false` |
| `ring`       | `boolean` (white ring, e.g. in groups)      | `false`  |

**`shk-avatar-group`**: `items: AvatarItem[]` (`{ name: string; image?: string }`),
`max` (`5`), `size` (`'medium'`), `shape` (`'circle'`), `ariaLabel` (`''`).
Extra items collapse into a `+N` counter (label key `avatar.more`).

The entry point exports `AvatarComponent`, `AvatarGroupComponent`,
`avatarInitials(name)` and the types `AvatarItem`, `AvatarShape` and
`AvatarSize`.

### Badge (`shk-badge`) — `shirkasoft-ui-components/badge`

Counter or dot on the corner of its content, or in the text with `inline`.
The number is hidden from screen readers; `ariaLabel` (or the number) is read.

```html
<shk-badge [value]="unread()" ariaLabel="{{ unread() }} unread messages">
  <button type="button" aria-label="Messages">…</button>
</shk-badge>
```

| Input       | Type                                                       | Default   |
| ----------- | ---------------------------------------------------------- | --------- |
| `value`     | `number \| string \| null \| undefined`                    | `null`    |
| `max`       | `number` (above it shows `max+`)                           | `99`      |
| `dot`       | `boolean` (small dot, no number)                           | `false`   |
| `severity`  | `'danger' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'secondary'` | `'danger'` |
| `showZero`  | `boolean` (show `0` instead of hiding)                     | `false`   |
| `hidden`    | `boolean`                                                  | `false`   |
| `inline`    | `boolean` (renders in the text flow, not on a corner)      | `false`   |
| `ariaLabel` | `string`                                                   | `''`      |

The entry point exports `BadgeComponent` and the `BadgeSeverity` type.

### Card (`shk-card`) — `shirkasoft-ui-components/card`

```html
<shk-card title="Invoice #204" subtitle="Due in 5 days" variant="elevated">
  <img card-media src="/cover.jpg" alt="" />
  <shk-tag card-actions value="Pending" severity="warning" />
  <p>Body</p>
  <div card-footer>…</div>
</shk-card>
```

| Input          | Type                                             | Default     |
| -------------- | ------------------------------------------------ | ----------- |
| `title`        | `string`                                         | `''`        |
| `subtitle`     | `string`                                         | `''`        |
| `headingLevel` | `number` (`role="heading"` + `aria-level`)       | `3`         |
| `variant`      | `'outlined' \| 'elevated' \| 'flat'`             | `'outlined'` |
| `padding`      | `'none' \| 'small' \| 'medium' \| 'large'`       | `'medium'`  |
| `interactive`  | `boolean` (hover/focus styles for clickable cards) | `false`   |

Slots: `[card-media]` (edge to edge on top), `[card-header]` (under the
title), `[card-actions]` (right of the title), default (body), `[card-footer]`.
Empty slots are hidden. The entry point exports `CardComponent` and the
`CardPadding` and `CardVariant` types.

### Alert (`shk-alert`) — `shirkasoft-ui-components/alert`

Fixed message in the page: notices, errors of a whole form, results. Unlike
notifications it stays until closed or removed. Errors and warnings get
`role="alert"`, info and success `role="status"` (override with `role`).

```html
<shk-alert severity="warning" title="Trial ends soon" [closable]="true" [(visible)]="trial">
  Upgrade before the 30th.
  <shk-button alert-actions size="small" label="Upgrade" />
</shk-alert>
```

| Input      | Type                                     | Default  |
| ---------- | ---------------------------------------- | -------- |
| `severity` | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'` |
| `variant`  | `'soft' \| 'outlined' \| 'accent'`       | `'soft'` |
| `title`    | `string`                                 | `''`     |
| `message`  | `string` (text; you can also project content) | `''`  |
| `closable` | `boolean` (shows the close button)       | `false`  |
| `showIcon` | `boolean`                                | `true`   |
| `icon`     | `string \| any` (overrides the severity icon) | `''`  |
| `role`     | `'alert' \| 'status' \| 'none' \| ''` (empty = automatic) | `''` |
| `visible`  | `model<boolean>`                         | `true`   |

| Output   | Type   |
| -------- | ------ |
| `closed` | `void` — emitted when the close button is used (it also sets `visible` to `false`) |

Slots: default content (rendered in the message, after `message`) and
`[alert-actions]`. The close button's accessible name resolves `common.close`
(English fallback `Close`). The entry point exports `AlertComponent` and the
`AlertSeverity` and `AlertVariant` types.

### StatCard (`shk-stat-card`) — `shirkasoft-ui-components/stat-card`

Figure for dashboards: formatted value, change against the previous period
and a sparkline (plain SVG, no Chart.js). Numbers follow the `numbers.*`
config (locale, currency). A skeleton is shown while `loading` is true.

```html
<shk-stat-card label="Revenue" [value]="48250" format="currency"
  [change]="12.4" changeLabel="vs last month" [trend]="[31, 40, 35, 44, 51]" />
```

| Input          | Type                                                       | Default   |
| -------------- | ---------------------------------------------------------- | --------- |
| `label`        | `string`                                                   | `''`      |
| `value`        | `number \| string \| null \| undefined`                    | `null`    |
| `format`       | `'number' \| 'currency' \| 'percent' \| 'compact' \| 'none'` | `'number'` |
| `currency`     | `string` (ISO code for `currency`)                         | `''`      |
| `decimals`     | `number \| null` (overrides the locale default)            | `null`    |
| `change`       | `number \| null \| undefined` (percentage)                 | `null`    |
| `changeLabel`  | `string`                                                   | `''`      |
| `invertTrend`  | `boolean` (going down is good: costs, churn, latency)      | `false`   |
| `trend`        | `number[]` (sparkline series)                              | `[]`      |
| `icon`         | `string \| any`                                            | `''`      |
| `loading`      | `boolean`                                                  | `false`   |

Default content is projected under the figures. The entry exports
`StatCardComponent`, `sparklinePath(values)` (returns `{ path, area } \| null`
for a viewBox path) and the `StatFormat` type.

### Drawer (`shk-drawer`) — `shirkasoft-ui-components/drawer`

Panel that slides in from an edge to view or edit without leaving the page.
Modal by default (backdrop, focus kept inside and returned on close, page
scroll locked). Escape closes only the top layer: a select or date picker
open inside it closes first.

```html
<shk-drawer [(open)]="editing" title="Edit customer" size="32rem">
  <form>…</form>
  <div drawer-footer>
    <shk-button label="Save" (click)="save()" />
  </div>
</shk-drawer>
```

| Input             | Type                                | Default   |
| ----------------- | ----------------------------------- | --------- |
| `open`            | `model<boolean>`                    | `false`   |
| `title`           | `string`                            | `''`      |
| `subtitle`        | `string`                            | `''`      |
| `ariaLabel`       | `string`                            | `''`      |
| `position`        | `'right' \| 'left' \| 'bottom'`     | `'right'` |
| `size`            | `string` (CSS width; height for bottom) | `'28rem'` |
| `modal`           | `boolean` (backdrop, focus trap, scroll lock) | `true` |
| `closeOnEscape`   | `boolean`                           | `true`    |
| `closeOnBackdrop` | `boolean`                           | `true`    |
| `showClose`       | `boolean`                           | `true`    |

| Output   | Type   |
| -------- | ------ |
| `opened` | `void` |
| `closed` | `void` |

Slots: `[drawer-header]` (inside the header, before the close button), default
(body), `[drawer-footer]`. The entry exports `DrawerComponent` and the
`DrawerPosition` type.

### Popover (`shk-popover`) — `shirkasoft-ui-components/popover`

Floating panel anchored to a trigger (the default content). It flips above
when there is no room, closes with Escape or a click outside, moves the focus
into the panel and back, and sets `aria-expanded`/`aria-controls` on the
trigger.

```html
<shk-popover title="Share" width="20rem">
  <shk-button label="Share" />
  <div popover-content>…</div>
</shk-popover>
```

| Input      | Type                                                         | Default          |
| ---------- | ------------------------------------------------------------ | ---------------- |
| `open`     | `model<boolean>`                                             | `false`          |
| `title`    | `string`                                                     | `''`             |
| `ariaLabel`| `string`                                                     | `''`             |
| `position` | `'bottom-start' \| 'bottom' \| 'bottom-end' \| 'top-start' \| 'top' \| 'top-end'` | `'bottom-start'` |
| `width`    | `string`                                                     | `''`             |
| `disabled` | `boolean` (does not open)                                    | `false`          |

Output: `closed` (`void`). Slots: default content is the trigger;
`[popover-content]` is the panel body. The entry exports `PopoverComponent`
and the `PopoverPosition` type.

### Accordion (`shk-accordion`, `shk-accordion-item`) — `shirkasoft-ui-components/accordion`

```html
<shk-accordion [(value)]="open" [multiple]="true">
  <shk-accordion-item value="billing" header="Billing">…</shk-accordion-item>
  <shk-accordion-item value="shipping" header="Shipping">…</shk-accordion-item>
</shk-accordion>
<shk-accordion-item header="More details" [(open)]="details">…</shk-accordion-item>
```

| `shk-accordion` | Type                            | Default |
| --------------- | ------------------------------- | ------- |
| `value`         | `model<readonly string[]>` (open item values) | `[]` |
| `multiple`      | `boolean` (allows several open at once) | `false` |
| `flush`         | `boolean` (no outer border/radius) | `false` |

| `shk-accordion-item` | Type                     | Default |
| -------------------- | ------------------------ | ------- |
| `value`              | `string`                 | `''`    |
| `header`             | `string`                 | `''`    |
| `disabled`           | `boolean`                | `false` |
| `headingLevel`       | `number`                 | `3`     |
| `open`               | `model<boolean>` (standalone use, without a parent accordion) | `false` |

An item header accepts the `[accordion-header]` slot instead of `header`.
Arrow keys, Home and End move between headers. The entry exports
`AccordionComponent` and `AccordionItemComponent`.

### Tree and TreeSelect (`shk-tree`, `shk-tree-select`) — `shirkasoft-ui-components/tree`

Hierarchies (categories, departments, chart of accounts) with single
selection or checkboxes (a parent is checked when all its children are,
partially shows a dash), accent-insensitive filter, lazy loading and the
WAI-ARIA tree keyboard.

```html
<shk-tree [nodes]="accounts" selectionMode="checkbox" [(value)]="checked"
  [filter]="query()" [loadChildren]="loadChildren" ariaLabel="Accounts" />
<shk-tree-select label="Department" [nodes]="departments" [formField]="f.department" />
<shk-tree-select label="Areas" [nodes]="departments" [multiple]="true" [filter]="true" [(value)]="areas" />
```

```typescript
interface TreeNode<T = any> {
  key: string | number;
  label: string;
  icon?: string | any;
  children?: TreeNode<T>[];
  leaf?: boolean;       // `false` with no `children` loads them with `loadChildren`
  disabled?: boolean;
  selectable?: boolean;
  data?: T;             // your own payload
}

type TreeKey = string | number;
type TreeSelectionMode = 'none' | 'single' | 'checkbox';
type TreeCheckState = 'checked' | 'mixed' | 'unchecked';
```

**`shk-tree`**

| Input          | Type                                                | Default  |
| -------------- | --------------------------------------------------- | -------- |
| `nodes`        | `readonly TreeNode[]`                               | `[]`     |
| `selectionMode`| `'none' \| 'single' \| 'checkbox'`                  | `'single'` |
| `value`        | `model<any>` (key in single mode, key array in checkbox mode) | `null` |
| `expandedKeys` | `model<TreeKey[]>`                                  | `[]`     |
| `filter`       | `string`                                            | `''`     |
| `loadChildren` | `((node: TreeNode) => Promise<TreeNode[]>) \| null` | `null`   |
| `ariaLabel`    | `string`                                            | `''`     |
| `showIcons`    | `boolean`                                           | `true`   |
| `indent`       | `number` (rem per level)                            | `1.25`   |
| `emptyMessage` | `string`                                            | `''` → `common.no_records` |

Outputs: `nodeSelect` (`TreeNode`), `nodeExpand` (`TreeNode`), `nodeCollapse`
(`TreeNode`).

**`shk-tree-select`** adds `nodes` (`[]`), `multiple` (`false`), `filter`
(`boolean`, shows a search box inside the panel; default `false`),
`placeholder`, `loadChildren` (`null`), `maxLabels` (`2` — how many selected
labels show in the trigger) and `value` (`model<any>`, default `null`), plus
the shared form inputs from `ShkValueControl` (`label`, `hint`, `required`,
`errorMessages`…). Its panel uses the `PortalDirective` so it is not clipped.

The entry exports `TreeComponent`, `TreeSelectComponent` and the types
`TreeCheckState`, `TreeKey`, `TreeNode`, `TreeSelectionMode`.

### PhoneInput (`shk-phone-input`) — `shirkasoft-ui-components/phone-input`

Phone number with a country selector (native, so it is accessible and uses
the phone's picker). The value is E.164 (`+34600111222`) or `null`. Country
names come from `Intl.DisplayNames` in the page language; no dependencies.

```html
<shk-phone-input label="Mobile" defaultCountry="ES" [preferredCountries]="['ES', 'MX']" [formField]="f.phone" />
```

```typescript
import { isValidPhone } from 'shirkasoft-ui-components/phone-input';
f = form(this.model, (p) => validate(p.phone, ({ value }) => (value() && !isValidPhone(value()) ? { kind: 'phone' } : null)));
```

| Input                | Type                     | Default |
| -------------------- | ------------------------ | ------- |
| `value`              | `model<string \| null>`  | `null`  |
| `defaultCountry`     | `string` (ISO code)      | `'US'`  |
| `countries`          | `readonly string[]` (allowed ISO codes; empty = all) | `[]` |
| `preferredCountries` | `readonly string[]` (first in the list) | `[]` |
| `placeholder`        | `string`                 | `''`    |
| `locale`             | `string` (for country names; empty = page language) | `''` |

Plus the shared form inputs from `ShkValueControl`. Entry exports:
`PhoneInputComponent`, `PHONE_COUNTRIES` (`{ iso, dial }[]`),
`countryFlag(iso)` (flag emoji), `isValidPhone(value)` (`+` and 8–15 digits),
`parsePhone(value, countries, preferred?)` → `{ country, national }`, and the
`PhoneCountry` type.

### OtpInput (`shk-otp-input`) — `shirkasoft-ui-components/otp-input`

One-time code in separate boxes. Typing moves forward, Backspace back,
pasting fills every box; the first box has `autocomplete="one-time-code"`.

```html
<shk-otp-input label="Verification code" [length]="6" [separatorAfter]="3" (completed)="verify($event)" [(value)]="code" />
```

| Input           | Type                        | Default   |
| --------------- | --------------------------- | --------- |
| `value`         | `model<string>`             | `''`      |
| `length`        | `number`                    | `6`       |
| `mode`          | `'numeric' \| 'alphanumeric'` | `'numeric'` |
| `mask`          | `boolean` (password-style boxes) | `false` |
| `separatorAfter`| `number` (dash after that box; `0` = none) | `0` |

| Output      | Type     |
| ----------- | -------- |
| `completed` | `string` — emitted when the boxes are full |

Plus the shared form inputs from `ShkValueControl`. Each box is labelled
through `otp.digit` with `index`/`total`. The entry exports
`OtpInputComponent` and the `OtpMode` type.

### TagsInput (`shk-tags-input`) — `shirkasoft-ui-components/tags-input`

List of short texts typed as chips (`string[]`). Enter, comma or Tab add the
text; Backspace on an empty input removes the last chip; pasting a list adds
every item; `suggestions` shows matches while typing.

```html
<shk-tags-input label="Labels" [suggestions]="known" [maxTags]="5" [formField]="f.labels" />
```

| Input             | Type                                | Default |
| ----------------- | ----------------------------------- | ------- |
| `value`           | `model<string[]>`                   | `[]`    |
| `placeholder`     | `string`                            | `''`    |
| `suggestions`     | `readonly string[]`                 | `[]`    |
| `maxTags`         | `number \| null` (`max` is reserved by Signal Forms) | `null` |
| `allowDuplicates` | `boolean` (case-insensitive check)  | `false` |
| `separators`      | `readonly string[]`                 | `[',']` |
| `validate`        | `((tag: string) => boolean) \| null` | `null` |

Plus the shared form inputs from `ShkValueControl`. The entry exports
`TagsInputComponent`.

### CommandPalette (`shk-command-palette`) — `shirkasoft-ui-components/command-palette`

Searchable list of pages and actions opened with Ctrl+K (⌘K on Apple). Put it
once in the app shell; features add their commands while they are active.
Arrow keys move, Enter runs the command, Escape closes and focus returns to
where it was.

```html
<shk-command-palette [commands]="navigation" />
```

```typescript
const unregister = inject(ShkCommandPaletteService).register([
  { id: 'new-invoice', label: 'New invoice', group: 'Invoices', action: () => this.create() },
]);
inject(DestroyRef).onDestroy(unregister);
```

```typescript
interface ShkCommand {
  id: string;
  label: string;
  group?: string;                    // section title, in order of appearance
  description?: string;              // short text on the right
  icon?: string | any;
  keywords?: readonly string[];      // extra words that also match
  shortcut?: string;                 // hint only, not bound
  disabled?: boolean;
  route?: string | readonly unknown[]; // navigated to when chosen
  action?: () => void;               // runs after navigating, if there is a route
}
```

| Input          | Type                        | Default |
| -------------- | --------------------------- | ------- |
| `commands`     | `readonly ShkCommand[]`     | `[]`    |
| `hotkey`       | `string` (e.g. `'mod+k'`, `'alt+p'`) | `'mod+k'` |
| `placeholder`  | `string`                    | `''`    |
| `emptyMessage` | `string`                    | `''`    |
| `limit`        | `number` (max results shown) | `50`   |

**`ShkCommandPaletteService`** (`providedIn: 'root'`): `register(commands)`
(returns an unregister function), `open()`, `close()`, `toggle()`, and the
read-only `isOpen` signal (`commands` is also exposed as a computed). Matching
is accent- and case-insensitive, every word of the query must appear in the
label, group, description or keywords (`matchesCommand(command, query)` is
exported too). Commands registered through the service are merged with the
`commands` input. The entry exports `CommandPaletteComponent`,
`ShkCommandPaletteService`, `matchesCommand` and the `ShkCommand` type.

> Texts of the new components (close buttons, "+N more", country, OTP boxes…)
> use the label keys `common.close`, `common.remove`, `common.no_records`,
> `avatar.more`, `statCard.*`, `treeSelect.*`, `phone.*`, `otp.digit`,
> `tags.add` and `commandPalette.*`; translate them with Transloco or
> `withLabels()`.

---

## Utilities and styling helpers

The `shirkasoft-ui-components/utils` entry point publishes the shared plumbing
used by the components, so your own controls and overlays can reuse it.

### `ShkFocusTrapDirective` (`[shkFocusTrap]`)

Keeps keyboard focus inside a dialog or panel while it exists. Put it on the
element created when the dialog opens and destroyed when it closes (for example
under `@if`). On creation it remembers the focused element and moves focus
inside, in this order: the first element with `autofocus` or `data-autofocus`,
the first focusable inside `[data-shk-dialog-content]`, the first focusable
element, or the panel itself (the host gets `tabindex="-1"`). <kbd>Tab</kbd>
and <kbd>Shift+Tab</kbd> wrap inside the panel. On destruction focus returns to
the previous element only when it was lost (the active element is `<body>`),
so clicking another field outside keeps it focused.

The `shkFocusTrap` input defaults to `true`; use `[shkFocusTrap]="false"` for
non-modal panels: it still performs the initial focus and the return, but lets
<kbd>Tab</kbd> leave the element.

### `PortalDirective` (`[shkPortal]`) and `portalToBody()`

- `[shkPortal]` moves the host element to `document.body` after render and
  removes it on destroy. It is useful for dropdowns, popovers and overlays that
  would otherwise be clipped by an ancestor with `transform`, `filter`,
  `backdrop-filter`, `contain` or its own stacking context.
- `portalToBody(element, anchor?)` does the same imperatively and returns a
  cleanup function that removes the element; if `anchor` is inside a `.dark`
  container, the `dark` class is copied onto the moved element so the dark
  theme still applies outside the host.

```html
@if (open()) {
  <div shkPortal class="fixed z-[9999]">…</div>
}
```

### `ShkValueControl<T>` and `SHK_FIELD_STYLES`

`ShkValueControl<T>` is the abstract directive base for form controls
(`TreeSelect`, `PhoneInput`, `OtpInput`, `TagsInput` extend it). It implements
both `ControlValueAccessor` (reactive/template forms) and Signal Forms'
`FormValueControl<T>`, and declares the shared form inputs:

| Input / output | Type | Description |
| -------------- | ---- | ----------- |
| `value` (abstract) | `ModelSignal<T>` | The control value; subclasses declare `model<T>(…)`. |
| `label`        | `string` (`''`) | Visible label and accessible name. |
| `ariaLabel`    | `string` (`''`) | Accessible name when there is no visible label. |
| `hint`         | `string` (`''`) | Help text under the control. |
| `required`     | `boolean` (`false`) | Shows the required marker (`*`). |
| `disabled`     | `boolean` (`false`) | Disabled state, also set by reactive forms. |
| `readonly`     | `boolean` (`false`) | Read-only state. |
| `errors`       | Signal Forms validation errors (`[]`) | Errors forwarded by `[formField]`. |
| `invalid`      | `boolean` (`false`) | Invalid state. |
| `touched`      | `boolean` (`false`) | Touched state; the message shows once touched (or locally touched). |
| `errorMessages`| `{ [key: string]: string }` (`{}`) | Message per error kind; falls back to the error's own `message`. |
| `touch` (output) | `void` | Emitted when focus leaves the control. |

Subclasses call `commit(value)` to set the model and notify the form, and
`markTouched()` on blur. Protected helpers available to subclasses:
`isDisabled`, `wasTouched`, `errorText`, `localTouched`. `SHK_FIELD_STYLES` is
the shared CSS string with the `.shk-field-label`, `.shk-field-required`,
`.shk-field-hint`, `.shk-field-error`, `.shk-field-box` and `.shk-field-input`
classes.

### Field error helpers

| Export | Description |
| ------ | ----------- |
| `signalErrorsToMap(errors)` | Converts Signal Forms errors into a Reactive-Forms-style map `{ [kind]: { ...params, message } }`, or `null` when empty. |
| `errorMessagesFromMap(errors, customErrors, translate)` | Builds the message list: `customErrors[kind]` first, then the error's own `message`, then translated `validation.*` keys (`required`, `email`, `minlength`/`minLength`, `maxlength`/`maxLength`, `pattern`, `min`, `max`, `minDate`, `maxDate`, fallback `validation.invalid`). |
| `ShkErrorMessages` (type) | `{ [kind: string]: string }`; accepts both Reactive Forms and Signal Forms keys. |

### Icon helpers

`getIcon(icon, fallback?)`, `ICONS` and `isIconResolver(icon)` are exported
from `utils` (and described in [Icons](#icons)); the `icons` entry exports
`ShkIconDirective`, `IconNode`, `ICON_NODES`, `ICON_BY_NAME` and the generated
icon data. `getIcon` resolves a registered string name or returns an
`IconNode` array as-is, falling back to `LucideCircleQuestionMark`;
`isIconResolver` identifies per-row resolver functions such as
`(row) => 'pencil'` without mistaking icon classes for functions.

### CSS utilities in `tokens.css`

The stylesheet exposes a small closed set of utilities for your own templates
(they are not a Tailwind replacement):

| Class | Effect |
| ----- | ------ |
| `shk-sr-only` | Visually hidden, available to assistive technology |
| `shk-block`, `shk-inline-block`, `shk-flex`, `shk-inline-flex`, `shk-grid` | Display helpers |
| `shk-hidden` | `display: none` |
| `shk-truncate` | Single-line ellipsis |
| `shk-nowrap` | `white-space: nowrap` |
| `shk-pointer-events-none` | `pointer-events: none` |
| `shk-text-center` | `text-align: center` |
| `shk-w-full` | `width: 100%` |

The `shk-control` base styles the form controls: soft focus ring (also on
`focus-within` and `.open`), `shk-control-addon` lifts an input with an attached
button over it, `shk-control-valid` shows the green valid focus ring,
`shk-control-disabled` (and the `:disabled` state) styles disabled fields, and
`aria-invalid="true"` applies the red error border and ring.

---

## Development

```bash
# Build the library
pnpm build

# Serve the showcase (demo app)
pnpm serve

# Build the showcase
pnpm build:showcase

# Build the showcase + stats and print bundle sizes
pnpm build:showcase:stats
pnpm measure

# Regenerate the icon data from the Lucide sources
pnpm build:icons

# Lighthouse audit against the production build (requires Chrome)
pnpm lighthouse

# Watch for library changes
pnpm watch
```

`pnpm serve` compiles the library straight from `projects/ui-components`
(`projects/showcase/tsconfig.app.dev.json`), so library edits reload instantly
and you do not need `pnpm build` or `pnpm watch` while developing. Production
showcase builds (`pnpm build:showcase`) still resolve the packaged `dist/`
output, so run `pnpm build` first for those.

### Versioning and release lines

Each supported Angular major has its own branch, npm major, dist-tag and docs:

| Branch | npm  | Angular | npm dist-tags     | Showcase | Support                                  |
| ------ | ---- | ------- | ----------------- | -------- | ---------------------------------------- |
| `main` | 2.x  | 22      | `latest`, `ng22`  | `/`      | Active                                   |
| `1.x`  | 1.x  | 21      | `ng21`            | `/v1/`   | Until Angular 21 reaches end of support  |

Both lines get the same features and fixes: land a change on one branch and
`git cherry-pick` it onto the other (code is kept compatible with both majors).
The scripts read the current branch and refuse to cross lines:

```bash
pnpm version:patch      # 2.0.0 → 2.0.1 on main, 1.4.0 → 1.4.1 on 1.x (commit + git tag)
pnpm version:minor      # 2.0.0 → 2.1.0
git push origin <branch> --follow-tags
```

There is no `version:major`: a new Angular major gets a new branch and line.

> **1.x numbering fix.** After `1.3.15`, versions `1.13.16`–`1.13.18` and
> `1.14.0` were published by mistake (they should have been `1.3.x`/`1.4.0`).
> They are deprecated and the 1.x line continues at **`1.4.0`**. Because npm
> orders `1.4.0` below `1.13.x`, apps whose `package.json` has `^1.13.x` or
> `^1.14.0` will not receive new 1.x releases: change the dependency to
> `shirkasoft-ui-components@ng21` (or `^1.4.0`).

### Performance

Bundle sizes, the before/after comparison and the measurement methodology live
in [PERFORMANCE.md](./PERFORMANCE.md). The showcase is **zoneless**: there is no
`zone.js` polyfill, and every component uses `OnPush` + signals.

---

## Publishing

### CI/CD via GitHub Actions

| Workflow            | Trigger                                       | Description                                                               |
| ------------------- | --------------------------------------------- | ------------------------------------------------------------------------- |
| **Publish to npm**  | Manual (`workflow_dispatch`) or push `v*` tag | Builds the library and publishes it with its line's dist-tag (`latest`+`ng22` for 2.x, `ng21` for 1.x) |
| **Deploy Showcase** | Push to `main` or `1.x`, or manual             | Builds the line's showcase and deploys it to its gh-pages folder (`/` or `/v1/`), keeping the other |
| **Lighthouse CI**   | Pull request or manual                        | Audits the production build (LCP, CLS, TBT) and fails on regressions      |

The showcase deployment publishes `projects/showcase/public/README.md` next to
the site, so the public deploy repository always shows the changelog of the
version that is online.

The workflows need the `NPM_TOKEN` repository secret; the deploy uses the
built-in `GITHUB_TOKEN`.

### Manual deploy of the showcase

```bash
pnpm deploy:showcase            # builds this line's site and commits it to the local gh-pages branch
pnpm deploy:showcase -- --push  # … and pushes it
```

### Manual publish (without GitHub Actions)

```bash
bash scripts/publish-lib.sh
```

---

## Support the project

Shirkasoft UI Components is free and open source. If it saves you work, you can
support its development with a donation in **USDT on the Ethereum network
(ERC-20)**:

```
0xdF58C1020323b629bCFf1E71f177FC35AfD8ca7f
```

<p align="center">
  <img src="projects/showcase/public/demo/donate-usdt-qr.svg" alt="QR code of the donation address" width="160" />
</p>

> Send only USDT on Ethereum (ERC-20) to this address. Tokens sent on another
> network (BNB Smart Chain, Tron, Polygon…) or other tokens may be lost.

Thank you! Stars, bug reports and pull requests help just as much.

## License

MIT © Shirkasoft
