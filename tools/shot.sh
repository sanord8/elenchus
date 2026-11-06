#!/usr/bin/env bash
# Screenshot a page state with Windows Chrome from WSL. Usage: tools/shot.sh <name> <width> <height> "<query+hash>"
# Example: tools/shot.sh card 1280 2000 "?lang=es&q=gender-identity"
set -euo pipefail
CHROME="/mnt/c/Program Files/Google/Chrome/Application/chrome.exe"
ROOT_WIN='C:\Users\santi\Downloads\ideas-jovenes-cv'
URL="file:///C:/Users/santi/Downloads/ideas-jovenes-cv/legacy/index.html$4"
mkdir -p "$(dirname "$0")/../.shots"
timeout 90 "$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --user-data-dir="C:\\Temp\\trq-$1-$RANDOM" --window-size="$2,$3" \
  --screenshot="$ROOT_WIN\\.shots\\$1.png" "$URL" 2>&1 | tail -1
