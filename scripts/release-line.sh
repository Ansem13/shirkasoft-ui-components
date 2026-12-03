#!/usr/bin/env bash
# Release lines: each supported Angular major has its own branch, npm major,
# npm dist-tag and documentation path. Sourced by the release scripts.
#
#   branch  npm major  Angular  dist-tags          showcase path
#   main    2.x        22       latest + ng22      /
#   1.x     1.x        21       ng21               /v1/
#
# Sets: LINE_BRANCH LINE_MAJOR LINE_ANGULAR LINE_DIST_TAG LINE_EXTRA_TAG LINE_DOCS_DIR LINE_BASE_HREF
# CI can set RELEASE_BRANCH (tag builds run on a detached HEAD).

LINE_BRANCH="${RELEASE_BRANCH:-$(git rev-parse --abbrev-ref HEAD)}"

case "$LINE_BRANCH" in
  main)
    LINE_MAJOR=2
    LINE_ANGULAR=22
    LINE_DIST_TAG=latest
    LINE_EXTRA_TAG=ng22
    LINE_DOCS_DIR=""
    LINE_BASE_HREF="/"
    ;;
  1.x)
    LINE_MAJOR=1
    LINE_ANGULAR=21
    LINE_DIST_TAG=ng21
    LINE_EXTRA_TAG=""
    LINE_DOCS_DIR="v1"
    LINE_BASE_HREF="/v1/"
    ;;
  *)
    echo "❌ Releases are made from 'main' (2.x, Angular 22) or '1.x' (1.x, Angular 21), not '$LINE_BRANCH'." >&2
    exit 1
    ;;
esac

# Fails unless the given version belongs to this branch's npm major.
require_line_version() {
  local version="$1"
  if [ "${version%%.*}" != "$LINE_MAJOR" ]; then
    echo "❌ Version $version does not belong to branch '$LINE_BRANCH' (${LINE_MAJOR}.x, Angular $LINE_ANGULAR)." >&2
    exit 1
  fi
}
