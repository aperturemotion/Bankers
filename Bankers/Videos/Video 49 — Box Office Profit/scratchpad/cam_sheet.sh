#!/usr/bin/env bash
# CAM builder: render stills (0.4) through the queue and paste them into out/s/<name>.png.  cam_sheet.sh <name> f1 f2 ...
cd /dev/shm/m47/CAM; name=$1; shift
STILL_OUT=out/s PORT_STILL=5995 /dev/shm/m47/stq.sh --scale 0.4 "$@" 2>&1 | grep -E "^f[0-9]"
python3 - "$name" "$@" <<'PY'
import sys
from PIL import Image
name=sys.argv[1]; ns=sys.argv[2:]; ims=[Image.open(f'out/s/f{n}.png') for n in ns]
w,h=ims[0].size; out=Image.new('RGB',(w*len(ns)+10*len(ns),h),'white')
for i,im in enumerate(ims): out.paste(im,(i*(w+10),0))
out.save(f'out/s/{name}.png'); print("sheet", f'out/s/{name}.png')
PY
