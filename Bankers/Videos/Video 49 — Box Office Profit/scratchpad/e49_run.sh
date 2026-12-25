#!/usr/bin/env bash
cd "$(dirname "$0")/.."; npx esbuild scratchpad/$1.ts --bundle --platform=node --format=cjs --inject:scratchpad/camdump_shim.js --loader:.png=empty --loader:.jpg=empty --loader:.mp3=empty --loader:.wav=empty --outfile=out/$1.cjs --log-level=error && node out/$1.cjs
