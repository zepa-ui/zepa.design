#!/usr/bin/env bash
# Manual Neon backup to ./backups (gitignored). Run before every schema change:
#   npm run db:backup
#
# Needs pg_dump 17+ (macOS: `brew install postgresql@17`) and the DIRECT
# (unpooled) Neon connection string in .env.local as DATABASE_URL_UNPOOLED.
# pg_dump does not work through the "-pooler" host that the app uses.
set -euo pipefail

# Homebrew's postgresql@NN is keg-only (not on PATH); find it if needed.
if ! command -v pg_dump > /dev/null; then
  for dir in /opt/homebrew/opt/postgresql@*/bin /usr/local/opt/postgresql@*/bin; do
    [ -x "$dir/pg_dump" ] && PATH="$dir:$PATH"
  done
fi
command -v pg_dump > /dev/null || { echo "pg_dump not found. Run: brew install postgresql@17" >&2; exit 1; }

if [ -z "${DATABASE_URL_UNPOOLED:-}" ] && [ -f .env.local ]; then
  DATABASE_URL_UNPOOLED="$(grep -E '^DATABASE_URL_UNPOOLED=' .env.local | head -1 | cut -d= -f2- | sed -E "s/^['\"]//; s/['\"]$//")"
fi

if [ -z "${DATABASE_URL_UNPOOLED:-}" ]; then
  echo "DATABASE_URL_UNPOOLED is not set. Copy the direct (not -pooler) connection string from Neon into .env.local." >&2
  exit 1
fi

case "$DATABASE_URL_UNPOOLED" in
  *-pooler*) echo "That is the pooled string. Use the direct one (no -pooler in the host)." >&2; exit 1 ;;
esac

mkdir -p backups
chmod 700 backups
out="backups/zepa-$(date -u +%Y%m%d-%H%M%S).dump"

# custom format = compressed, and restorable table by table with pg_restore
pg_dump --format=custom --no-owner --no-privileges --dbname="$DATABASE_URL_UNPOOLED" --file="$out"
chmod 600 "$out"

# prove the file is readable before calling it a backup
pg_restore --list "$out" > /dev/null

echo "Backup written: $out ($(du -h "$out" | cut -f1))"
echo "Restore into an EMPTY Neon branch: pg_restore --no-owner --dbname=\"<branch direct url>\" \"$out\""
