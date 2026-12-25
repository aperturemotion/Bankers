#!/usr/bin/env bash
# waits for my first batch (same port), then runs the second
cd "$(dirname "$0")/.."; until grep -q ^done out/st1.txt; do sleep 3; done; exec scratchpad/g49_st.sh out/s 0.4 "$@"
