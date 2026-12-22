#!/usr/bin/env bash
# V47 FINAL (Timur, 2026-12-22: "do the final high qualified render, and submit it with captions"): full size, crf 16, CPU (SwiftShader),
# resumable per 120-f chunk; chunks and master live in /dev/shm (the root disk has < 1 GB free).
cd "$(dirname "$0")/.."
export FFMPEG=/home/user/ffbin/ffmpeg FFPROBE=/home/user/ffbin/ffprobe MASTER=/dev/shm/v47r/equifax_final.mp4 TMPDIR=/dev/shm/tmp47
mkdir -p /dev/shm/tmp47
rm -f "$MASTER"
for try in $(seq 1 12); do
  echo "=== try $try $(date -u +%H:%M:%S)"
  node scratchpad/render45.mjs --chunk 120 --conc 2 --port 5960 --dir /dev/shm/v47r "$@" && [ -s "$MASTER" ] && { echo "RENDER OK"; exit 0; }
  rm -f /dev/shm/v47r/*.part.mp4
  sleep 5
done
echo "RENDER FAILED after 12 tries"; exit 1
