#!/bin/bash
# sync the hook's files to the test mirror A and draw stills in two processes: h48_st.sh sheet.png scale frames…
cd "/home/user/bankers/Bankers/Videos/Video 48 — Christmas Cost"; M=/dev/shm/m48/A; O=$1; S=$2; shift 2
cp src/w3d/h48_* src/w3d/a48_* src/w3d/xm_hook.tsx src/w3d/xm_depart.tsx $M/src/w3d/; cd $M; A=("$@"); H=$(( (${#A[@]}+1)/2 ))
(STILL_OUT=out/s PORT_STILL=5981 /dev/shm/m48/stq.sh --scale $S "${A[@]:0:$H}" > /dev/shm/m48/A1.log 2>&1) & 
[ ${#A[@]} -gt 1 ] && (STILL_OUT=out/s PORT_STILL=5982 /dev/shm/m48/stq.sh --scale $S "${A[@]:$H}" > /dev/shm/m48/A2.log 2>&1) &
wait; grep -hiE "error|cannot" /dev/shm/m48/A1.log /dev/shm/m48/A2.log | head -5
python3 - "$O" "${A[@]}" <<'P'
import sys
from PIL import Image
o=sys.argv[1]; F=sys.argv[2:]; ims=[Image.open(f"out/s/f{f}.png").convert("RGB") for f in F]; W=360 if len(ims)>3 else ims[0].size[0]; ims=[m.resize((W,W*16//9)) for m in ims]; c=min(6,len(ims)); r=(len(ims)+c-1)//c; s=Image.new("RGB",(W*c,W*16//9*r)); [s.paste(m,((i%c)*W,(i//c)*W*16//9)) for i,m in enumerate(ims)]; s.save(o); print(s.size)
P
