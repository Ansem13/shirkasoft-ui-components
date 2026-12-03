/**
 * Documentation sites, one per supported release line. Each line is built from
 * its own branch and deployed to its own path of the GitHub Pages site:
 *
 *   main → 2.x (Angular 22) → /
 *   1.x  → 1.x (Angular 21) → /v1/
 *
 * Keep this list identical on every branch; only `CURRENT_VERSION_ID` differs.
 */
export interface ShowcaseVersion {
  id: string;
  /** Release line shown in the selector. */
  label: string;
  /** Angular major it targets. */
  angular: string;
  /** Path of its site on the same host. */
  path: string;
  /**
   * Shows the launch announcement (top strip, "has arrived" section and
   * "what's new") on its home page. Only the line being launched has one.
   */
  announcements: boolean;
  /** npm dist-tag to install this line (empty = `latest`). */
  npmTag: string;
}

export const SHOWCASE_VERSIONS: readonly ShowcaseVersion[] = [
  { id: 'v2', label: 'v2.x', angular: 'Angular 22', path: '/', announcements: true, npmTag: '' },
  { id: 'v1', label: 'v1.x', angular: 'Angular 21', path: '/v1/', announcements: false, npmTag: 'ng21' },
];

/** Release line of the site built from this branch. */
export const CURRENT_VERSION_ID = 'v1';

/** The line of this site. */
export const CURRENT_VERSION: ShowcaseVersion =
  SHOWCASE_VERSIONS.find((v) => v.id === CURRENT_VERSION_ID) ?? SHOWCASE_VERSIONS[0];
