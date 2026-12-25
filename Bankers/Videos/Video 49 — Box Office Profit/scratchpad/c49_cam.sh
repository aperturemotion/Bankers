#!/usr/bin/env bash
cd "$(dirname "$0")/.."; bash scratchpad/camdump.sh >/dev/null 2>&1; python3 scratchpad/c49_prof.py out/cam_s.json $1 $2
