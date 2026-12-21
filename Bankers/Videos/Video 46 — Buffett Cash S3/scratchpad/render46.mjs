// V46 S3 render helper (2026-12-21). NEVER run it for a full picture without Timur's yes (the GPU render is the main session's).
//   node scratchpad/render46.mjs picture <out.mp4> [--scale 0.5] [--range a-b] [--conc 1] [--gl angle-egl]
//   node scratchpad/render46.mjs audio   <out.wav>
// picture: solo "picture" — no audio mounted (the whole picture stream, crf 16, or a range for a check).
// audio:   solo "audio"   — no picture drawn; the voice + bed + SFX as one wav, joined after with ffmpeg (/home/user/ffbin).
// Bundles go to /dev/shm and are deleted after; Chrome is $CHROME_BIN (scratchpad/chrome-proxy.sh here) or Remotion's own.
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import fs from "fs";
import path from "path";
const [mode, out, ...rest] = process.argv.slice(2);
if (!["picture", "audio"].includes(mode) || !out) { console.error("usage: render46.mjs picture|audio <out> [--scale s] [--range a-b] [--conc n] [--gl mode]"); process.exit(2); }
const opt = (k, d) => { const i = rest.indexOf(k); return i < 0 ? d : rest[i + 1]; };
const scale = Number(opt("--scale", "1")), conc = Number(opt("--conc", "1")), gl = opt("--gl", undefined);
const range = opt("--range", undefined)?.split("-").map(Number);
const port = Number(process.env.PORT_RENDER ?? 6147);
const outDir = `/dev/shm/bc46_render_bundle_${process.pid}`;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), outDir, enableCaching: false });
try {
  const inputProps = { solo: mode };
  const composition = await selectComposition({ serveUrl, id: "BuffettCash", inputProps, port, browserExecutable: process.env.CHROME_BIN });
  console.log(`BuffettCash ${composition.durationInFrames} f ${composition.width}x${composition.height} — ${mode}${range ? ` frames ${range.join("–")}` : ""} scale ${scale}`);
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  await renderMedia({
    serveUrl, composition, inputProps, port, browserExecutable: process.env.CHROME_BIN, concurrency: conc,
    outputLocation: out, frameRange: range, scale,
    ...(mode === "audio" ? { codec: "wav" } : { codec: "h264", crf: 16, muted: true }),
    ...(gl ? { chromiumOptions: { gl } } : {}),
    onProgress: ({ progress }) => { if (Math.round(progress * 100) % 10 === 0) process.stdout.write(`\r${Math.round(progress * 100)}%  `); }
  });
  if (!fs.existsSync(out) || fs.statSync(out).size < 1000) throw new Error("render wrote no usable file");
  console.log(`\n✓ ${out} (${(fs.statSync(out).size / 1e6).toFixed(1)} MB)`);
} finally { fs.rmSync(outDir, { recursive: true, force: true }); }
