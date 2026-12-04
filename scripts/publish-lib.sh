#!/bin/bash
# Builds and publishes the library with the dist-tag of the current release line:
#   main → `latest` (+ `ng22`)      1.x → `ng21` (never `latest`)
set -e

source "$(dirname "$0")/release-line.sh"

VERSION=$(node -p "require('./projects/ui-components/package.json').version")
require_line_version "$VERSION"

echo "Compilando v$VERSION (Angular $LINE_ANGULAR)..."
npx ng build ui-components

cd dist/ui-components

# Copiar README para que npm lo muestre
cp ../../README.md .

echo "Publicando v$VERSION en npm con el tag '$LINE_DIST_TAG'..."
npm publish --access public --tag "$LINE_DIST_TAG"

if [ -n "$LINE_EXTRA_TAG" ]; then
  npm dist-tag add "shirkasoft-ui-components@$VERSION" "$LINE_EXTRA_TAG"
fi

cd ../..
echo "✅ Publicado v$VERSION en npm (tags: $LINE_DIST_TAG${LINE_EXTRA_TAG:+, $LINE_EXTRA_TAG})"
