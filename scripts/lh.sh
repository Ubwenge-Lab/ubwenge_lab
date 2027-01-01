#!/usr/bin/env bash
# usage: scripts/lh.sh <url> <outfile.json> [desktop]   (mobile emulation + slow 4G by default)
export TMPDIR=/tmp
export CHROME_PATH=${CHROME_PATH:-/usr/bin/google-chrome}
extra=""; [ "$3" = "desktop" ] && extra="--preset=desktop"
npx lighthouse "$1" $extra --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$2" --quiet >/dev/null 2>&1
node -e "
const r=require('$2');const c=r.categories;const a=r.audits;
console.log(Object.entries(c).map(([k,v])=>k+':'+Math.round(v.score*100)).join(' '), '| FCP',a['first-contentful-paint'].displayValue,'LCP',a['largest-contentful-paint'].displayValue,'TBT',a['total-blocking-time'].displayValue,'CLS',a['cumulative-layout-shift'].displayValue)"
