#!/bin/bash
set -e
cd "$(dirname "$0")/src"
{ echo "const FONT_AR='data:font/woff2;base64,$(base64 -w0 ../ar.woff2)',FONT_LA='data:font/woff2;base64,$(base64 -w0 ../la.woff2)';"; } > /tmp/font.js
sed '1d' d1.js > /tmp/d1b.js
{ echo "(()=>{'use strict';"; cat /tmp/font.js /tmp/d1b.js d2.js d3.js d4.js d5.js d6.js d7.js d8.js d9.js; echo '})();'; } > /tmp/dent.js
node --check /tmp/dent.js
OUT=${1:-/home/claude/dent/www-dental}; mkdir -p $OUT
{ cat d0.html /tmp/dent.js; echo '</script></body></html>'; } > $OUT/index.html
ls -la $OUT/index.html
