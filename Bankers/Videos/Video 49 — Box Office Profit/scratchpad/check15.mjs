// V45 v1 CHECK at 15 fps: every 2nd frame as half-size JPEGs (out/c15/f_<frame>.jpg), resumable per chunk.
//   node scratchpad/check15.mjs [--chunk 120] [--conc 2] [--port 5920] [--only a-b] [--dir out/c15] [--nth 2]
import { bundle } from "@remotion/bundler";
import { selectComposition, renderFrames } from "@remotion/renderer";
import fs from "fs"; import path from "path";
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const CHUNK = Number(arg("--chunk", 120)), CONC = Number(arg("--conc", 2)), PORT = Number(arg("--port", 5920)), NTH = Number(arg("--nth", 2));
const D = arg("--dir", "out/c15"); fs.mkdirSync(D, { recursive: true });
const ONLY = arg("--only", null);
const chromiumOptions = { gl: "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
process.on("exit", () => { try { fs.rmSync(serveUrl, { recursive: true, force: true }); } catch {} });
const inputProps = { solo: "picture" };
const comp = await selectComposition({ serveUrl, id: "BoxOfficeProfit", port: PORT, chromiumOptions, inputProps });
const N = comp.durationInFrames;
let [lo, hi] = ONLY ? ONLY.split("-").map(Number) : [0, N - 1];
const name = (f) => `${D}/f_${String(f).padStart(5, "0")}.jpg`;
const t0 = Date.now();
for (let a = 0; a < N; a += CHUNK) {
  const b = Math.min(N - 1, a + CHUNK - 1);
  if (b < lo || a > hi) continue;
  const want = []; for (let f = a; f <= b; f += NTH) want.push(f);
  if (want.every((f) => fs.existsSync(name(f)))) { console.log(`skip ${a}-${b}`); continue; }
  const tmp = `${D}/tmp_${a}`; fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
  const ts = Date.now();
  await renderFrames({ serveUrl, composition: comp, inputProps, frameRange: [a, b], everyNthFrame: NTH, imageFormat: "jpeg", jpegQuality: 88, scale: 0.5,
    outputDir: tmp, concurrency: CONC, port: PORT, chromiumOptions, timeoutInMilliseconds: 240000, onStart: () => {}, onFrameUpdate: () => {},
    onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER", l.text.slice(0, 200)); } });
  const got = fs.readdirSync(tmp).filter((x) => /\.jpe?g$/.test(x)).sort();
  if (got.length !== want.length) throw new Error(`chunk ${a}-${b}: ${got.length} files, wanted ${want.length}: ${got.slice(0, 3)}`);
  got.forEach((g, i) => fs.renameSync(`${tmp}/${g}`, name(want[i])));
  fs.rmSync(tmp, { recursive: true, force: true });
  const s = (Date.now() - ts) / 1000;
  console.log(`seg ${a}-${b} ${s.toFixed(0)}s (${(s / want.length).toFixed(1)} s/rendered f) elapsed ${((Date.now() - t0) / 60000).toFixed(1)} min`);
}
