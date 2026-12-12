#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${1:-8080}"

echo "Starting Warsaw -> London Road Trip Atlas at http://localhost:${PORT}"
echo "Press Ctrl+C to stop."
cd "$DIR"
exec python3 -m http.server "$PORT"
