#!/usr/bin/env bash
# Builds the showcase of the current release line and deploys it to its folder
# of the gh-pages branch, keeping the other line's site and the CNAME:
#   main → /     (2.x, Angular 22)        1.x → /v1/  (1.x, Angular 21)
#
# Usage: scripts/deploy-showcase.sh          # build + commit to gh-pages locally
#        scripts/deploy-showcase.sh --push   # … and push it
set -euo pipefail

source "$(dirname "$0")/release-line.sh"

if [ -z "${CI:-}" ] && [ -n "$(git status --porcelain)" ]; then
  echo "❌ Commit or stash your changes first: the deployed site must match a commit." >&2
  exit 1
fi

sha=$(git rev-parse --short HEAD)
echo "Building the $LINE_BRANCH showcase (Angular $LINE_ANGULAR) for $LINE_BASE_HREF ..."
pnpm build
npx ng build showcase --configuration production --base-href "$LINE_BASE_HREF"
out="$PWD/dist/showcase/browser"

git fetch origin gh-pages
worktree=$(mktemp -d)
git worktree add --detach "$worktree" origin/gh-pages >/dev/null
trap 'git worktree remove --force "$worktree" >/dev/null 2>&1 || true' EXIT

if [ -z "$LINE_DOCS_DIR" ]; then
  # Root site: replace everything except the other lines' folders and Pages files.
  find "$worktree" -mindepth 1 -maxdepth 1 \
    ! -name .git ! -name CNAME ! -name .nojekyll ! -name 'v[0-9]*' \
    -exec rm -rf {} +
  cp -r "$out"/. "$worktree"/
else
  rm -rf "${worktree:?}/$LINE_DOCS_DIR"
  mkdir -p "$worktree/$LINE_DOCS_DIR"
  cp -r "$out"/. "$worktree/$LINE_DOCS_DIR"/
fi

# Deep links (e.g. /v1/table) fall back to the right app, which restores the URL.
cat > "$worktree/404.html" <<'HTML'
<!doctype html>
<meta charset="utf-8">
<title>Shirkasoft UI Components</title>
<script>
  var path = location.pathname;
  var base = /^\/v\d+\//.test(path) ? path.match(/^\/v\d+\//)[0] : '/';
  location.replace(base + '?redirect=' + encodeURIComponent(path.slice(base.length) + location.search + location.hash));
</script>
HTML
touch "$worktree/.nojekyll"

git -C "$worktree" add -A
if git -C "$worktree" diff --cached --quiet; then
  echo "Nothing changed in gh-pages."
  exit 0
fi
git -C "$worktree" commit -m "deploy: ${LINE_DOCS_DIR:-root} ${LINE_BRANCH}@${sha}" >/dev/null

if [ "${1:-}" = "--push" ]; then
  git -C "$worktree" push origin HEAD:gh-pages
  echo "✅ Deployed $LINE_BRANCH@$sha to ${LINE_BASE_HREF}"
else
  # Keep the deploy commit on a local gh-pages branch so it can be reviewed/pushed later.
  git branch -f gh-pages "$(git -C "$worktree" rev-parse HEAD)" >/dev/null
  echo "✅ Built and committed to the local 'gh-pages' branch. Publish it with:"
  echo "   git push origin gh-pages"
fi
