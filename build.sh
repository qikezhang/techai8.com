#!/bin/bash
set -euo pipefail

cd -- "$(dirname -- "$0")"
destination=${1:-public}
if [ "$#" -gt 0 ]; then
  shift
fi

hugo "$@" --destination "$destination"
./scripts/check-channel3.sh build "$destination"
printf 'Hugo 构建和 Channel3 GDrive 校验通过，产物目录为 %s。\n' "$destination"
