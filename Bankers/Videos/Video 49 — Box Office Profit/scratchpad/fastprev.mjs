// FASTEST preview: every 2nd frame (15 fps), scale 0.3, JPEG frames, 4 tabs → out/fast/*.jpeg, then muxed with out/rprev_audio.wav
import path from "path"; import fs from "fs";
import { bundle } from "@remotion/bundler";
import { renderFrames, selectComposition } from "@remotion/renderer";
const chromiumOptions = { gl: "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const comp = await selectComposition({ serveUrl, id: "BoxOfficeProfit", port: 5998, chromiumOptions, inputProps: { solo: "picture" } });
fs.rmSync("out/fast", { recursive: true, force: true }); fs.mkdirSync("out/fast", { recursive: true });
const t0 = Date.now(); let last = 0;
await renderFrames({ serveUrl, composition: comp, outputDir: "out/fast", imageFormat: "jpeg", jpegQuality: 80, everyNthFrame: 2, concurrency: 4, port: 5998, scale: 0.3,
  chromiumOptions, inputProps: { solo: "picture" }, timeoutInMilliseconds: 240000,
  onStart: () => {}, onFrameUpdate: (n) => { if (n - last >= 50) { last = n; console.log(`frames ${n}/${Math.ceil(comp.durationInFrames / 2)} ${((Date.now() - t0) / 60000).toFixed(1)} min`); } } });
console.log("FRAMES DONE", ((Date.now() - t0) / 60000).toFixed(1), "min");
