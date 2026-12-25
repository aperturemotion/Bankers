#!/usr/bin/env bash
cd /dev/shm/m49/A; npx esbuild scratchpad/a49_cam.ts --bundle --platform=node --format=cjs --outfile=out/a49_cam.cjs --log-level=error && node out/a49_cam.cjs 2>&1
