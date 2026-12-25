// @ts-nocheck
// ★ V49 builder C — does the paper ever touch the machine? Every frame of the window, the strip's surface sampled every 5 mm × 11 across, in the machine's own axes, against its solids.
import { stripPoint } from "../src/w3d/b49_paper";
import { SOLIDS, toL, LIP } from "../src/w3d/c50_lay";
import { paperAt, AT, SLOT, S_FLAT, HW, DOOR } from "../src/w3d/b49_lay";
const { s, e } = AT(); let worst = {}, hits = 0, n = 0;
for (let f = s; f <= e; f++) { const P = Math.min(paperAt(f), S_FLAT + 1.2); for (let L = LIP - SLOT.y; L <= P; L += 0.01) for (let j = 0; j <= 10; j += 2) { const p = toL(stripPoint(L, j / 10 - 0.5, f)); n++;
  for (const [k, x0, x1, y0, y1, z0, z1] of SOLIDS) { const dx = Math.max(x0 - p[0], p[0] - x1), dy = Math.max(y0 - p[1], p[1] - y1), dz = Math.max(z0 - p[2], p[2] - z1), d = Math.max(dx, dy, dz); if (d < 0) { hits++; if (hits < 12) console.log("HIT", k, "f", f, "s", L.toFixed(3), p.map((v) => v.toFixed(4)).join(" ")); } const c = Math.hypot(Math.max(0, dx), Math.max(0, dy), Math.max(0, dz)); if (!(k in worst) || c < worst[k][0]) worst[k] = [c, f, L.toFixed(3)]; } } }
console.log("samples", n, "hits", hits); for (const [k, v] of Object.entries(worst)) console.log(k.padEnd(16), "nearest", (v[0] * 1000).toFixed(1), "mm at frame", v[1], "s", v[2]);
// the doorway: drapes, frame
let dn = 1e9; for (let f = s; f <= e; f++) { const P = paperAt(f); for (let L = S_FLAT + 3; L <= P; L += 0.02) for (const v of [-0.5, 0, 0.5]) { const p = stripPoint(L, v, f); if (p[0] > HW - 0.2 && p[0] < HW + 0.7) { const m = Math.min(p[2] + 0.34, 0.10 - p[2]); if (m < dn) dn = m; } } } console.log("doorway: least room to the drapes' edges", (dn * 1000).toFixed(0), "mm");
