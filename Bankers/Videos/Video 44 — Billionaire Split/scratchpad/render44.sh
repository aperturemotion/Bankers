#!/usr/bin/env bash
# V44 Billionaire Split preview (2026-12-08; the V43 render43.sh): ONE bundle against a hard-linked slim public folder (only the media
# Main11 uses + audio/sfx/brand/fx), 4 muted chunks at concurrency 1, an audio wav, joined.
set -e
cd "$(dirname "$0")/.."
B=/tmp/remotion-webpack-bundle-v44; D=/tmp/v44c; P=/tmp/v44_public; mkdir -p $D
OUTF=delivered/Bankers_BillionaireSplit_2026-12-09_v6_preview.mp4; mkdir -p delivered
if [ ! -d $P ]; then
  mkdir -p $P/media
  for x in vo_trimmed.wav bed_sicko_edit.wav brand fx sfx media/usd_fan_cut.png; do cp -al public/$x $P/; done
  node -e '
const fs=require("fs");const mts=fs.readFileSync("src/er/media.ts","utf8"),main=fs.readFileSync("src/er/Main11.tsx","utf8");
const used=new Set([...main.matchAll(/"([A-Za-z_0-9]+)"/g)].map(m=>m[1]));
for(const m of mts.matchAll(/"([A-Za-z_0-9]+)": "(media\/[^"]+)"/g)) if(used.has(m[1])) console.log(m[2]);' | sort -u | while read f; do mkdir -p "$P/$(dirname $f)"; ln -f "public/$f" "$P/$f"; done
fi
[ -f $B/index.html ] || npx remotion bundle src/index.ts --out-dir $B --public-dir $P --log=error
for r in 0-739 740-1475; do
  [ -s $D/c_$r.mp4 ] && continue
  npx remotion render $B BillionaireSplit $D/c_$r.mp4 --frames=$r --muted --concurrency=1 --offthreadvideo-cache-size-in-bytes=268435456 --log=error
  echo "chunk $r done"; df -h / | tail -1
done
[ -s $D/audio.wav ] || npx remotion render $B BillionaireSplit $D/audio.wav --codec=wav --log=error
printf "file 'c_0-739.mp4'\nfile 'c_740-1475.mp4'\n" > $D/list.txt
/home/user/ffbin/ffmpeg -y -v error -f concat -safe 0 -i $D/list.txt -i $D/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest $OUTF
echo ALL DONE; ls -la $OUTF
