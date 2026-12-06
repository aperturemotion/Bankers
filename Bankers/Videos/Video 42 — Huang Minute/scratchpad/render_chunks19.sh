#!/usr/bin/env bash
# rev 19 preview in chunks (the one-pass render crashed at f207 on a near-full disk)
set -e
cd "$(dirname "$0")/.."
D=out/r19c; mkdir -p $D
for r in 0-599 600-1199 1200-1769; do
  [ -s $D/c_$r.mp4 ] && continue
  npx remotion render src/index.ts HuangMinute $D/c_$r.mp4 --frames=$r --muted --concurrency=1 --offthreadvideo-cache-size-in-bytes=268435456 --log=error
  rm -rf /tmp/remotion-webpack-bundle-* 2>/dev/null || true
  echo "chunk $r done"
done
npx remotion render src/index.ts HuangMinute $D/audio.wav --codec=wav --log=error
rm -rf /tmp/remotion-webpack-bundle-* 2>/dev/null || true
printf "file 'c_0-599.mp4'\nfile 'c_600-1199.mp4'\nfile 'c_1200-1769.mp4'\n" > $D/list.txt
/home/user/ffbin/ffmpeg -y -v error -f concat -safe 0 -i $D/list.txt -i $D/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest delivered/Bankers_HuangMinute_2026-12-06_v14_preview.mp4
echo ALL DONE
