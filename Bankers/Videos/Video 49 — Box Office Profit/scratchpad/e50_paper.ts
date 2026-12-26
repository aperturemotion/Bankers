// @ts-nocheck
// V49 builder E: node check of the bill's slide: brass/paper distance at every frame, and an SVG strip of the poses. npx esbuild → node
import * as T from "../src/w3d/e50_tray"; import fs from "fs";
const n = +(process.argv[2] || 32), a = T.slide(n, 22); let worst = 9, stretch = 0; const S = [];
a.forEach((r, f) => { let m = 9, hi = -9, L = 0; for (let i = 0; i <= T.NS; i++) { const z = r[i * 2], y = r[i * 2 + 1]; m = Math.min(m, y - T.H(0, z)); hi = Math.max(hi, y - T.H(0, z)); if (i) L += Math.hypot(z - r[i * 2 - 2], y - r[i * 2 - 1]); }
  // also between the nodes
  for (let i = 0; i < T.NS; i++) for (const t of [0.25, 0.5, 0.75]) { const z = r[i * 2] * (1 - t) + r[i * 2 + 2] * t, y = r[i * 2 + 1] * (1 - t) + r[i * 2 + 3] * t; m = Math.min(m, y - T.H(0, z)); }
  worst = Math.min(worst, m); stretch = Math.max(stretch, Math.abs(L / T.BH - 1)); if (f % 3 === 0 || f > n) console.log(f, "min gap mm", (m * 1000).toFixed(3), "max", (hi * 1000).toFixed(2), "z", r[0].toFixed(4), "→", r[T.NS * 2].toFixed(4), "y front", (r[T.NS * 2 + 1] * 1000).toFixed(2)); });
console.log("worst gap", (worst * 1000).toFixed(3), "mm; stretch", (stretch * 100).toFixed(2), "%");
let s = `<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1400" style="background:#fff">`; const X = (z) => (z + 0.21) * 3600, sel = [...Array(12)].map((_, i) => Math.round((i / 11) * (n + 14)));
sel.forEach((f, q) => { const Y = (y) => 70 + q * 112 - y * 2400; let p = ""; for (let z = -0.21; z < 0.2; z += 0.001) p += `${p ? "L" : "M"}${X(z)} ${Y(T.H(0, z))}`; s += `<path d="${p}" fill="none" stroke="#b80" stroke-width="2"/>`; p = ""; const r = a[f]; for (let i = 0; i <= T.NS; i++) p += `${p ? "L" : "M"}${X(r[i * 2])} ${Y(r[i * 2 + 1])}`; s += `<path d="${p}" fill="none" stroke="#063" stroke-width="2.4"/><text x="8" y="${Y(0) - 8}" font-size="18">${f}</text>`; });
fs.writeFileSync("/home/user/m49/E/out/slide.svg", s + "</svg>");
