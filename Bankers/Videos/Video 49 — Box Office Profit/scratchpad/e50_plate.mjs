// V49 builder E — renders the six tiles of the booth's first frame → out/plate/t0…t5.png (run by scratchpad/e50_plate.sh, which joins them)
import { bundle } from "@remotion/bundler"; import { selectComposition, renderStill } from "@remotion/renderer"; import path from "path"; import fs from "fs";
fs.mkdirSync("out/plate", { recursive: true }); const serveUrl = await bundle({ entryPoint: path.resolve("scratchpad/e50_plate_entry.tsx"), publicDir: path.resolve("public") }), port = Number(process.env.PORT_STILL ?? 6185), browserExecutable = process.env.CHROME_BIN || undefined;
const composition = await selectComposition({ timeoutInMilliseconds: 300000, serveUrl, id: "E50Plate", port, browserExecutable });
for (let i = 0; i < 6; i++) { await renderStill({ timeoutInMilliseconds: 300000, serveUrl, browserExecutable, composition, frame: i, scale: 1, port, onBrowserLog: (l) => /TRIS|FAIL|rror/.test(l.text) && i === 0 && console.log(l.text), output: path.resolve(`out/plate/t${i}.png`) }); console.log("tile", i); }
fs.rmSync(serveUrl, { recursive: true, force: true });
