#!/bin/bash
set -euo pipefail
cd -- "$(dirname -- "$0")/.."
mkdir -p .worldview-work
artifact="$(mktemp -d "$PWD/.worldview-work/studio-pg.XXXXXX")"
postgres_bin="${PG_BIN:-$(pg_config --bindir)}"
"$postgres_bin/initdb" -D "$artifact/data" --auth-local=trust --no-locale -E UTF8 >"$artifact/initdb.log" 2>&1
trap '"$postgres_bin/pg_ctl" -D "$artifact/data" -m fast -w stop >/dev/null' EXIT
"$postgres_bin/pg_ctl" -D "$artifact/data" -l "$artifact/postgres.log" -o "-k $artifact -c listen_addresses=''" -w start >/dev/null
export PGHOST="$artifact"
export PGDATABASE=postgres
export PGPORT=5432
"$postgres_bin/psql" -Xq -v ON_ERROR_STOP=1 -f tests/creator-studio/bootstrap.sql
for migration in supabase/migrations/*.sql; do
  "$postgres_bin/psql" -Xq -v ON_ERROR_STOP=1 -f "$migration"
done
python3 tests/creator-studio/operations.py "$postgres_bin/psql"
