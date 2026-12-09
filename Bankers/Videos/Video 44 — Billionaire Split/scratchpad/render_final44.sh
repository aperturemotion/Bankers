#!/usr/bin/env bash
# V44 FINAL (2026-12-09, Timur: "render the final good quality version and after submit"): the whole film fresh from ONE bundle of the
# committed code, crf 14 (the previews ran at Remotion's default 18), 2 muted chunks at concurrency 1 + a fresh audio wav, joined.
set -e
cd "$(dirname "$0")/.."
B=/tmp/remotion-webpack-bundle-v44f; D=/tmp/v44f; P=/tmp/v44_public; mkdir -p $D
OUTF=delivered/Bankers_BillionaireSplit_2026-12-09_v7.mp4
[ -f $B/index.html ] || npx remotion bundle src/index.ts --out-dir $B --public-dir $P --log=error
for r in 0-739 740-1475; do
  [ -s $D/c_$r.mp4 ] && continue
  npx remotion render $B BillionaireSplit $D/c_$r.mp4 --frames=$r --muted --crf=14 --concurrency=1 --offthreadvideo-cache-size-in-bytes=268435456 --log=error
  echo "chunk $r done"; df -h / | tail -1
done
[ -s $D/audio.wav ] || npx remotion render $B BillionaireSplit $D/audio.wav --codec=wav --log=error
printf "file 'c_0-739.mp4'\nfile 'c_740-1475.mp4'\n" > $D/list.txt
/home/user/ffbin/ffmpeg -y -v error -f concat -safe 0 -i $D/list.txt -i $D/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest $OUTF
echo ALL DONE; ls -la $OUTF
