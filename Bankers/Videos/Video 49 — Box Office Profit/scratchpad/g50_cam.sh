#!/usr/bin/env bash
cd "$(dirname "$0")/.."; mkdir -p out
npx esbuild scratchpad/g50_proj_entry.ts --bundle --platform=node --format=cjs --inject:scratchpad/camdump_shim.js --loader:.png=empty --loader:.jpg=empty --loader:.mp3=empty --loader:.wav=empty --outfile=out/g50cam.cjs --log-level=error && node out/g50cam.cjs
