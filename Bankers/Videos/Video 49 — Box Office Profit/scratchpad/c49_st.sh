#!/usr/bin/env bash
# c49_st.sh <dir> <args for stq.sh>: retries a font stall up to 4 times
cd "$(dirname "$0")/.."; d=$1; shift
for i in 1 2 3 4; do if STILL_OUT=out/$d PORT_STILL=6083 /dev/shm/m49/stq.sh "$@" > out/$d.log 2>&1; then echo ok; exit 0; fi; grep -m1 "Error" out/$d.log | cut -c1-200; done; exit 1
