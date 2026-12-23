#!/usr/bin/env bash
# V48: sweep finished render chunks. sweep48.sh [chunk starts…] (default: every chunk not swept yet). Frames → /dev/shm/m48f/element-NNNN.jpeg (540x960)
cd "$(dirname "$0")/.."; export PATH=/home/user/ffbin:$PATH; R=${R:-/dev/shm/m48r/0.5}; F=/dev/shm/m48f; mkdir -p $F/done
L=("$@"); [ ${#L[@]} = 0 ] && for c in $R/c????.mp4; do a=$(basename $c .mp4); a=$((10#${a#c})); [ $F/done/$a -nt $c ] || L+=($a); done
for a in "${L[@]}"; do c=$R/c$(printf %04d $a).mp4; ffmpeg -v error -y -i $c -vf scale=540:960 -q:v 2 -start_number $a $F/element-%04d.jpeg
  n=$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $c | tr -d ,); D=$F/sw$a; rm -rf $D; mkdir $D
  for f in $(seq $((a>3?a-3:0)) $((a+n-1))); do p=$F/element-$(printf %04d $f).jpeg; [ -e $p ] && ln $p $D/; done
  echo "== chunk $a: $n frames"; python3 scratchpad/flash.py $D 2>&1 | grep -E "FLASH|CLEAN|worst" | head -12
  python3 scratchpad/tabflicker.py $D 2>&1 | grep -E "FLICKER|scanned" | head -12
  timeout 400 python3 scratchpad/popscan.py $D 2>&1 | grep -E "VANISH|POP|BLIP|finding|CLEAN|REFUS" | awk '{k=$1" "$3" "$4" "$5; c[k]++; if(c[k]<=2) print} END{print NR" pop lines"}' | head -24; rm -rf $D; touch $F/done/$a; done
