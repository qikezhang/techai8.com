#!/bin/bash
set -euo pipefail

usage() {
  printf 'Usage: %s build OUTPUT_DIR | http [HTTPS_ORIGIN]\n' "$0" >&2
  exit 2
}

mode=${1:-}
case "$mode" in
  build)
    [ "$#" -eq 2 ] && [ -n "$2" ] || usage
    repo_root="$(cd -- "$(dirname -- "$0")/.." && pwd -P)"
    output_dir=$2
    ;;
  http)
    [ "$#" -le 2 ] || usage
    origin=${2:-https://techai8.com}
    [[ "$origin" =~ ^https://[^/?#@[:space:]]+/?$ ]] || usage
    origin=${origin%/}
    ;;
  *) usage ;;
esac

failed=0
for page in channel3/index.html channel3/privacy/index.html; do
  if [ "$mode" = build ]; then
    source_file="static/$page"
    output_file="$output_dir/$page"
    if ! git -C "$repo_root" ls-files --error-unmatch -- "$source_file" >/dev/null 2>&1; then
      printf 'Channel3 GDrive source is untracked: %s\n' "$source_file" >&2
      failed=1
    elif [ ! -f "$output_file" ] || [ ! -s "$output_file" ]; then
      printf 'Channel3 GDrive build output is missing or empty: %s\n' "$output_file" >&2
      failed=1
    elif ! cmp -s "$repo_root/$source_file" "$output_file"; then
      printf 'Channel3 GDrive build output differs from source: %s\n' "$output_file" >&2
      failed=1
    else
      printf 'Channel3 GDrive build output verified: %s\n' "$output_file"
    fi
  else
    url="$origin/${page%index.html}"
    if ! status="$(curl --disable --silent --show-error --max-time 15 --output /dev/null --write-out '%{http_code}' "$url")"; then
      printf 'Channel3 GDrive request failed: %s\n' "$url" >&2
      failed=1
    elif [ "$status" != 200 ]; then
      printf 'Channel3 GDrive expected HTTP 200, received %s: %s\n' "$status" "$url" >&2
      failed=1
    else
      printf 'HTTP 200 %s\n' "$url"
    fi
  fi
done

exit "$failed"
