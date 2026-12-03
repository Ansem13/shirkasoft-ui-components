#!/usr/bin/env bash
# Bumps the version of the current release line, commits and creates the git tag.
#   pnpm version:patch | version:minor
# The major is fixed per branch (main = 2.x / Angular 22, 1.x = 1.x / Angular 21).
set -e

bump_type="${1:-patch}"
source "$(dirname "$0")/release-line.sh"

if [ "$bump_type" = "major" ]; then
  echo "❌ The major version is fixed per branch: '$LINE_BRANCH' is ${LINE_MAJOR}.x (Angular $LINE_ANGULAR)." >&2
  echo "   A new Angular major gets its own branch and line." >&2
  exit 1
fi

require_line_version "$(node -p "require('./package.json').version")"

npm version "$bump_type" --no-git-tag-version

root_ver=$(node -p "require('./package.json').version")
require_line_version "$root_ver"

node -e "
const v = require('./package.json').version;
const p = require('./projects/ui-components/package.json');
p.version = v;
require('fs').writeFileSync('./projects/ui-components/package.json', JSON.stringify(p, null, 2) + '\n');
"

git add -A
git commit -m "chore: bump to v${root_ver}"
git tag -a "v${root_ver}" -m "v${root_ver} (Angular ${LINE_ANGULAR})"

echo "Bumped to v${root_ver} on '$LINE_BRANCH' (Angular ${LINE_ANGULAR})."
echo "Push with: git push origin $LINE_BRANCH --follow-tags"
