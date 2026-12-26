#!/usr/bin/env bash
# V49 builder E — RE-MAKES public/tex/e50_boothplate.jpg: the picture on the stadium's giant screen that the camera flies into = the booth's own first frame (window start + 1), seen a little
# wider. Run it from the film folder after ANY change to the booth's set, light or first camera, or to its window:   bash scratchpad/e50_plate.sh
export REMOTION_CHROME=${REMOTION_CHROME:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell} CHROME_BIN="$PWD/scratchpad/chrome-proxy.sh"
[ -d /dev/shm/tmp49 ] && export TMPDIR=/dev/shm/tmp49 PATH=/home/user/ffbin:$PATH
run() { node scratchpad/e50_plate.mjs && python3 - <<'P'
from PIL import Image
X, Y = [0, 1052, 2104], [0, 307]; im = Image.new("RGB", (3184, 2227))
for i in range(6): im.paste(Image.open(f"out/plate/t{i}.png").convert("RGB"), (X[i % 3], Y[i // 3]))
im.save("public/tex/e50_boothplate.jpg", quality=84, subsampling=0); print("plate", im.size)
P
}
Q=/dev/shm/m49/queue
if [ -d $Q ]; then T="$(date +%s%N)_$$"; : > "$Q/$T"; trap 'rm -f "$Q/$T"' EXIT   # this machine's shared two-slot queue, when it is there
  while :; do n=0; for t in $(ls "$Q" | sort -n); do p=${t#*_}; kill -0 "$p" 2>/dev/null || continue; [ "$t" = "$T" ] && break; n=$((n+1)); done
    if [ $n -lt 2 ]; then for s in 1 2; do exec 9>/dev/shm/m49/slot$s.lock; if flock -n 9; then rm -f "$Q/$T"; run 9>&-; r=$?; flock -u 9; exit $r; fi; exec 9>&-; done; fi; sleep 1.5; done
else run; fi
