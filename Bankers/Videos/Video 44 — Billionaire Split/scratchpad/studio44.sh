#!/usr/bin/env bash
# V44 Billionaire Split (2026-12-08): the V43 studio script, title Billionaire Split Studio.
# rev 7 (2026-12-04, Timur: "some of the videos used are kind of low quality"): clips and photos are NO LONGER inlined at 480p/crf 33 — they
# ship as separate full-quality files under m/ (the artifact viewer loads them; tested: VIDEO-OK-1920x1080) and are published with `files`.
# V42 (from V41 studio41.sh; rev 3: clips 540p crf 32 to stay under 16 MB with 30 media files; rev 4: 480p crf 33 for 37 files) — the static Studio bundle for the Artifact handback. Every medium the film loads is EMBEDDED as a data: URI
# (the artifact frame's media policy) through src/bnx/audiodata.gen.ts, restored to the empty stub on exit. kit.tsx src()/Grain and
# Film's AudioLayer go through aud(), so the embedded data is used. Photos go in as WebP (≤1440 px), WAVs as MP3 192k, clips as MP4.
set -e
cd "$(dirname "$0")/.."
OUT=out/studio
STUB=scratchpad/audiodata.stub.ts
GEN=src/bnx/audiodata.gen.ts
restore() { cp "$STUB" "$GEN"; }
trap restore EXIT
mkdir -p out/studio_m_new; [ -d out/studio_m ] && mv out/studio_m "out/studio_m_prev_$(date +%s)"; mv out/studio_m_new out/studio_m
node -e '
const fs = require("fs"), cp = require("child_process");
const src = ["src/er/Main11.tsx", "src/er/r11.tsx", "src/bnx/close.tsx"].map((f) => fs.readFileSync(f, "utf8")).join("\n");
const fams = [...new Set([...src.matchAll(/"([A-Za-z_0-9]+)"/g)].map((m) => m[1]).filter((n) => fs.existsSync("public/sfx/" + n + ".wav")))].sort();
// only the media the film uses (rev 1: many clips; the bundle must stay under 16 MB)
const mts = fs.readFileSync("src/er/media.ts", "utf8"), main = fs.readFileSync("src/er/Main11.tsx", "utf8"); // rev 16: the film is Main11 again (rev 15 was Main15) — every quoted media key in it is shipped
const used = new Set([...main.matchAll(/"([A-Za-z_0-9]+)"/g)].map((m) => m[1]));
const media = [...mts.matchAll(/"([A-Za-z_0-9]+)": "(media\/[^"]+)"/g)].filter((m) => used.has(m[1])).map((m) => m[2]);
const lit = [...new Set([...main.matchAll(/"(media\/[^"]+\.(?:png|jpg|mp4))"/g)].map((m) => m[1]))]; // rev 15: literal paths (aud("media/bill100.png"))
const bedF = main.match(/bed="([^"]+)"/)[1]; // rev 21: the song Main11 plays (Artemas since rev 21; the Yeat track before)
const files = ["vo_trimmed.wav", bedF, "fx/grain.png", ...fams.map((f) => `sfx/${f}.wav`), ...new Set([...media, ...lit]), "brand/bankers-logo-black.svg", "brand/bankers-logo-blue.svg", "brand/bankers-logo-white.svg"];
const map = {};
const ff = "/home/user/ffbin/ffmpeg";
for (const f of files) {
  if (!fs.existsSync("public/" + f)) throw new Error("studio44: missing public/" + f);
  const tmp = "out/st_" + f.replace(/[\/.]/g, "_");
  if (f === "fx/grain.png") { map[f] = "data:image/png;base64," + fs.readFileSync("public/" + f).toString("base64"); continue; }
  if (/\.(png|jpg)$/.test(f)) { const nm = f.replace(/[\/]/g, "_").replace(/\.(png|jpg)$/, ".webp"); cp.execFileSync(ff, ["-y", "-loglevel", "error", "-i", "public/" + f, "-vf", "scale=w=min(1920\\,iw):h=min(1920\\,ih):force_original_aspect_ratio=decrease", "-c:v", "libwebp", "-quality", "92", "out/studio_m/" + nm]); map[f] = "m/" + nm; continue; }
  if (f === bedF) { const bs = +((main.match(/bedStart=\{(\d+)\}/) || [0, 0])[1]); /* 2026-12-09: the SICKO MODE bed starts at 110 s, past the old 100-s cut */ cp.execFileSync(ff, ["-y", "-loglevel", "error", "-t", String(Math.ceil(bs / 30) + 55), "-i", "public/" + f, "-c:a", "libmp3lame", "-b:a", "160k", tmp + ".mp3"]); map[f] = "data:audio/mpeg;base64," + fs.readFileSync(tmp + ".mp3").toString("base64"); continue; } // the song — up to bedStart + 55 s (the 49-s film plus margin)
  if (f === "vo_trimmed.wav") { map[f] = "data:audio/mpeg;base64," + fs.readFileSync("public/vo_trimmed.mp3").toString("base64"); continue; }
  if (f.endsWith(".wav")) { cp.execFileSync(ff, ["-y", "-loglevel", "error", "-i", "public/" + f, "-c:a", "libmp3lame", "-b:a", "192k", tmp + ".mp3"]); map[f] = "data:audio/mpeg;base64," + fs.readFileSync(tmp + ".mp3").toString("base64"); continue; }
  if (f.endsWith(".mp4")) { const nm = f.replace(/[\/]/g, "_"); const sz = fs.statSync("public/" + f).size;
    if (sz < 14e6) { try { fs.linkSync("public/" + f, "out/studio_m/" + nm); } catch (e) { fs.copyFileSync("public/" + f, "out/studio_m/" + nm); } } /* rev 22: hard link (no disk) — the publish reads the bytes; 2026-12-09: this else sat inside the comment, so clips >= 14 MB were dropped */ else cp.execFileSync(ff, ["-y", "-loglevel", "error", "-i", "public/" + f, "-an", "-c:v", "libx264", "-crf", "23", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "out/studio_m/" + nm]);
    map[f] = "m/" + nm; continue; } // rev 7: the full-quality file, published beside the page
  map[f] = (f.endsWith(".mp3") ? "data:audio/mpeg" : "data:image/svg+xml") + ";base64," + fs.readFileSync("public/" + f).toString("base64");
}
fs.writeFileSync("src/bnx/audiodata.gen.ts", "// GENERATED for the Studio bundle by scratchpad/studio42.sh — restored to the empty stub after bundling\nexport const AUDIO_DATA: Record<string, string> = " + JSON.stringify(map) + ";\n");
console.error("embedded", files.length, "files (sfx: " + fams.join(",") + "),", (Object.values(map).reduce((a, s) => a + s.length, 0) / 1e6).toFixed(1), "MB");
'
TS=$(date +%s); [ -d "$OUT" ] && mv "$OUT" "out/studio_prev_$TS"   # never rm -rf under out/ (standing rule): rename
mkdir -p out/empty_public   # rev 18: bundle against an EMPTY public dir — every medium is embedded or shipped under m/, and the 330-MB public copy filled the disk
node node_modules/@remotion/cli/remotion-cli.js bundle src/index.ts --out-dir "$OUT" --public-path ./ --public-dir out/empty_public >/dev/null
restore
mkdir -p "out/studio_strip_$TS"; for x in "$OUT"/public/*.wav "$OUT"/public/*.mp3 "$OUT"/*.map "$OUT/public/sfx" "$OUT/public/media" "$OUT/public/fx" "$OUT/public/brand"; do [ -e "$x" ] && mv "$x" "out/studio_strip_$TS/"; done; true
mv out/studio_m "$OUT/m"
sed -i 's#<title>[^<]*</title>#<title>Billionaire Split Studio</title>#' "$OUT/index.html"
du -sh "$OUT"; ls -la "$OUT" "$OUT/public" 2>/dev/null
python3 -c "
import glob
for f in glob.glob('$OUT/*.js'):
    s=open(f,encoding='utf-8').read()
    if '�' in s: open(f,'w',encoding='utf-8').write(s.replace('�','\\\\uFFFD')); print('escaped U+FFFD in',f)
"
# 2026-12-09: Timur saw the previous Studio after a republish (the server had the new bundle.js; a browser kept its cached copy under the
# same name) — the script tag carries a build stamp so every republish loads the new code
sed -i "s#<script src=\"./bundle.js\"></script>#<script src=\"./bundle.js?v=$TS\"></script>#" "$OUT/index.html"; grep -o 'bundle.js?v=[0-9]*' "$OUT/index.html"
