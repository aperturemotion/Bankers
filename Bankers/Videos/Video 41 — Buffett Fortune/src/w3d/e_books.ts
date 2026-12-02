// @ts-nocheck
// ★ V40 rev 1 builder E — THE DEALER'S BOOKS (Timur, 2026-11-30: "make the books a lot more detailed and realistic"): every album and
//   reference book on the shelves is its own volume — varied heights, thicknesses and depths, set a few mm apart and sometimes pushed back,
//   the odd short stack lying flat — merged into ONE mesh per shelf with ONE atlas texture (31 different spines + a page-block cell):
//   cloth and leather spines with grain, raised bands, gilt rules, a title label (gilt type, set vertically, or across on a flat book),
//   volume numerals, a publisher line at the foot, rubbed edges and shelf wear. Titles are generic philatelic/numismatic subjects.
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const SERIF = `"Liberation Serif", "Times New Roman", serif`;
const SANS = `"Liberation Sans", "Arial", sans-serif`;
const COLS = 16, ROWS = 2, CW = 128, CH = 512;
const TITLES = [
  "U.S. STAMPS 1847–1940", "U.S. STAMPS 1941–1975", "COMMEMORATIVES", "AIR MAIL ISSUES", "PLATE BLOCKS", "FIRST DAY COVERS",
  "POSTAL HISTORY", "COINS OF THE WORLD", "U.S. COINS", "SILVER DOLLARS", "HALF DOLLARS", "AUTOGRAPHS", "STAMP ALBUM", "STAMP ALBUM",
  "PRECANCELS", "REVENUE STAMPS", "CANADA", "GREAT BRITAIN", "BOOKLET PANES", "TOKENS & MEDALS", "POSTAL CARDS", "COIL STAMPS",
  "EARLY AMERICAN COPPER", "PAPER MONEY", "STAMP ALBUM", "WORLD STAMPS", "COLLECTOR'S GUIDE", "POSTMARKS", "TERRITORIALS", "COVERS",
  "SPECIALIZED U.S.",
];
const CLOTH = ["#1E3A6B", "#5A2328", "#1F4A3A", "#2C2F45", "#203C78", "#4A3420", "#18305A", "#3B2A4E", "#6B4A2A", "#12233F", "#24452F", "#7A2E2E"];
export const bookAtlas = () => canvasTex("e_bk_atlas", COLS * CW, ROWS * CH, (c, w, h) => {
  for (let i = 0; i < COLS * ROWS; i++) {
    const x0 = (i % COLS) * CW, y0 = Math.floor(i / COLS) * CH;
    if (i === COLS * ROWS - 1) {   // the page block: cream with the leaves' fine lines
      c.fillStyle = "#E9E0C8"; c.fillRect(x0, y0, CW, CH);
      for (let k = 0; k < 120; k++) { c.fillStyle = `rgba(120,100,70,${0.06 + rnd(k) * 0.1})`; c.fillRect(x0 + rnd(k + 3) * CW, y0, 1, CH); }
      continue;
    }
    const col = CLOTH[(i * 7) % CLOTH.length], leather = i % 3 === 0;
    c.fillStyle = col; c.fillRect(x0, y0, CW, CH);
    // grain + the round of the spine (lighter middle, dark edges), rubbed corners
    for (let k = 0; k < 900; k++) { c.fillStyle = `rgba(${rnd(k + i) < 0.5 ? "0,0,0" : "255,255,255"},${0.03 + rnd(k * 3 + i) * 0.05})`; c.fillRect(x0 + rnd(k + i * 7) * CW, y0 + rnd(k * 5 + i) * CH, leather ? 2 : 1.5, leather ? 2 : 3); }
    const g = c.createLinearGradient(x0, 0, x0 + CW, 0); g.addColorStop(0, "rgba(0,0,0,0.45)"); g.addColorStop(0.3, "rgba(255,255,255,0.06)"); g.addColorStop(0.55, "rgba(255,255,255,0.1)"); g.addColorStop(1, "rgba(0,0,0,0.5)");
    c.fillStyle = g; c.fillRect(x0, y0, CW, CH - 36);
    c.fillStyle = "rgba(255,240,220,0.08)"; c.fillRect(x0, y0, CW, 8); c.fillRect(x0, y0 + CH - 46, CW, 10);
    const gold = "rgba(214,182,108,0.92)";
    // raised bands with gilt rules (leather) / gilt rules only (cloth)
    const bands = leather ? [70, 150, 330, 410] : [40, 420];
    bands.forEach((by) => { if (leather) { c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(x0, y0 + by + 6, CW, 4); c.fillStyle = "rgba(255,255,255,0.12)"; c.fillRect(x0, y0 + by - 4, CW, 4); } c.fillStyle = gold; c.fillRect(x0 + 8, y0 + by - 1, CW - 16, 2.5); c.fillRect(x0 + 8, y0 + by + 4, CW - 16, 1.2); });
    // the title label and the title (set vertically, reading bottom-to-top like a US spine… top-to-bottom)
    const ly0 = leather ? 160 : 70, ly1 = leather ? 320 : 360;
    if (leather) { c.fillStyle = i % 2 ? "#1A1410" : "#6E1E1E"; c.fillRect(x0 + 12, y0 + ly0, CW - 24, ly1 - ly0); c.strokeStyle = gold; c.lineWidth = 2; c.strokeRect(x0 + 16, y0 + ly0 + 4, CW - 32, ly1 - ly0 - 8); }
    const t = TITLES[i % TITLES.length];
    c.save(); c.translate(x0 + CW / 2, y0 + (ly0 + ly1) / 2); c.rotate(Math.PI / 2);
    let px = 46; c.font = `700 ${px}px ${SERIF}`; while (c.measureText(t).width > ly1 - ly0 - 20 && px > 18) { px -= 2; c.font = `700 ${px}px ${SERIF}`; }
    c.fillStyle = gold; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, 0, 0); c.restore();
    // a volume numeral and the publisher line at the foot
    if (t === "STAMP ALBUM" || i % 4 === 1) { c.font = `700 30px ${SERIF}`; c.fillStyle = gold; c.textAlign = "center"; c.fillText(["I", "II", "III", "IV"][i % 4], x0 + CW / 2, y0 + (leather ? 380 : 400)); }
    c.font = `700 15px ${SANS}`; c.fillStyle = "rgba(214,182,108,0.8)"; c.textAlign = "center"; c.fillText(i % 2 ? "PHILATELIC" : "NUMISMATIC", x0 + CW / 2, y0 + CH - 58);
    // the foot strip (plain cloth: used for the boards' sides)
    c.fillStyle = col; c.fillRect(x0, y0 + CH - 36, CW, 36);
  }
});
const cellUV = (i) => { const x0 = (i % COLS) / COLS, y0 = Math.floor(i / COLS) / ROWS; return { u0: x0, u1: x0 + 1 / COLS, v0: 1 - y0 - 1 / ROWS, v1: 1 - y0 }; };   // flipY: canvas top = v 1
/**
 * one shelf of books: books stand along x in [x0, x1] on a board at height y (their bottoms at y), backs near z = zBack, spines facing +z.
 * Returns a merged BufferGeometry (uvs into bookAtlas()).
 */
export const shelfBooks = (seed, x0, x1, y, zBack, maxH, maxD) => {
  const parts = [];
  const add = (w, h, d, cx, cy, cz, cell, flat = false) => {
    const g = new THREE.BoxGeometry(w, h, d);
    const uv = g.attributes.uv, C = cellUV(cell), P = cellUV(COLS * ROWS - 1);
    const foot = { u0: C.u0, u1: C.u1, v0: C.v0, v1: C.v0 + (36 / CH) * (1 / ROWS) };
    for (let f = 0; f < 6; f++) {
      const r = f === 4 ? C : f === 2 ? P : foot;   // +z = the spine; +y = the page block; the rest = cloth
      for (let k = 0; k < 4; k++) { const i = f * 4 + k; let u = uv.getX(i), v = uv.getY(i);
        uv.setXY(i, r.u0 + u * (r.u1 - r.u0), r.v0 + v * (r.v1 - r.v0)); }
    }
    if (flat) { g.rotateZ(Math.PI / 2); }
    g.translate(cx, cy, cz);
    parts.push(g.toNonIndexed());
  };
  let x = x0 + 0.004, k = 0;
  const stackAt = rnd(seed * 13 + 1) < 0.6 ? x0 + (x1 - x0) * (0.55 + 0.3 * rnd(seed + 2)) : 1e9;
  while (x < x1 - 0.03) {
    if (x > stackAt && x < stackAt + 0.03) {   // a short stack lying flat (3 volumes)
      let yy = y; const sw = 0.24 + 0.04 * rnd(seed + 5);
      if (x + sw > x1) break;
      for (let s = 0; s < 3; s++) { const th = 0.035 + 0.02 * rnd(seed * 3 + s); const d = 0.17 + 0.04 * rnd(seed + s * 7);
        add(th, sw - s * 0.012, d, x + sw / 2 + (rnd(seed + s) - 0.5) * 0.01, yy + th / 2, zBack + d / 2, (seed * 5 + s * 3 + 11) % 31, true); yy += th + 0.0006; }
      x += sw + 0.012; continue;
    }
    const w = 0.028 + 0.045 * rnd(seed * 31 + k), h = maxH * (0.72 + 0.27 * rnd(seed * 17 + k * 3)), d = maxD * (0.78 + 0.2 * rnd(seed * 7 + k));
    const back = 0.006 + 0.02 * rnd(seed * 11 + k * 5);   // some sit further back
    add(w, h, d, x + w / 2, y + h / 2 + 0.0005, zBack + back + d / 2, (seed * 7 + k * 5) % 31);
    x += w + 0.0015 + 0.004 * rnd(seed + k * 9); k++;
  }
  const merged = mergeGeometries(parts, false);
  merged.computeBoundingSphere();
  return merged;
};
