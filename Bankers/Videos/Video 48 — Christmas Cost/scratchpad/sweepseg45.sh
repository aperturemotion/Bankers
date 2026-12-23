#!/usr/bin/env bash
# decode every finished chunk of out/r45 (half size, element-NNNN.jpeg, frame numbers = film frames) into out/sw, once each
cd "$(dirname "$0")/.."; mkdir -p out/sw
for s in out/r45/seg_?????.mp4; do
  [ -e "$s" ] || continue
  a=$((10#$(basename "$s" .mp4 | cut -c5-)))
  [ -e "out/sw/.done_$a" ] && continue
  /home/user/ffbin/ffmpeg -y -loglevel error -i "$s" -vf scale=540:960 -start_number "$a" -q:v 3 out/sw/element-%04d.jpeg && touch "out/sw/.done_$a" && echo "decoded $a"
done
ls out/sw | grep -c jpeg
