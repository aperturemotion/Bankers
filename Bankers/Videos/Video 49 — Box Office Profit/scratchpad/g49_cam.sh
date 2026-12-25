#!/usr/bin/env bash
cd "$(dirname "$0")/.."
npx esbuild scratchpad/g49_cam_entry.ts --bundle --platform=node --format=cjs --inject:scratchpad/camdump_shim.js --loader:.png=empty --loader:.jpg=empty --loader:.mp3=empty --loader:.wav=empty --outfile=out/g49cam.cjs --log-level=error && node out/g49cam.cjs
