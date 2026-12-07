#!/usr/bin/env bash
# rev 22 FINAL v18 (2026-12-06, Timur: "RENDER AND GIVE CAPTION"): the whole film fresh from ONE bundle of the committed code (0cfab54), 3 muted chunks + a fresh audio wav, joined.
# 3 muted chunks at concurrency 1 rendered from that bundle (no per-chunk 400-MB public copy — the disk had 430 MB free), an audio wav, joined.
set -e
cd "$(dirname "$0")/.."
B=/tmp/remotion-webpack-bundle-r22; D=/tmp/r22f; mkdir -p $D
OUTF=delivered/Bankers_HuangMinute_2026-12-06_v18.mp4
[ -f $B/index.html ] || npx remotion bundle src/index.ts --out-dir $B --public-dir /tmp/r22_public --log=error
for r in 0-599 600-1199 1200-1769; do
  [ -s $D/c_$r.mp4 ] && continue
  npx remotion render $B HuangMinute $D/c_$r.mp4 --frames=$r --muted --concurrency=1 --offthreadvideo-cache-size-in-bytes=268435456 --log=error
  echo "chunk $r done"; df -h / | tail -1
done
[ -s $D/audio.wav ] || npx remotion render $B HuangMinute $D/audio.wav --codec=wav --log=error
printf "file 'c_0-599.mp4'\nfile 'c_600-1199.mp4'\nfile 'c_1200-1769.mp4'\n" > $D/list.txt
/home/user/ffbin/ffmpeg -y -v error -f concat -safe 0 -i $D/list.txt -i $D/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest $OUTF
echo ALL DONE; ls -la $OUTF
