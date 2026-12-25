// GPU box: re-render only the frame ranges that flickered in the conc-4 GPU film, ONE tab (conc 1), one bundle for all ranges.
//   node scratchpad/gpufix.mjs <gl> a-b [a-b ...]      → fix/r_<a>.mp4 per range (picture only, full size, crf 16 — as the film)
import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia } from "@remotion/renderer";
import fs from "fs"; import path from "path";
const [gl, ...ranges] = process.argv.slice(2);
const chromiumOptions = { gl };
const inputProps = { solo: "picture" };
fs.mkdirSync("fix", { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const comp = await selectComposition({ serveUrl, id: "BoxOfficeProfit", chromiumOptions, inputProps });
for (const r of ranges) {
  const [a, b] = r.split("-").map(Number);
  const t0 = Date.now();
  await renderMedia({ serveUrl, composition: comp, codec: "h264", crf: 16, muted: true, frameRange: [a, b], outputLocation: `fix/r_${a}.mp4`,
    concurrency: 1, chromiumOptions, inputProps, timeoutInMilliseconds: 240000,
    onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER", l.text.slice(0, 160)); } });
  console.log(`RANGE ${a}-${b} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
console.log("FIX_DONE");
