#!/bin/bash
set -e

VERSION=$(node -p "require('./projects/ui-components/package.json').version")

echo "Compilando v$VERSION..."
ng build ui-components

cd dist/ui-components

rm -rf .git
git init -q
git remote add origin https://github.com/shirkasoft/ui-components.git
git add .
git commit -q -m "Release v$VERSION"
git branch -M main
git tag "v$VERSION"
git push origin HEAD:main --force
git push origin "v$VERSION" --force

cd ../..
echo "✅ Publicado v$VERSION en shirkasoft/ui-components"