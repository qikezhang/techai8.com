#!/bin/bash
set -euo pipefail

cd -- "$(dirname -- "$0")/.."
work_root="$PWD/.worldview-work"
mkdir -p "$work_root"
artifact="$(mktemp -d "$work_root/preview.XXXXXX")"

HUGO_RESOURCEDIR="$artifact/resources" ./build.sh "$artifact/site"   --environment worldview --minify --noBuildLock --cacheDir "$artifact/cache" --printPathWarnings
printf 'WORLDVIEW local preview: http://127.0.0.1:8788/\n'
exec python3 -m http.server 8788 --bind 127.0.0.1 --directory "$artifact/site"
