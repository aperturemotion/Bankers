#!/bin/bash
# stills of the hook in one or two processes, then a contact sheet:  i48_st.sh sheet.jpg scale frames…
cd "$(dirname "$0")/.."; export TMPDIR=/dev/shm/tmp48 PATH=/home/user/ffbin:$PATH REMOTION_CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell CHROME_BIN="$PWD/scratchpad/chrome-proxy.sh"; mkdir -p $TMPDIR
O=$1; S=$2; shift 2; A=("$@"); H=$(( (${#A[@]}+1)/2 )); export STILL_OUT=/dev/shm/i48s; mkdir -p $STILL_OUT
(PORT_STILL=5981 node scratchpad/i48_still.mjs --scale $S "${A[@]:0:$H}" > /dev/shm/i48A.log 2>&1) &
[ ${#A[@]} -gt 1 ] && (sleep 8; PORT_STILL=5982 node scratchpad/i48_still.mjs --scale $S "${A[@]:$H}" > /dev/shm/i48B.log 2>&1) &
wait; grep -hiE "error|cannot|fail|warn" /dev/shm/i48A.log /dev/shm/i48B.log | sort | uniq -c | head -12
python3 - "$O" "${A[@]}" <<'P'
import sys
from PIL import Image
o=sys.argv[1]; F=sys.argv[2:]; ims=[Image.open(f"/dev/shm/i48s/f{f}.png").convert("RGB") for f in F]; W=400 if len(ims)>3 else 720; ims=[m.resize((W,W*16//9)) for m in ims]; c=min(5,len(ims)); r=(len(ims)+c-1)//c; s=Image.new("RGB",(W*c,W*16//9*r)); [s.paste(m,((i%c)*W,(i//c)*W*16//9)) for i,m in enumerate(ims)]; s.save(o,quality=92); print(s.size)
P
