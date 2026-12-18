# Security Policy

## Supported versions

Shirkasoft UI Components is maintained per Angular major. Security fixes are
released for the lines below.

| Version line | Angular | Support                                               |
| ------------ | ------- | ----------------------------------------------------- |
| `2.x`        | 22      | Supported (active development)                        |
| `1.x`        | 21      | Supported until Angular 21 reaches end of support     |
| `< 1.4.0`    | —       | Unsupported                                           |

Please upgrade to the latest release of a supported line before reporting an
issue.

## Reporting a vulnerability

**Do not open a public GitHub issue, discussion or pull request for security
problems.** Public disclosure before a fix is released puts users at risk.

Preferred method: open a private [GitHub Security Advisory](https://github.com/Ansem13/shirkasoft-ui-components/security/advisories/new).

If you cannot use GitHub Security Advisories, email **robertov4599@gmail.com**
with the subject `Security report: shirkasoft-ui-components`.

Please include:

- Affected package version(s) and Angular version
- A description of the vulnerability and its impact
- Steps to reproduce or a minimal proof of concept
- Any known mitigations or workarounds

## What to expect

The maintainers aim to:

- Acknowledge receipt within **3 business days**
- Provide an initial assessment and remediation plan within **10 business days**
- Notify you before public disclosure once a fix is available

Timelines are best-effort for a community-maintained project. We will credit
reporters in the advisory unless you prefer to remain anonymous.

## Scope

In scope:

- Source code and templates in `projects/ui-components`
- The published `shirkasoft-ui-components` npm package
- Build and publishing scripts in this repository

Out of scope:

- Vulnerabilities in Angular, Transloco, Lucide or other third-party packages
  (report them upstream)
- Issues in consumer applications or custom themes/configuration not shipped by
  this library
- Reports requiring unlikely user interaction or already-public issues
