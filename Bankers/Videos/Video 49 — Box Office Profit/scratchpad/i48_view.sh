#!/bin/bash
# i48_view.sh [frames…]: see i48_view.ts
cd "$(dirname "$0")/.."; npx esbuild scratchpad/i48_view.ts --bundle --platform=node --format=cjs --outfile=out/i48_view.cjs --log-level=error && node out/i48_view.cjs "$@"
