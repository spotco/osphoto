#!/bin/sh
set -eu
cd "$(dirname "$0")"

PORT="${1:-${OSPHOTO_PORT:-8766}}"
BIND="${OSPHOTO_BIND:-127.0.0.1}"

if command -v python3 >/dev/null 2>&1; then
  exec python3 -B serve.py --port "${PORT}" --bind "${BIND}"
elif command -v python >/dev/null 2>&1; then
  exec python -B serve.py --port "${PORT}" --bind "${BIND}"
else
  echo "ERROR: python3 or python not found on PATH." >&2
  exit 1
fi
