#!/usr/bin/env bash
# V45 final render with a retry loop: render45.mjs is resumable per chunk; a chunk can die on the font gate when fonts.gstatic.com stalls
# ("world waits for fonts"), so the script is simply run again until the master exists (at most 12 tries).
#   bash scratchpad/render_final45.sh            → out/r45/seg_*.mp4 + audio.wav → out/first_trillionaire.mp4
cd "$(dirname "$0")/.."
export FFMPEG=/home/user/ffbin/ffmpeg FFPROBE=/home/user/ffbin/ffprobe
rm -f out/first_trillionaire.mp4
for try in $(seq 1 12); do
  echo "=== try $try $(date -u +%H:%M:%S)"
  node scratchpad/render45.mjs --chunk 240 --conc 2 --port 5950 "$@" && [ -s out/first_trillionaire.mp4 ] && { echo "RENDER OK"; exit 0; }
  rm -f out/r45/*.part.mp4
  sleep 5
done
echo "RENDER FAILED after 12 tries"; exit 1
