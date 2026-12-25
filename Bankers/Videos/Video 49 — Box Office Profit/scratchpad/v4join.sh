#!/bin/bash
# preview v4 = new chunks 0 and 124 + v3's unchanged picture (frames 248 on, copied without re-encoding) + the new soundtrack
cd "$(dirname "$0")/.."; export PATH=/home/user/ffbin:$PATH; D=/dev/shm/m48r/0.5; O=delivered/Bankers_BoxOfficeProfit_2026-12-24_v4_preview.mp4; V="$PWD/out/v3chunks"
printf "file '%s'\n" $D/c0000.mp4 $D/c0124.mp4 "$V/c0248.mp4" "$V/c0372.mp4" /dev/shm/v4/rest.mp4 > /dev/shm/v4/list.txt
ffmpeg -y -v error -f concat -safe 0 -i /dev/shm/v4/list.txt -i $D/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart "$O"
ffprobe -v error -count_packets -show_entries stream=codec_type,nb_read_packets,duration,width,height -of csv=p=0 "$O"; ls -la "$O"
