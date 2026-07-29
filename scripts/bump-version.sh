#!/usr/bin/env bash
set -e

bump_type="${1:-patch}"

npm version "$bump_type" --no-git-tag-version

root_ver=$(node -p "require('./package.json').version")

node -e "
const v = require('./package.json').version;
const p = require('./projects/ui-components/package.json');
p.version = v;
require('fs').writeFileSync('./projects/ui-components/package.json', JSON.stringify(p, null, 2) + '\n');
"

git add -A
git commit -m "chore: bump to v${root_ver}"
git tag "v${root_ver}"

echo "Bumped to v${root_ver}"
