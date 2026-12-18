# Contributing to Shirkasoft UI Components

Thanks for taking the time to contribute! This document explains how to set up
the project, make changes, and submit them for review.

## Code of Conduct

By participating in this project you agree to follow our
[Code of Conduct](./CODE_OF_CONDUCT.md). Please report unacceptable behavior to
robertov4599@gmail.com.

## Language

All documentation, component copy, public API names, code comments, commit
messages, and pull request descriptions must be written in English.

## Requirements

- **Node.js 24** (the version used by CI)
- **pnpm 12.25.1** (declared in `packageManager`, enabled through Corepack)
- **Angular 22** for the `main` (2.x) branch

```bash
corepack enable
pnpm install --frozen-lockfile
```

## Project structure

| Path                          | Purpose                                                              |
| ----------------------------- | -------------------------------------------------------------------- |
| `projects/ui-components/`     | Library source, one folder per component or secondary entry point.   |
| `projects/ui-components/config/` | Configuration registry, formatting helpers and label service.   |
| `projects/ui-components/src/` | Design tokens (`tokens.css`), generated baseline and theme packs.    |
| `projects/showcase/`          | Demo app and documentation site.                                     |
| `scripts/`                    | Build, measurement, deployment and release helpers.                  |
| `PERFORMANCE.md`              | Bundle-size methodology and results.                                 |

## Development workflow

```bash
# Serve the showcase with live reload (compiles the library from source)
pnpm serve

# Build the library
pnpm build

# Build the production showcase (requires a prior library build)
pnpm build:showcase

# Run the library test suite once
pnpm exec ng test ui-components --watch=false

# Regenerate the plain-CSS baseline after changing component templates
pnpm build:baseline

# Regenerate icon data after adding or updating Lucide icons
pnpm build:icons
```

`pnpm serve` resolves the library directly from `projects/ui-components`, so
you do not need `pnpm build` or `pnpm watch` while developing. Production
showcase builds still use the packaged output in `dist/`, so run `pnpm build`
before `pnpm build:showcase`.

### Before opening a pull request

Run the relevant checks locally:

```bash
pnpm exec ng test ui-components --watch=false
pnpm build
pnpm build:showcase
```

If you changed template classes, run `pnpm build:baseline` and include the
regenerated file. If you changed documentation or code formatting, apply
Prettier with `pnpm exec prettier --write <files>` following `.prettierrc`.

## Coding guidelines

- **Standalone components** with `ChangeDetectionStrategy.OnPush` and Angular
  signal APIs (`input`, `output`, `model`, `computed`, `effect`).
- **Styles**: use the existing `--shk-*` CSS custom properties and the
  hand-written `_shk-*` utility classes. The library does not depend on
  Tailwind at runtime; regenerate `baseline.css` when templates change.
- **Forms compatibility**: components must keep working with reactive forms
  (`[control]`, `formControlName`), Signal Forms (`[formField]`) and plain
  signal/two-way bindings where supported. Do not add `[required]` bindings next
  to `[formField]` (Angular raises `NG8022`); use the `required()` schema rule.
- **Localization**: component text must go through Transloco with the `ui.*`
  keys and English fallbacks. Inputs remain optional overrides.
- **Tokens and themes**: add new visual settings as `--shk-*` variables in
  `projects/ui-components/src/tokens.css` and document them in the README.
- **Tests**: add Vitest specs next to the component (`*.spec.ts`). Components
  that use translations need `provideTransloco` with a fake loader in tests.
- **API stability**: keep changes backwards compatible within a major line. If
  a breaking change is unavoidable, discuss it in an issue first.

## Branches and releases

The repository maintains one line per supported Angular major:

| Branch | npm line | Angular | Support                                  |
| ------ | -------- | ------- | ---------------------------------------- |
| `main` | `2.x`    | 22      | Active development                       |
| `1.x`  | `1.x`    | 21      | Until Angular 21 reaches end of support  |

When a fix applies to both lines, land it on `main` and cherry-pick it onto
`1.x` (or the other way around). Maintainers handle releases with
`pnpm version:patch` / `pnpm version:minor`, which update both `package.json`
files, write the CHANGELOG entry and create a local tag. Do not bump versions
or edit lockfiles in regular feature or fix pull requests.

## Commit and pull request conventions

Use clear, conventional commit subjects such as:

- `feat(select): add searchable multiple mode`
- `fix(price-input): keep Signal Forms initial value`
- `docs: add community health files`
- `test(date-picker): cover range selection`

Pull requests should:

1. Link the related issue (if any) and describe the problem being solved.
2. Keep the change focused; split unrelated refactors into separate PRs.
3. Include tests for new behavior or bug fixes.
4. Mention visual changes and attach screenshots or recordings when relevant.
5. Pass the test suite and build checks.

## Reporting bugs and requesting features

Use the GitHub issue templates in `.github/ISSUE_TEMPLATE/`. Include the
library version, Angular version, binding mode and a minimal reproduction so
maintainers can reproduce quickly. Do not use public issues for security
problems; follow [SECURITY.md](./SECURITY.md) instead.
