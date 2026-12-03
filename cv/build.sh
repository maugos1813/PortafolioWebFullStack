#!/bin/sh
# Genera los PDF del CV a partir de cv.es.html y cv.en.html (Chrome sin ventana).
# Uso: sh cv/build.sh   → public/cv/Mauro-Agostinelli-CV-ES.pdf y -EN.pdf
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p ../public/cv
for lang in es en; do
  out="../public/cv/Mauro-Agostinelli-CV-$(echo $lang | tr a-z A-Z).pdf"
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=5000 \
    --print-to-pdf="$out" "file://$PWD/cv.$lang.html" 2>/dev/null
  echo "$out"
done
