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
}

export const SHOWCASE_VERSIONS: readonly ShowcaseVersion[] = [
  { id: 'v2', label: 'v2.x', angular: 'Angular 22', path: '/' },
  { id: 'v1', label: 'v1.x', angular: 'Angular 21', path: '/v1/' },
];

/** Release line of the site built from this branch. */
export const CURRENT_VERSION_ID = 'v1';
