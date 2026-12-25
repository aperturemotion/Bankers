// GPU box: the LOW-RES PREVIEW (Timur 2026-12-19: previews are low resolution; ≤ 15 credits this time).
//   node scratchpad/gpuprev.mjs <gl> <scale> a-b [a-b ...]   → prev/p_<a>.mp4 per range (picture only, crf 20)
// ONE tab per Chrome (concurrency 1): the conc-4 GPU film glitched across tabs. For speed, run two processes on different ranges
// (each launches its own Chrome = its own GPU process).
import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia } from "@remotion/renderer";
import fs from "fs"; import path from "path";
const [gl, sc, ...ranges] = process.argv.slice(2);
const scale = Number(sc);
const chromiumOptions = { gl };
const inputProps = { solo: "picture" };
fs.mkdirSync("prev", { recursive: true });
// SERVE=<dir>: use a bundle made once by gpubundle.mjs (three workers bundling at once crashed one: "unsettled top-level await")
const serveUrl = process.env.SERVE ? path.resolve(process.env.SERVE) : await bundle({ entryPoint: path.resolve("src/index.ts") });
const comp = await selectComposition({ serveUrl, id: "BoxOfficeProfit", chromiumOptions, inputProps });
for (const r of ranges) {
  const [a, b] = r.split("-").map(Number);
  const out = `prev/p_${String(a).padStart(5, "0")}.mp4`;
  if (fs.existsSync(out)) { console.log("SKIP", out); continue; }
  const t0 = Date.now();
  await renderMedia({ serveUrl, composition: comp, codec: "h264", crf: 20, muted: true, scale, frameRange: [a, b], outputLocation: out + ".part.mp4",
    concurrency: 1, chromiumOptions, inputProps, timeoutInMilliseconds: 240000,
    onProgress: ({ renderedFrames }) => { if (renderedFrames % 60 === 0) console.log(`P ${a} ${renderedFrames}`); },
    onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER", l.text.slice(0, 160)); } });
  fs.renameSync(out + ".part.mp4", out);
  console.log(`RANGE ${a}-${b} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
console.log("PREV_DONE");
