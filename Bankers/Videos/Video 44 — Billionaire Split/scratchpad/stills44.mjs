import {renderStill, selectComposition} from "@remotion/renderer";
import fs from "fs";
const [b, out] = [process.argv[2], process.argv[3]];
const frames = fs.readFileSync(process.argv[4], "utf8").trim().split(/\s+/).map(Number);
const comp = await selectComposition({serveUrl: b, id: "BillionaireSplit", inputProps: {}});
for (const f of frames) { await renderStill({composition: comp, serveUrl: b, output: `${out}/f${String(f).padStart(4,"0")}.png`, frame: f, scale: 0.5}); console.log(f); }
