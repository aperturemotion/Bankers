#!/usr/bin/env bash
# V49: a new preview out of the last one: unchanged scenes are stream-copied at its own keyframes, new ones are encoded with the same settings. No second loss on what did not change.
#   join49.sh <last.mp4> <audio.wav> <out.mp4> <first frame of every piece, from the 2nd on: 204,385,457,902,1232> <new pieces: 0=dir/a.mp4+dir/b.mp4 2=… 4=…>
set -e; export PATH=/home/user/ffbin:$PATH; OLD=$1; WAV=$2; OUT=$3; CUT=$4; shift 4; D=$(mktemp -d /dev/shm/join49.XXXX); trap 'rm -r "$D"' EXIT
ffmpeg -v error -i "$OLD" -an -c copy -f segment -segment_frames "$CUT" -reset_timestamps 1 "$D/s%d.mp4"
for a in "$@"; do k=${a%%=*}; for f in $(echo "${a#*=}" | tr '+' ' '); do echo "file '$f'"; done > "$D/l$k.txt"
  ffmpeg -y -v error -f concat -safe 0 -i "$D/l$k.txt" -vf "scale=in_color_matrix=bt470bg:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p" -r 30 -c:v libx264 -preset slow -crf 21 -threads 4 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -video_track_timescale 15360 "$D/s$k.mp4"; done
n=$(echo "$CUT" | tr ',' '\n' | wc -l); for k in $(seq 0 "$n"); do echo "file '$D/s$k.mp4'"; done > "$D/all.txt"
ffmpeg -y -v error -f concat -safe 0 -i "$D/all.txt" -i "$WAV" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart "$OUT"
for k in $(seq 0 "$n"); do echo "piece $k: $(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 "$D/s$k.mp4") frames"; done; ffprobe -v error -show_entries stream=codec_type,nb_frames,duration,width,height,color_space,color_range -of compact "$OUT"
