#!/usr/bin/env bash
# V49 final: the full-size pieces + the soundtrack → one MP4 in standard HD colour (bt709, tv range), exact to the rendered picture.
#   final49.sh <out.mp4>      pieces in /dev/shm/m49r/1 (render49.mjs … 1)
# The pieces come out of Remotion as full-range bt470bg, which some players show in other colours. ⚠ swscale without accurate_rnd+full_chroma_int turns the film ~3 levels darker (preview v3 has that).
set -e; export PATH=/home/user/ffbin:$PATH; D=/dev/shm/m49r/1; OUT=$1; L=$(mktemp /dev/shm/f49.XXXX)
for a in $(seq 0 124 1986); do f=$D/c$(printf %04d $a).mp4; [ -s "$f" ] || { echo "MISSING $f"; exit 1; }; echo "file '$f'"; done > "$L"
ffmpeg -y -v error -f concat -safe 0 -i "$L" -i $D/audio.wav -map 0:v -map 1:a -vf "scale=in_color_matrix=bt470bg:in_range=pc:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp+bicubic,format=yuv420p" \
  -r 30 -c:v libx264 -preset medium -crf 14 -threads 4 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 320k -movflags +faststart "$OUT"
rm -f "$L"; ffprobe -v error -count_packets -show_entries stream=codec_type,nb_read_packets,duration,width,height,pix_fmt,color_space,color_range,bit_rate -of compact "$OUT"; ls -la "$OUT"
