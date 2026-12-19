#!/usr/bin/env bash
# builder D: stills through the shared two-slot queue, with retries for the font-gate stall
cd "$(dirname "$0")/.."
D=$1; P=$2; S=$3; shift 3; mkdir -p "$D"
for pass in 1 2 3 4; do
  miss=(); for f in "$@"; do [ -s "$D/f$f.png" ] || miss+=("$f"); done
  [ ${#miss[@]} -eq 0 ] && { echo "all done (pass $pass)"; exit 0; }
  echo "pass $pass: ${miss[*]}"
  STILL_OUT=$D PORT_STILL=$P /home/user/mirrors45/stq.sh --scale "$S" "${miss[@]}" >> "$D/log_retry.txt" 2>&1
done
miss=(); for f in "$@"; do [ -s "$D/f$f.png" ] || miss+=("$f"); done; echo "STILL MISSING: ${miss[*]}"
