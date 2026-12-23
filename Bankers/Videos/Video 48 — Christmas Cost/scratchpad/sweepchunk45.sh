#!/usr/bin/env bash
# sweep ONE rendered chunk (first frame a) of out/r45: decode it, then flash / tabflicker / popscan on its frames plus the 3 frames before it
#   bash scratchpad/sweepchunk45.sh <a>
cd "$(dirname "$0")/.."; a=$1
bash scratchpad/sweepseg45.sh >/dev/null
D=out/swc/$a; rm -rf "$D"; mkdir -p "$D"
lo=$((a>3 ? a-3 : 0)); hi=$((a+239))
for f in $(seq $lo $hi); do n=$(printf "out/sw/element-%04d.jpeg" $f); [ -e "$n" ] && ln "$n" "$D/"; done
echo "chunk $a: $(ls $D | wc -l) frames"
python3 scratchpad/flash.py "$D" 2>&1 | grep -E "FLASH|CLEAN|worst"
python3 scratchpad/tabflicker.py "$D" 2>&1 | grep -E "FLICKER|scanned"
POP_CAP=700,790 timeout 900 python3 scratchpad/popscan.py "$D" 2>&1 | grep -E "VANISH|POP|BLIP|finding|CLEAN" | awk '{k=$1" "$3" "$4" "$5; c[k]++; if(c[k]<=2) print} END{print NR" pop lines"}'
