#!/usr/bin/env bash
# Export the Expo web build and screenshot routes with Windows Chrome (WSL). Needs a static server on :8090 serving client/dist.
# Usage: tools/app-shot.sh [--no-build] "name width height /route" ...
set -uo pipefail
cd "$(dirname "$0")/.."
CH="/mnt/c/Program Files/Google/Chrome/Application/chrome.exe"
[ "${1:-}" = "--no-build" ] && shift || (cd client && timeout 580 npx expo export -p web --no-minify >/dev/null 2>&1 || echo "export failed")
for x in "$@"; do set -- $x
  timeout 60 "$CH" --headless=new --disable-gpu --enable-logging=stderr --v=0 --hide-scrollbars --virtual-time-budget=8000 \
    --user-data-dir="C:\\Temp\\trq-$1-$RANDOM" --window-size="$2,$3" \
    --screenshot="C:\\Users\\santi\\Downloads\\ideas-jovenes-cv\\.shots\\app-$1.png" "http://localhost:8090$4" 2>&1 | grep CONSOLE | cut -c40-300 | head -3
done
