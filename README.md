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
  (`ShkFocusTrapDirective`). <kbd>Escape</kbd> closes only the topmost layer
  (a select open inside a modal closes first).
- **Names and states**: fields are bound to their `<label>` (or take
  `ariaLabel`), errors are linked with `aria-describedby` and announced with
  `aria-invalid`; toggles, tabs, trees, menus and listboxes expose
  `aria-checked`, `aria-selected`, `aria-expanded`, `aria-current` and
  `aria-sort` as they change. Decorative icons are `aria-hidden`.
- **Live regions**: notifications and alerts use `role="status"` /
  `role="alert"` (errors and warnings interrupt, the rest wait).
- **Contrast**: text colors meet 4.5:1 in light and dark mode. Fills behind
  white text use `--shk-primary-solid` (700 in light mode, 800 in dark), so a
  custom primary color stays readable; set it yourself if your brand needs a
  different shade.
- **Built-in texts** (close, remove, pagination, "Select…") come in English and
  follow your Transloco language or `provideShkLabels`, so screen readers hear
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
- **Inputs are overrides**: every label input defaults to `undefined`, so the
  component resolves it. Bind it to replace the text or to localize it yourself.
- **`ShkLabels.get(key, fallback, params?)`** interpolates `{{placeholders}}` in
  translations, overrides and fallbacks (counts, step names).
- **English fallbacks in the table**: filter modes, row severities, clear,
  pagination and resize labels. The select no longer overrides
  `validation.required` with a hardcoded message.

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

## Theme Setup

Import the base theme in your global `styles.css`:

```css
@import 'shirkasoft-ui-components/theme.css';
```

`theme.css` only imports `tokens.css`: the `--shk-*` variables, dark mode, the
`shk-control` form-control base and a small closed list of `shk-*` utilities
(`shk-sr-only`, `shk-flex`, `shk-truncate`…). You can import either file. Each
component carries its own layout CSS, so nothing else is needed.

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
| `default`     | `shirkasoft-ui-components/theme.css`                      | — (no attribute)                 |lt`     | `shirkasoft-ui-components/theme.css`                      | — (no attribute)                 |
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

| Namespace | Keys |
| --------- | ---- |
| `ui.confirmDialog` | `title`, `message`, `confirm`, `cancel`, `loading` |
| `ui.fileUpload` | `label`, `select`, `change` |
| `ui.timeline` | `add`, `addItem`, `addSubItem`, `items`, `empty`, `optional` |
| `ui.wizard` | `back`, `step`, `prev`, `cancel`, `next`, `finish`, `emptyStep` (`{{step}}`) |
| `ui.railSidebar` | `home`, `logout`, `collapse`, `openMenu`, `closeMenu` |
| `ui.sidebar` / `ui.fieldset` | `expand`, `collapse` |
| `ui.select` | `placeholder`, `noSelection`, `search`, `loadMore` |
| `ui.loading` | `loading`, `progress` (accessible names) |
| `ui.modal` | `cancel`, `accept` |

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

## Signal Forms (Angular 22)

The form controls implement the new Angular Signal Forms contracts, so they can
be bound with `[formField]` in addition to `ControlValueAccessor`:

| Component   | Contract                            |
| ----------- | ----------------------------------- |
| Knob        | `FormValueControl<number>`          |
| Toggle      | `FormCheckboxControl`               |
| TextField   | `FormValueControl<string>`          |
| Select      | `FormValueControl<any>`             |
| DatePicker  | `FormValueControl<string \| null>`   |
| PriceInput  | `FormValueControl<number \| null>`   |
| FileUpload  | `FormValueControl<File[]>`          |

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
to the library. Both components keep their `ControlValueAccessor` support for
reactive and template-driven forms.

### Required field indicator (`*`) with `required`

All form controls (`shk-text-field`, `shk-select`, `shk-date-picker`,
`shk-price-input`, `shk-file-upload`, `shk-toggle`) show a red asterisk (`*`)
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
| 5   | PriceInput    | `shk-price-input`    | —                    | —                      |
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

All form controls also implement the Signal Forms contracts listed above, on top
of `ControlValueAccessor` (except `FileUpload`, which exposes `value` and
`touch` for `[formField]` only).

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
| `id`                | `string`                    | `''`             |
| `label`             | `string`                    | `''`             |
| `type`              | `string`                    | `'text'`         |
| `placeholder`       | `string`                    | `''`             |
| `disabled`          | `boolean`                   | `false`          |
| `control`           | `FormControl`               | `undefined`      |
| `formGroup`         | `FormGroup`                 | `undefined`      |
| `errorMessage`      | `string`                    | `''`             |
| `errorMessages`     | `{ [key: string]: string }` | `{}`             |
| `isTextArea`        | `boolean`                   | `false`          |
| `textAreaHeight`    | `string`                    | `'h-28'`         |
| `searchMode`        | `boolean`                   | `false`          |
| `searchButtonClick` | `output<void>`              | —                |
| `numbersOnly`       | `boolean`                   | `false`          |
| `allowDecimals`     | `boolean`                   | `false`          |
| `maxLength`         | `number`                    | `undefined`      |
| `formatCard`        | `boolean`                   | `false`          |
| `preventNegative`   | `boolean`                   | `false`          |
| `displayValue`      | `string`                    | `''`             |
| `autocomplete`      | `string`                    | `'new-password'` |
| `required`          | `boolean`                   | `false`          |

> Also exposes `inputElement` and `textareaElement` as `viewChild`.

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

| Input      | Type                     | Default     |
| ---------- | ------------------------ | ----------- |
| `label`    | `string`                 | `''`        |
| `mode`     | `'toggle' \| 'checkbox'` | `'toggle'`  |
| `checked`  | `model<boolean>`         | `false`     |
| `disabled` | `boolean`                | `false`     |
| `required` | `boolean`                | `false`     |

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
| `placeholder`          | `string`                    | `undefined` (`ui.select.placeholder`)    |
| `disabled`             | `boolean`                   | `false`                                  |
| `control`              | `FormControl`               | `undefined`                              |
| `formGroup`            | `FormGroup`                 | `undefined`                              |
| `multiple`             | `boolean`                   | `false`                                  |
| `isSearchable`         | `boolean`                   | `false`                                  |
| `usePagination`        | `boolean`                   | `false`                                  |
| `itemsPerPage`         | `number`                    | `10`                                     |
| `allowCustomEntries`   | `boolean`                   | `false`                                  |
| `isLoading`            | `boolean`                   | `false`                                  |
| `isAllDataLoaded`      | `boolean`                   | `false`                                  |
| `preserveSearchOnLoad` | `boolean`                   | `false`                                  |
| `dropdownUpward`       | `boolean`                   | `false`                                  |
| `showEmptyOption`      | `boolean`                   | `true`                                   |
| `emptyMessageKey`      | `string`                    | `'common.no_records'`                    |
| `validCombinations`    | `string[][]`                | `undefined`                              |
| `errorMessages`        | `{ [key: string]: string }` | `{}` (built-in `validation.*` keys)      |
| `required`             | `boolean`                   | `false`                                  |

| Output            | Type     |
| ----------------- | -------- |
| `selectionChange` | `any`    |
| `search`          | `string` |

---

### DatePicker (`shk-date-picker`)

Date, week, month, or year picker with optional time selection. Implements `ControlValueAccessor`. Supports `'date'`, `'week'`, `'month'`, `'year'` views.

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

| Input           | Type                          | Default     |
| --------------- | ----------------------------- | ----------- |
| `id`            | `string`                      | `''`        |
| `label`         | `string`                      | `''`        |
| `placeholder`   | `string`                      | `''`        |
| `view`          | `'date' \| 'month' \| 'year'` | `'date'`    |
| `control`       | `FormControl`                 | `undefined` |
| `formGroup`     | `FormGroup`                   | `undefined` |
| `controlName`   | `string`                      | `''`        |
| `disabled`      | `boolean`                     | `false`     |
| `errorMessage`  | `string`                      | `''`        |
| `errorMessages` | `{ [key: string]: string }`   | `{}`        |
| `minValue`      | `string`                      | `''`        |
| `maxValue`      | `string`                      | `''`        |
| `locale`        | `string`                      | `'es'`      |
| `valueFormat`   | `string`                      | `''`        |
| `required`      | `boolean`                   | `false`          |

**Return value** (when `valueFormat` is empty) depends on `view`:

- `'date'` → `'YYYY-MM-DD'`
- `'month'` → `'YYYY-MM'`
- `'year'` → `'YYYY'`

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
| `noResultsText` | `string` (shows an empty row) | — (list hides)  |
| `disabled`      | `boolean`                     | `false`         |
| `errorMessages` | `Record<string, string>`      | `{}`            |

`AutocompleteSuggestion<T>`: `{ label, description?, value, disabled? }`.
Outputs: `search`, `pick`, `valueChange`, `touch`. Rows can be customized with
`<ng-template let-suggestion let-active="active">`. Translatable texts:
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

Numeric input with toggle between amount (`$`) and percentage (`%`). Uses Angular `model()` for two-way binding.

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

| Input          | Type             | Default      |
| -------------- | ---------------- | ------------ |
| `value`        | `model<number>`  | **required** |
| `isPercentage` | `model<boolean>` | `false`      |
| `label`        | `string`         | `''`         |
| `inputId`      | `string`         | `''`         |
| `required`     | `boolean`        | `false`      |
| `disabled`     | `boolean`        | `false`      |
| `min`          | `number`         | `0`          |
| `max`          | `number`         | `Infinity`   |
| `showError`    | `boolean`        | `false`      |
| `errorMessage` | `string`         | `''`         |

---

### FileUpload (`shk-file-upload`)

File upload with drag & drop, image preview, file type and size validation.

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
```

| Input                | Type      | Default                 |
| -------------------- | --------- | ----------------------- |
| `label`              | `string`  | `'Upload file'`         |
| `accept`             | `string`  | `'image/*'`             |
| `maxFileSize`        | `number`  | `2 * 1024 * 1024` (2MB) |
| `maxFiles`           | `number`  | `0` (unlimited)         |
| `multiple`           | `boolean` | `false`                 |
| `fileUploadText`     | `string`  | `'Select file'`         |
| `changeFilesText`    | `string`  | `'Change files'`        |
| `fileRecommendation` | `string`  | `''`                    |
| `required`           | `boolean` | `false`                 |

| Output         | Type              |
| -------------- | ----------------- |
| `fileSelected` | `File[]`          |
| `fileRemoved`  | `void`            |
| `fileError`    | `FileUploadError` |
| `fileWarning`  | `FileUploadError` |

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

i18n keys used: `table.selected` (`{{count}}`), `table.selectAll`, `table.selectRow` (`{{index}}`), `table.clearSelection`.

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

Filter i18n keys (built-in English fallbacks when missing): `table.clear`, `table.clearFilters`, `table.resizeColumn`, `table.filter.{matchAll, matchAny, addRule, removeRule, apply, clear, any, selectedCount, yes, no}`, `table.filter.matchModes.<mode>`, `table.{firstPage, prevPage, nextPage, lastPage}`.

---

### Modal (`shk-modal`)

Dynamic modal that loads components via `ModalService`. Supports forms, fullscreen expansion, and accept/cancel buttons.

Modals stack: opening one from inside another keeps the one below alive (its
component, form and state); only the top-most is interactive, the ones below
are `inert`. `ModalService.close()` closes the top-most modal and
`closeModal(config)` closes a given one.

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

| Method                      | Description                        |
| --------------------------- | ---------------------------------- |
| `open(config: ModalConfig)` | Opens a new modal                  |
| `close()`                   | Closes the current modal           |
| `accept()`                  | Closes the modal (alias for close) |
| `clear()`                   | Closes all modals                  |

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

**Service methods:**

| Method                                                  | Description               |
| ------------------------------------------------------- | ------------------------- |
| `addNotification(msg, type?, showProgress?, duration?)` | Adds a notification       |
| `updateProgress(id, progress)`                          | Updates the progress bar  |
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

| Input          | Type                              | Default                               |
| -------------- | --------------------------------- | ------------------------------------- |
| `title`        | `string`                          | `'Confirm action'`                    |
| `message`      | `string`                          | `'Are you sure you want to continue?'` |
| `confirmLabel` | `string`                          | `'Confirm'`                           |
| `cancelLabel`  | `string`                          | `'Cancel'`                            |
| `loadingText`  | `string`                          | `'Processing…'`                       |
| `type`         | `'danger' \| 'info' \| 'warning'` | `'danger'`                            |
| `loading`      | `boolean`                         | `false`                               |
| `showCancel`   | `boolean`                         | `true`                                |

| Output   | Type   |
| -------- | ------ |
| `closed` | `void` |

---

### Chart (`shk-chart`)

Chart.js wrapper supporting the main chart types.

```html
<shk-chart [type]="'bar'" [data]="chartData" [options]="chartOptions" />
```

```typescript
import { COLOR_PALETTE, readThemeColors } from 'shirkasoft-ui-components';

const colors = readThemeColors(); // current theme colors
```

| Input     | Type                                                    | Default            |
| --------- | ------------------------------------------------------- | ------------------ |
| `type`    | `'line' \| 'bar' \| 'pie' \| 'doughnut' \| 'polarArea'` | `'bar'`            |
| `data`    | `any`                                                   | `{ datasets: [] }` |
| `options` | `any`                                                   | `{}`               |

**Exported utils:**

| Export              | Description                                    |
| ------------------- | ---------------------------------------------- |
| `COLOR_PALETTE`     | Predefined color array (bg + border)           |
| `readThemeColors()` | Reads current theme colors (`--shk-surface-*`) |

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

> The menu labels resolve their `ui.railSidebar.*` key (English fallback:
> `Open menu` / `Close menu`); pass your own text to override them.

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

**`shk-loading-bar`**

| Input          | Type      | Default      |
| -------------- | --------- | ------------ |
| `height`       | `string`  | `'0.25rem'`  |
| `indeterminate`| `boolean` | `true`       |
| `progress`     | `number`  | `0` (0-100)  |
| `color`        | `string`  | primary token|
| `rounded`      | `boolean` | `true`       |

**`shk-loading-dots`**

| Input   | Type     | Default      |
| ------- | -------- | ------------ |
| `size`  | `string` | `'0.5rem'`   |
| `color` | `string` | primary token|
| `count` | `number` | `3`          |
| `label` | `string` | `''`         |

**`shk-loading-overlay`**

| Input        | Type                               | Default        |
| ------------ | ---------------------------------- | -------------- |
| `visible`    | `boolean`                          | `false`        |
| `message`    | `string`                           | `''`           |
| `spinnerSize`| `string`                           | `'2.5rem'`     |
| `color`      | `string`                           | primary token  |
| `backdrop`   | `'transparent' \| 'light' \| 'dark'` | `'transparent'` |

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

### Avatar (`shk-avatar`, `shk-avatar-group`) — `shirkasoft-ui-components/avatar`

Picture of a person: image, initials taken from `name` (with a stable color
per name) or an icon. A broken image falls back to the initials.

```html
<shk-avatar name="Ana López" image="/ana.jpg" size="large" />
<shk-avatar-group [items]="team" [max]="4" ariaLabel="Team" />
```

Inputs: `name`, `image`, `icon`, `alt`, `size` (`'small' | 'medium' | 'large' | 'xlarge'`),
`shape` (`'circle' | 'square'`), `decorative`, `ring`. Group: `items: AvatarItem[]`
(`{ name, image? }`), `max`, `size`, `shape`, `ariaLabel`.

### Badge (`shk-badge`) — `shirkasoft-ui-components/badge`

Counter or dot on the corner of its content, or in the text with `inline`.
The number is hidden from screen readers; `ariaLabel` (or the number) is read.

```html
<shk-badge [value]="unread()" ariaLabel="{{ unread() }} unread messages">
  <button type="button" aria-label="Messages">…</button>
</shk-badge>
```

Inputs: `value`, `max` (99 → "99+"), `dot`, `severity`
(`'danger' | 'primary' | 'success' | 'warning' | 'info' | 'secondary'`), `showZero`,
`hidden`, `inline`, `ariaLabel`.

### Card (`shk-card`) — `shirkasoft-ui-components/card`

```html
<shk-card title="Invoice #204" subtitle="Due in 5 days" variant="elevated">
  <shk-tag card-actions value="Pending" severity="warning" />
  <p>Body</p>
  <div card-footer>…</div>
</shk-card>
```

Slots: `[card-media]`, `[card-header]`, `[card-actions]`, default, `[card-footer]`
(empty slots are hidden). Inputs: `title`, `subtitle`, `headingLevel`,
`variant` (`'outlined' | 'elevated' | 'flat'`), `padding`
(`'none' | 'small' | 'medium' | 'large'`), `interactive`.

### Alert (`shk-alert`) — `shirkasoft-ui-components/alert`

Fixed message in the page. Errors and warnings get `role="alert"`, info and
success `role="status"` (override with `role`).

```html
<shk-alert severity="warning" title="Trial ends soon" [closable]="true" [(visible)]="trial">
  Upgrade before the 30th.
  <shk-button alert-actions size="small" label="Upgrade" />
</shk-alert>
```

Inputs: `severity` (`'info' | 'success' | 'warning' | 'error'`), `variant`
(`'soft' | 'outlined' | 'accent'`), `title`, `message`, `closable`, `showIcon`,
`icon`, `role`, `visible` (model). Output: `closed`.

### StatCard (`shk-stat-card`) — `shirkasoft-ui-components/stat-card`

Figure for dashboards: formatted value, change against the previous period
and a sparkline (plain SVG, no Chart.js). Numbers follow the `numbers.*`
config (locale, currency).

```html
<shk-stat-card label="Revenue" [value]="48250" format="currency"
  [change]="12.4" changeLabel="vs last month" [trend]="[31, 40, 35, 44, 51]" />
```

Inputs: `label`, `value`, `format` (`'number' | 'currency' | 'percent' | 'compact' | 'none'`),
`currency`, `decimals`, `change` (percent), `changeLabel`, `invertTrend` (going
down is good), `trend: number[]`, `icon`, `loading`.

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

Inputs: `open` (model), `title`, `subtitle`, `ariaLabel`, `position`
(`'right' | 'left' | 'bottom'`), `size`, `modal`, `closeOnEscape`,
`closeOnBackdrop`, `showClose`. Slots: `[drawer-header]`, default, `[drawer-footer]`.
Outputs: `opened`, `closed`.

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

Inputs: `open` (model), `title`, `ariaLabel`, `position`
(`'bottom-start' | 'bottom' | 'bottom-end' | 'top-start' | 'top' | 'top-end'`),
`width`, `disabled`. Output: `closed`.

### Accordion (`shk-accordion`, `shk-accordion-item`) — `shirkasoft-ui-components/accordion`

```html
<shk-accordion [(value)]="open" [multiple]="true">
  <shk-accordion-item value="billing" header="Billing">…</shk-accordion-item>
  <shk-accordion-item value="shipping" header="Shipping">…</shk-accordion-item>
</shk-accordion>
<shk-accordion-item header="More details" [(open)]="details">…</shk-accordion-item>
```

Accordion: `value` (model, open item values), `multiple`, `flush`. Item:
`value`, `header` (or `[accordion-header]` slot), `disabled`, `headingLevel`,
`open` (model, without a parent accordion). Arrow keys, Home and End move
between headers.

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

`TreeNode`: `{ key, label, icon?, children?, leaf?, disabled?, selectable?, data? }`
(`leaf: false` without `children` loads them with `loadChildren(node)`).
Tree inputs: `nodes`, `selectionMode` (`'none' | 'single' | 'checkbox'`), `value`
(model: key or keys), `expandedKeys` (model), `filter`, `loadChildren`,
`ariaLabel`, `showIcons`, `indent`, `emptyMessage`. Outputs: `nodeSelect`,
`nodeExpand`, `nodeCollapse`. TreeSelect adds the form inputs (`label`, `hint`,
`placeholder`, `required`, `errorMessages`…), `multiple`, `filter` (search box)
and `maxLabels`.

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

Inputs: `value` (model), `defaultCountry`, `countries`, `preferredCountries`,
`placeholder`, `locale`, plus the form inputs. Also exported: `PHONE_COUNTRIES`,
`parsePhone()`, `countryFlag()`.

### OtpInput (`shk-otp-input`) — `shirkasoft-ui-components/otp-input`

One-time code in separate boxes. Typing moves forward, Backspace back,
pasting fills every box; the first box has `autocomplete="one-time-code"`.

```html
<shk-otp-input label="Verification code" [length]="6" [separatorAfter]="3" (completed)="verify($event)" [(value)]="code" />
```

Inputs: `value` (model, string), `length`, `mode` (`'numeric' | 'alphanumeric'`),
`mask`, `separatorAfter`, plus the form inputs. Output: `completed`.

### TagsInput (`shk-tags-input`) — `shirkasoft-ui-components/tags-input`

List of short texts typed as chips (`string[]`). Enter, comma or Tab add the
text; Backspace on an empty input removes the last chip; pasting a list adds
every item; `suggestions` shows matches while typing.

```html
<shk-tags-input label="Labels" [suggestions]="known" [maxTags]="5" [formField]="f.labels" />
```

Inputs: `value` (model), `placeholder`, `suggestions`, `maxTags` (`max` is
reserved by Signal Forms), `allowDuplicates`, `separators`, `validate`, plus
the form inputs.

### CommandPalette (`shk-command-palette`) — `shirkasoft-ui-components/command-palette`

Searchable list of pages and actions opened with Ctrl+K (⌘K on Apple). Put it
once in the app shell; features add their commands while they are active.

```html
<shk-command-palette [commands]="navigation" />
```

```typescript
const unregister = inject(ShkCommandPaletteService).register([
  { id: 'new-invoice', label: 'New invoice', group: 'Invoices', action: () => this.create() },
]);
inject(DestroyRef).onDestroy(unregister);
```

`ShkCommand`: `{ id, label, group?, description?, icon?, keywords?, shortcut?, disabled?, route?, action? }`.
Inputs: `commands`, `hotkey` (default `'mod+k'`), `placeholder`, `emptyMessage`,
`limit`. Service: `register()`, `open()`, `close()`, `toggle()`, `isOpen`.

> Texts of the new components (close buttons, "+N more", country, OTP boxes…)
> use the label keys `common.close`, `common.remove`, `avatar.more`,
> `statCard.*`, `treeSelect.*`, `phone.*`, `otp.digit`, `tags.add` and
> `commandPalette.*`; translate them with Transloco or `withLabels()`.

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
