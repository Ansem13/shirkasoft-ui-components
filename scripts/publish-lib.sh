#!/bin/bash
set -e

VERSION=$(node -p "require('./projects/ui-components/package.json').version")

echo "Compilando v$VERSION..."
ng build ui-components

cd dist/ui-components

echo "Publicando v$VERSION en npm..."
npm publish --access public

cd ../..
echo "✅ Publicado v$VERSION en npm"
