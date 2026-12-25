#!/usr/bin/env bash
cd /dev/shm/m47/DQ
npx esbuild scratchpad/dq_info_entry.ts --bundle --platform=node --format=cjs --inject:scratchpad/camdump_shim.js --loader:.png=empty --loader:.jpg=empty --loader:.mp3=empty --loader:.wav=empty --outfile=out/dqinfo.cjs --log-level=error && node out/dqinfo.cjs
bash scratchpad/camdump.sh >/dev/null 2>&1
for w in "945 1049" "1729 1855" "1856 2077"; do python3 scratchpad/camsmooth.py out/cam_s.json $w; done
