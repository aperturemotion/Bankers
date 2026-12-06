// rev 22: stills from a PREBUILT bundle (no per-run 400-MB public copy): node scratchpad/stills22.mjs <bundleDir> <outDir> [--scale s] f1 f2 …
import { selectComposition, renderStill } from "@remotion/renderer";
import path from "path"; import fs from "fs";
const [serveUrl, outd, ...args] = process.argv.slice(2); let scale = 0.25; const frames = [];
for (let i = 0; i < args.length; i++) { if (args[i] === "--scale") { scale = parseFloat(args[++i]); continue; } frames.push(parseInt(args[i], 10)); }
fs.mkdirSync(outd, { recursive: true });
const PORT = 3962;
const composition = await selectComposition({ serveUrl, id: "HuangMinute", port: PORT, inputProps: { solo: "picture" } });
for (const frame of frames) {
  await renderStill({ serveUrl, composition, frame, scale, port: PORT, imageFormat: "jpeg", jpegQuality: 82, inputProps: { solo: "picture" }, output: path.resolve(`${outd}/f${String(frame).padStart(4, "0")}.jpg`), timeoutInMilliseconds: 120000,
    onBrowserLog: (l) => { if (l.type === "error") console.log("BROWSER", l.text.slice(0, 200)); } });
}
console.log("done", frames.length);
