// GPU box, V49: the preview rendered scene by scene from a prebuilt bundle (nothing to install or build on the box).
//   node gpuq.mjs <bundle> <gl> <scale> <crf> <out> a-b [a-b …]   run several of these at once: each claims the next free scene (mkdir = lock).
// One tab per Chrome (concurrency 1). Seams fall only on scene cuts, so a scene never changes hands half-way.
import { selectComposition, renderMedia } from "@remotion/renderer";
import fs from "fs"; import path from "path";
const [serve, gl, sc, crf, out, ...ranges] = process.argv.slice(2);
const chromiumOptions = { gl }, inputProps = { solo: "picture" }, browserExecutable = process.env.CHROME, serveUrl = path.resolve(serve), port = Number(process.env.PORT0 || 3100);
fs.mkdirSync(out, { recursive: true });
const comp = await selectComposition({ serveUrl, id: "BoxOfficeProfit", chromiumOptions, inputProps, browserExecutable, port });
for (const r of ranges) {
  const [a, b] = r.split("-").map(Number), f = `${out}/p_${String(a).padStart(5, "0")}.mp4`;
  if (fs.existsSync(f)) continue;
  try { fs.mkdirSync(f + ".lock"); } catch { continue; }
  const t0 = Date.now();
  for (let t = 1; ; t++) try {
    await renderMedia({ serveUrl, composition: comp, codec: "h264", crf: Number(crf), muted: true, scale: Number(sc), frameRange: [a, b], outputLocation: f + ".part.mp4", concurrency: 1, chromiumOptions, inputProps, browserExecutable, port,
      timeoutInMilliseconds: 300000, onProgress: ({ renderedFrames: n }) => { if (n % 60 === 0) console.log(`P ${a} ${n}`); }, onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER", l.text.slice(0, 200)); } });
    break;
  } catch (e) { console.log(`TRY ${t} ${r}: ${String(e).slice(0, 200)}`); if (t === 2) { console.log("FAILED", r); break; } }
  if (fs.existsSync(f + ".part.mp4")) fs.renameSync(f + ".part.mp4", f);
  console.log(`RANGE ${r} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
console.log("PREV_DONE"); process.exit(0);
