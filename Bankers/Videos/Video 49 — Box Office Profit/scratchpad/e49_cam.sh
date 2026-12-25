#!/usr/bin/env bash
cd "$(dirname "$0")/.."
npx esbuild scratchpad/camdump2_entry.ts --bundle --platform=node --format=cjs --inject:scratchpad/e49_shim.js --loader:.png=empty --loader:.jpg=empty --loader:.mp3=empty --loader:.wav=empty --outfile=out/camdump2.cjs --log-level=error && node out/camdump2.cjs > out/cam_s.json 2> out/camerr.txt
head -8 out/camerr.txt | cut -c1-200; python3 scratchpad/camsmooth.py out/cam_s.json 808 928; python3 scratchpad/camsmooth.py out/cam_s.json 928 1090
