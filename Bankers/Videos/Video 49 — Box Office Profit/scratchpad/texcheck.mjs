// V40 rev 3d — THE FONT-RACE SWEEP (Timur, 2026-12-01: the $10,000 straps "glitching" at the start and the end; "do sweeps that avoid this").
// The cause: canvas print (straps, bands, signs, paper) drawn before the house fonts loaded keeps the fallback face in THAT render tab;
// tabs disagree, so consecutive frames swap between two looks of the same surface. A pixel sweep (tabflicker.py) misses small cases under
// camera motion, so this checks the cause: kit.tsx's guard logs "TEXEARLY …" whenever text is drawn on a canvas in a house face that is
// not loaded yet. This renders a still of every scene, each in a FRESH tab (the cold start where the race happens), and refuses on any.
//   node scratchpad/texcheck.mjs [frames…]      (default: one frame per scene across the film)
// Canary first: inputProps.texcanary draws an Anton line at module load on purpose — it MUST be reported, or the guard is not wired.
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";
import path from "path"; import fs from "fs"; import os from "os";
const PORT = Number(process.env.PORT_STILL ?? 5931);
const args = process.argv.slice(2).map(Number).filter((n) => Number.isFinite(n));
const frames = args.length ? args : [60, 170, 330, 445, 520, 625, 700, 780, 860, 1030, 1181, 1509, 1650, 1760, 1920];
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const chromiumOptions = { gl: "swangle" }, browserExecutable = process.env.CHROME_BIN || undefined;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "texcheck-"));
const shot = async (frame, extra = {}) => {
  const inputProps = { solo: "picture", ...extra };
  const composition = await selectComposition({ serveUrl, id: "BoxOfficeProfit", port: PORT, chromiumOptions, inputProps, browserExecutable, timeoutInMilliseconds: 300000 });
  const early = [];
  await renderStill({ serveUrl, composition, frame, scale: 0.25, port: PORT, chromiumOptions, inputProps, browserExecutable, output: path.join(tmp, `t${frame}.png`), timeoutInMilliseconds: 300000,
    onBrowserLog: (l) => { if (l.text.includes("TEXEARLY")) early.push(l.text.slice(0, 200)); } });
  return early;
};
const can = await shot(frames[0], { texcanary: true });
if (!can.some((t) => t.includes("CANARY"))) { console.log("canary NOT reported — the guard is not wired; refusing"); process.exit(2); }
console.log("canary reported ✓");
let bad = 0;
// the default list was written for a longer film: frames past this film's end are left out (they threw before the verdict line)
const dur = (await selectComposition({ serveUrl, id: "BoxOfficeProfit", port: PORT, chromiumOptions, inputProps: { solo: "picture" } })).durationInFrames;
const past = frames.filter((f) => f >= dur);
if (past.length) { console.log(`left out (past the film's ${dur} frames): ${past.join(" ")}`); frames.splice(0, frames.length, ...frames.filter((f) => f < dur)); }
for (const f of frames) {
  const t = Date.now();
  const e = await shot(f);
  bad += e.length;
  console.log(`f${f} ${((Date.now() - t) / 1000).toFixed(0)}s ${e.length ? "EARLY ×" + e.length : "ok"}`);
  for (const x of [...new Set(e)].slice(0, 6)) console.log("   ", x);
}
console.log(bad ? `texcheck: REFUSED — ${bad} canvas text draw(s) before their font loaded` : `texcheck: CLEAN — ${frames.length} scenes, every canvas print drawn with its font loaded`);
try { if (serveUrl.includes("remotion-webpack-bundle")) fs.rmSync(serveUrl, { recursive: true, force: true }); } catch (e) {}
process.exit(bad ? 1 : 0);
