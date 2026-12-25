// GPU-box speed test: render frames a-b (picture only) with a chosen GL backend and concurrency, print seconds per frame
//   node scratchpad/gputest.mjs <gl> <conc> <a> <b> <out.mp4>      gl: angle-egl | vulkan | angle | swangle
import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia, renderStill } from "@remotion/renderer";
import path from "path";
const [gl, conc, a, b, out] = process.argv.slice(2);
const chromiumOptions = { gl };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const inputProps = { solo: "picture" };
const comp = await selectComposition({ serveUrl, id: "BoxOfficeProfit", chromiumOptions, inputProps });
let renderer = "";
const t0 = Date.now();
await renderMedia({ serveUrl, composition: comp, codec: "h264", crf: 16, muted: true, frameRange: [Number(a), Number(b)], outputLocation: out,
  concurrency: Number(conc), chromiumOptions, inputProps, timeoutInMilliseconds: 240000,
  onBrowserLog: (l) => { if (/WEBGL_RENDERER|renderer/i.test(l.text) && !renderer) renderer = l.text.slice(0, 200); if (l.type === "error") console.log("BROWSER", l.text.slice(0, 160)); } });
const s = (Date.now() - t0) / 1000, n = Number(b) - Number(a) + 1;
console.log(`RESULT gl=${gl} conc=${conc} frames=${n} ${s.toFixed(1)}s ${(s / n).toFixed(2)} s/f ${renderer}`);
