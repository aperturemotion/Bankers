#!/bin/bash
# re-solve the break after any change of i48_lay.ts / i48_sim.mjs:  i48_bake.sh <tmp dir with node_modules/@dimforge/rapier3d-compat in rap/>
cd "$(dirname "$0")/.."; S=$1; npx esbuild scratchpad/i48_entry.ts --bundle --platform=node --format=cjs --outfile=$S/i48_entry.cjs --log-level=error && node $S/i48_entry.cjs > $S/i48_lay.json && node scratchpad/i48_sim.mjs $S/rap $S/i48_lay.json
