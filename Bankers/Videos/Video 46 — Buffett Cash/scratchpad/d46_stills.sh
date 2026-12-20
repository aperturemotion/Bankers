#!/usr/bin/env bash
# builder D: queued stills (stq.sh) with retry for the font-gate stall. d46_stills.sh <outdir> <scale> f1 f2 …
cd "$(dirname "$0")/.."
D=$1; S=$2; shift 2; mkdir -p "$D"
for pass in 1 2 3; do
  miss=(); for f in "$@"; do [ -s "$D/f$f.png" ] || miss+=("$f"); done
  [ ${#miss[@]} -eq 0 ] && { echo "all done (pass $pass)"; exit 0; }
  echo "pass $pass: ${miss[*]}"
  STILL_OUT=$D PORT_STILL=5982 /home/user/mirrors45/stq.sh --scale "$S" "${miss[@]}" >> "$D/log.txt" 2>&1
done
