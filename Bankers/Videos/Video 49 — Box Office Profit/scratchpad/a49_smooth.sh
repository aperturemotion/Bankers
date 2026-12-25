#!/usr/bin/env bash
cd /dev/shm/m49/A; bash scratchpad/camdump.sh; python3 scratchpad/camsmooth.py out/cam_s.json ${1:-0} ${2:-199}
