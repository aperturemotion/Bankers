#!/bin/bash
# V49 builder E: like stq.sh, for the booth alone: OUTD=out/d SCALE=0.4 bash scratchpad/e50_dbg.sh 1100 1100:x,y,z,tx,ty,tz,fov …
export TMPDIR=/dev/shm/tmp49 PATH=/home/user/ffbin:$PATH REMOTION_CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell CHROME_BIN="$PWD/scratchpad/chrome-proxy.sh"
Q=/dev/shm/m49/queue; mkdir -p $Q; opts=(); fr=(); while [ $# -gt 0 ]; do case "$1" in --*) opts+=("$1" "$2"); shift 2;; *) fr+=("$1"); shift;; esac; done
rc=0; i=0
while [ $i -lt ${#fr[@]} ] || { [ ${#fr[@]} -eq 0 ] && [ $i -eq 0 ]; }; do
  part=("${fr[@]:$i:24}"); i=$((i+24)); T="$(date +%s%N)_$$"; : > "$Q/$T"; trap 'rm -f "$Q/$T"' EXIT
  while :; do
    n=0; for t in $(ls "$Q" | sort -n); do p=${t#*_}; kill -0 "$p" 2>/dev/null || { rm -f "$Q/$t"; continue; }; [ "$t" = "$T" ] && break; n=$((n+1)); done
    if [ $n -lt 2 ]; then for s in 1 2; do exec 9>/dev/shm/m49/slot$s.lock; if flock -n 9; then rm -f "$Q/$T"; node scratchpad/e50_dbg.mjs "$OUTD" "$SCALE" "${part[@]}" 9>&-; r=$?; [ $r -ne 0 ] && rc=$r; flock -u 9; exec 9>&-; break 2; fi; exec 9>&-; done; fi
    sleep 1.$((RANDOM%9))
  done
done; exit $rc
