#!/usr/bin/env bash
# g49_st.sh <outdir> <scale> f1 f2 …  : the shared still queue, retried for frames that a stall dropped
cd "$(dirname "$0")/.."; O=$1; S=$2; shift 2; mkdir -p $O; for f in "$@"; do rm -f $O/f$f.png; done
for t in 1 2 3 4; do M=(); for f in "$@"; do [ -f $O/f$f.png ] || M+=($f); done; [ ${#M[@]} = 0 ] && break; STILL_OUT=$O PORT_STILL=6087 /dev/shm/m49/stq.sh --scale $S "${M[@]}" >> $O/log.txt 2>&1; done
echo done "$@"; ls $O
