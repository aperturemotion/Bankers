// Figtree ExtraBold outlines (public/fonts/Figtree-ExtraBold.ttf) for the raised letters of the booth header: em = 1, flattened contours
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ot = (await import(R + "/node_modules/three/examples/jsm/libs/opentype.module.js")).default;
const b = fs.readFileSync(R + "/public/fonts/Figtree-ExtraBold.ttf"), f = ot.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)), U = f.unitsPerEm, o = {};
for (const ch of [...new Set("AVENGERS:DOOMSDAY$0123456789,")].sort()) {
  const g = f.charToGlyph(ch), C = []; let c = null, p = [0, 0]; const n = (v) => +(v / U).toFixed(4);
  for (const q of g.path.commands) {
    if (q.type === "M") { c = [[q.x, q.y]]; C.push(c); } else if (q.type === "L") c.push([q.x, q.y]);
    else if (q.type === "Q") for (let i = 1; i <= 7; i++) { const t = i / 7, s = 1 - t; c.push([s * s * p[0] + 2 * s * t * q.x1 + t * t * q.x, s * s * p[1] + 2 * s * t * q.y1 + t * t * q.y]); }
    else if (q.type === "C") for (let i = 1; i <= 8; i++) { const t = i / 8, s = 1 - t; c.push([s ** 3 * p[0] + 3 * s * s * t * q.x1 + 3 * s * t * t * q.x2 + t ** 3 * q.x, s ** 3 * p[1] + 3 * s * s * t * q.y1 + 3 * s * t * t * q.y2 + t ** 3 * q.y]); }
    if (q.type !== "Z") p = [q.x, q.y];
  }
  for (const k of C) while (k.length > 1 && Math.hypot(k[0][0] - k.at(-1)[0], k[0][1] - k.at(-1)[1]) < 1) k.pop();
  o[ch] = { w: n(g.advanceWidth), c: C.filter((k) => k.length > 2).map((k) => k.flatMap(([x, y]) => [n(x), n(y)])) };
}
fs.writeFileSync(R + "/src/w3d/a51_glyphs.ts", "// made by scratchpad/a51_glyphs.mjs: Figtree 800 outlines (em = 1), contours as x, y pairs\nexport const GLYPH: Record<string, { w: number; c: number[][] }> = " + JSON.stringify(o) + ";\n");
console.log(Object.entries(o).map(([k, v]) => k + ":" + v.w + "/" + v.c.length).join(" "));
