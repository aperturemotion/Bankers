#!/usr/bin/env bash
cd "$(dirname "$0")/.."; bash scratchpad/g49_cam.sh | head -1 | cut -c1-230; bash scratchpad/camdump.sh >/dev/null 2>&1; python3 scratchpad/camsmooth.py out/cam_s.json 1559 1837
python3 - <<'P'
import json,sys
sys.argv=['x','out/cam_s.json']
src=open('scratchpad/camsmooth.py').read().split('cutset')[0]
exec(src)
print(' '.join(f"{f}:{V[f]:.1f}" for f in range(1560,1836,6)))
P
