#!/usr/bin/env bash
# stills with a retry: the font gate can time out when fonts.gstatic.com stalls; missing frames are tried again (up to 4 passes)
#   scratchpad/stills_retry.sh <outdir> <port> <scale> f1 f2 …
cd "$(dirname "$0")/.."
D=$1; P=$2; S=$3; shift 3; mkdir -p "$D"
for pass in 1 2 3 4; do
  miss=(); for f in "$@"; do [ -s "$D/f$f.png" ] || miss+=("$f"); done
  [ ${#miss[@]} -eq 0 ] && { echo "all done (pass $pass)"; exit 0; }
  echo "pass $pass: ${miss[*]}"
  STILL_OUT=$D PORT_STILL=$P node scratchpad/still38.mjs --scale "$S" "${miss[@]}" >> "$D/log_retry.txt" 2>&1
done
miss=(); for f in "$@"; do [ -s "$D/f$f.png" ] || miss+=("$f"); done; echo "STILL MISSING: ${miss[*]}"
