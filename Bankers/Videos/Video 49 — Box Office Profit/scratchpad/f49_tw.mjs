import fs from "fs"; import { createRequire } from "module"; import { pathToFileURL } from "url";
const r = createRequire(fs.realpathSync("node_modules") + "/x.js"); const ot = await import(pathToFileURL(r.resolve("three/examples/jsm/libs/opentype.module.js")).href); const o = ot.default?.parse ? ot.default : ot;
const b = fs.readFileSync("public/fonts/Figtree-ExtraBold.ttf"), f = o.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
for (const s of ["DISNEY'S SHARE", "DEADLINE EST.", "$1.18B", "$2.8B", "TICKETS", "AVENGERS: ENDGAME"]) console.log(s, (f.getAdvanceWidth(s, 1)).toFixed(3), "em; cap .032 m → width", (f.getAdvanceWidth(s, 0.032 / 0.7)).toFixed(3));
