#!/bin/bash
set -euo pipefail

cd -- "$(dirname -- "$0")"
destination=${1:-public}
if [ "$#" -gt 0 ]; then
  shift
fi

if [[ "${CF_PAGES:-}" == "1" && "${CF_PAGES_BRANCH:-}" != "main" ]]; then
  set -- --environment preview "$@"
fi
if [[ ! -f node_modules/.package-lock.json || package-lock.json -nt node_modules/.package-lock.json ]]; then
  npm ci --ignore-scripts --no-audit --no-fund
fi
hugo "$@" --destination "$destination"
if [[ "${HUGO_ENVIRONMENT:-}" == "preview" || " $* " == *" --environment preview "* ]]; then
  printf '\n/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n' >> "$destination/_headers"
fi
./scripts/check-channel3.sh build "$destination"
printf 'Hugo 构建和 Channel3 GDrive 校验通过，产物目录为 %s。\n' "$destination"
