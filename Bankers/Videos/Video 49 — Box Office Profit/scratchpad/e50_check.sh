#!/usr/bin/env bash
cd /home/user/m49/E && "/home/user/bankers/Bankers/Videos/Video 49 — Box Office Profit/node_modules/.bin/esbuild" scratchpad/e50_check.ts --bundle --platform=node --outfile=out/e50_check.cjs --log-level=error && node out/e50_check.cjs "$@"
