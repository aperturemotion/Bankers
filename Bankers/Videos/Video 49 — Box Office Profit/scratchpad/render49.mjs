// V49 on the CPU: chunks (resumable: a finished chunk file is kept), then audio and the mux.
//   node scratchpad/render49.mjs <out.mp4> [workers=3] [chunk=124] [scale=0.5] [only=a-b]   (0.5 = the low-res preview, 1 = the final)
//   env REMOTION_CHROME, CHROME_BIN (scratchpad/chrome-proxy.sh); chunks in /dev/shm/m49r/<scale>
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition, openBrowser } from "@remotion/renderer";
import { execFileSync } from "child_process"; import fs from "fs"; import path from "path";
const [out, W = "3", C = "124", SC = "0.5", ONLY] = process.argv.slice(2), FF = "/home/user/ffbin/ffmpeg", dir = `/dev/shm/m49r/${SC}`;
fs.mkdirSync(dir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), outDir: `/dev/shm/m49_bundle_${process.pid}`, enableCaching: false });
const browserExecutable = process.env.CHROME_BIN, t0 = Date.now(), log = (s) => console.log(`${((Date.now() - t0) / 60000).toFixed(1)}m ${s}`);
const P0 = +(process.env.PORT0 || 6300);   // a second process at the same time needs its own port base
const comp = (solo, port) => selectComposition({ serveUrl, id: "BoxOfficeProfit", chromiumOptions: { gl: "swangle" }, inputProps: { solo }, port, browserExecutable });
const N = (await comp("picture", P0)).durationInFrames, jobs = [];
if (process.env.EXACT) for (const r of ONLY.split(",")) { const [lo, hi] = r.split("-").map(Number); for (let a = lo; a <= hi; a += +C) jobs.push([a, Math.min(hi, a + +C - 1)]); }   // EXACT=1: the ranges themselves, cut into chunks (new scenes only; the rest is copied from the last preview)
else for (let a = 0; a < N; a += +C) jobs.push([a, Math.min(N, a + +C) - 1]);
if (ONLY === "audio") { fs.rmSync(`${dir}/audio.wav`, { force: true }); }   // only=audio: a fresh soundtrack, no picture
const RG = ONLY === "audio" ? [] : ONLY ? ONLY.split(",").map((r) => r.split("-").map(Number)) : [[0, N - 1]];   // several ranges: 0-185,558-867 (a chunk is taken when it lies inside a range)
const files = jobs.map(([a]) => `${dir}/c${String(a).padStart(4, "0")}.mp4`), wav = `${dir}/audio.wav`;
const queue = jobs.map((j, i) => [...j, files[i]]).filter(([a, b, f]) => !fs.existsSync(f) && RG.some(([lo, hi]) => a >= lo && b <= hi));
const save = async (f, o) => { const t = f.replace(/\.(\w+)$/, ".part.$1"); await renderMedia({ ...o, serveUrl, browserExecutable, outputLocation: t }); fs.renameSync(t, f); };
const worker = async (k) => { const port = P0 + 1 + k * 7, composition = await comp("picture", port);
  while (queue.length) { const [a, b, f] = queue.shift(); const s = Date.now();
    await save(f, { composition, inputProps: { solo: "picture" }, port, concurrency: 1, scale: +SC, chromiumOptions: { gl: "swangle" }, timeoutInMilliseconds: 300000, codec: "h264", crf: +SC < 1 ? 18 : 16, jpegQuality: 95, muted: true, frameRange: [a, b] }); log(`${a}-${b} ${((Date.now() - s) / 1000 / (b - a + 1)).toFixed(2)} s/f`); } };
const audio = async () => { if (fs.existsSync(wav)) return; await save(wav, { composition: await comp("audio", P0 + 90), inputProps: { solo: "audio" }, port: P0 + 90, concurrency: 1, codec: "wav" }); log("audio"); };
await Promise.all([ONLY && ONLY !== "audio" ? null : audio(), ...Array.from({ length: ONLY === "audio" ? 0 : +W }, (_, k) => worker(k))]);
if (ONLY) { fs.rmSync(serveUrl, { recursive: true, force: true }); process.exit(0); }
fs.writeFileSync(`${dir}/list.txt`, files.map((f) => `file '${f}'`).join("\n"));
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
execFileSync(FF, ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", `${dir}/list.txt`, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart", out]);
fs.rmSync(serveUrl, { recursive: true, force: true }); log(`MASTER ${out} ${(fs.statSync(out).size / 1e6).toFixed(1)} MB, ${N} frames`); process.exit(0);
