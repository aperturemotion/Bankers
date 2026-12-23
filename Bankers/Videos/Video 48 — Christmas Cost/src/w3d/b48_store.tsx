// @ts-nocheck
// ★ V48 builder B — THE GROCERY-AND-GIFT STORE: steel gondola runs on both sides of a centre aisle (five shelves a side, real packaged goods
//   with invented generic words), end caps, a tiled floor, a T-bar ceiling with light panels, evergreen garlands hung from ceiling hooks and
//   along the shelf tops, a decorated tree at the aisle's end and the hanging digital aisle sign (CHRISTMAS BASKET → 13 CATEGORIES).
//   Local metres, y up; the till lane (b48_till) stands in front at z ≈ 0; the aisles run away toward −z.
import React from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01, smoother } from "./kit";
import { bevelBox } from "./mx";
import { T, TN, S, once, inst, mtx, merge, at, lathe, fit, flake, fir, garland, Bow, bowGeo, velvet, V3 } from "./b48_kit";
import { boxG, planeG, mergeBoxes, Blob } from "./req_kit";

export const AC = -0.74;                        // the centre aisle's x
export const RUN = { z0: -2.75, z1: -16.2, half: 0.45, aisle: 1.0, h: 1.86, ys: [0.16, 0.54, 0.9, 1.24, 1.55] };
export const RUNS = [-4.35, -1.45, 1.45, 4.35].map((k) => AC + k);   // −5.45 −2.55 0.35 3.25
export const CEIL = 3.7;
export const SIGN = { x: AC, y: 2.5, z: -5.85, w: 2.34, h: 1.04 };

// ── the packages ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// [id, kind, w, h, d, name, sub, bg, bg2, ink, art, artColour, glass]
const G = [
  ["cocoa", "box", 0.13, 0.19, 0.07, "COCOA", "HOT CHOCOLATE", "#5A2E1C", "#7A4128", "#FFF3DF", "mug", "#FFF3DF"],
  ["cook", "box", 0.2, 0.15, 0.07, "COOKIES", "BUTTER BAKED", "#C23A2F", "#A32A24", "#FFF6E4", "cookie", "#E9B872"],
  ["cereal", "box", 0.19, 0.28, 0.065, "CORN FLAKES", "CRISPY CEREAL", "#F2C544", "#E8A92C", "#123A73", "bowl", "#FFFFFF"],
  ["oats", "box", 0.17, 0.25, 0.07, "OATS", "WHOLE GRAIN", "#1F5BA8", "#174987", "#FFFFFF", "wheat", "#F2D489"],
  ["pasta", "box", 0.1, 0.26, 0.05, "PASTA", "SPAGHETTI", "#2A6EBB", "#1C549A", "#FFFFFF", "wheat", "#F4D98F"],
  ["crack", "box", 0.21, 0.17, 0.065, "CRACKERS", "SEA SALT", "#EFE7D3", "#E0D2B2", "#8A2A20", "cookie", "#D59A52"],
  ["tea", "box", 0.14, 0.09, 0.07, "TEA", "WINTER SPICE", "#1F6B52", "#155040", "#FFF3D9", "leaf", "#CFE8B4"],
  ["mix", "box", 0.15, 0.21, 0.055, "PANCAKE MIX", "GOLDEN", "#E9EEF6", "#C9D6EA", "#1C4C8F", "cookie", "#E1A24F"],
  ["choc", "box", 0.24, 0.16, 0.05, "CHOCOLATES", "ASSORTED", "#4A1420", "#6D1E2E", "#F2D9A2", "bowtie", "#E3B65A"],
  ["candyb", "box", 0.18, 0.12, 0.05, "CANDY CANES", "PEPPERMINT", "#FFFFFF", "#F1E3E3", "#C0262F", "cane", "#C0262F"],
  ["lights", "box", 0.22, 0.17, 0.09, "TREE LIGHTS", "WARM WHITE", "#0E2F62", "#0A234B", "#FFE2A6", "bulbs", "#FFC96A"],
  ["orna", "box", 0.24, 0.19, 0.1, "ORNAMENTS", "GLASS", "#B3CEEF", "#8FB4E2", "#0E2F62", "ball", "#B9252F"],
  ["puz", "box", 0.28, 0.2, 0.055, "PUZZLE", "SNOWY VILLAGE", "#2E7CC9", "#1D5FA5", "#FFFFFF", "fir", "#E8F3FF"],
  ["train", "box", 0.3, 0.2, 0.11, "TOY TRAIN", "WOODEN SET", "#D94F3A", "#B53A28", "#FFF4DE", "train", "#FFF4DE"],
  ["game", "box", 0.27, 0.27, 0.06, "BOARD GAME", "FAMILY NIGHT", "#2B8C6B", "#1D6B51", "#FFFFFF", "star", "#F7D36B"],
  ["candle", "box", 0.1, 0.13, 0.1, "CANDLE", "FIR AND CEDAR", "#EDE6D8", "#D9CDB6", "#24482E", "fir", "#2F5A3A"],
  ["soup", "can", 0.075, 0.11, 0, "SOUP", "TOMATO", "#C7362C", "#FFFFFF", "#FFFFFF", "leaf", "#2F7A45"],
  ["cran", "can", 0.078, 0.112, 0, "CRANBERRY", "SAUCE", "#8F1D36", "#F7E3E3", "#FFFFFF", "ball", "#C0263F"],
  ["pump", "can", 0.082, 0.118, 0, "PUMPKIN", "PUREE", "#E07A25", "#FFF1DC", "#FFFFFF", "leaf", "#2F5A3A"],
  ["bean", "can", 0.075, 0.11, 0, "GREEN BEANS", "CUT", "#2F7A45", "#EAF5E2", "#FFFFFF", "leaf", "#2F7A45"],
  ["corn", "can", 0.075, 0.11, 0, "SWEET CORN", "GOLDEN", "#1D57A3", "#FFF6D0", "#FFFFFF", "wheat", "#D9A21C"],
  ["cider", "bot", 0.08, 0.29, 0, "CIDER", "SPARKLING", "#EFE3C4", "#D9C592", "#24482E", "ball", "#B9252F", "#2F5A35"],
  ["syrup", "bot", 0.075, 0.24, 0, "SYRUP", "MAPLE", "#F3E2C0", "#E2C48C", "#7A3B16", "leaf", "#C0502A", "#6A2E12"],
  ["oil", "bot", 0.07, 0.28, 0, "OLIVE OIL", "EXTRA VIRGIN", "#F2F0DC", "#D8D8A8", "#3E5A22", "leaf", "#6D8A34", "#8C8A2A"],
];
const art = (c, k, x, y, r, col) => {
  c.save(); c.fillStyle = col; c.strokeStyle = col; c.lineWidth = r * 0.12; c.lineCap = "round";
  const circ = (X, Y, R) => { c.beginPath(); c.arc(X, Y, R, 0, 7); c.fill(); };
  if (k === "cookie") for (const [dx, dy, q] of [[-0.62, 0.1, 0.62], [0.55, 0.2, 0.6], [0, -0.32, 0.66]]) { c.fillStyle = col; circ(x + dx * r, y + dy * r, q * r); c.fillStyle = "rgba(70,30,12,0.85)"; for (let i = 0; i < 9; i++) { const a = i * 2.4, R = q * r * 0.75 * Math.sqrt(i / 9); circ(x + dx * r + Math.cos(a) * R, y + dy * r + Math.sin(a) * R, r * 0.055); } }
  else if (k === "mug") { c.beginPath(); c.roundRect(x - r * 0.6, y - r * 0.4, r * 1.1, r * 1.1, r * 0.18); c.fill(); c.lineWidth = r * 0.16; c.beginPath(); c.arc(x + r * 0.55, y + r * 0.12, r * 0.3, -1.4, 1.4); c.stroke(); c.lineWidth = r * 0.08; for (const d of [-0.35, -0.05, 0.25]) { c.beginPath(); c.moveTo(x + d * r, y - r * 0.55); c.bezierCurveTo(x + (d + 0.2) * r, y - r * 0.75, x + (d - 0.2) * r, y - r * 0.9, x + d * r, y - r * 1.1); c.stroke(); } }
  else if (k === "bowl") { c.fillStyle = "#D98B25"; for (let i = 0; i < 16; i++) { c.beginPath(); c.ellipse(x + (rnd(i) - 0.5) * r * 1.5, y - r * 0.12 - rnd(i * 3) * r * 0.32, r * 0.17, r * 0.1, i, 0, 7); c.fill(); } c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI); c.fill(); c.fillStyle = "#1F5BA8"; c.fillRect(x - r * 0.93, y + r * 0.14, r * 1.86, r * 0.12); }
  else if (k === "wheat") { for (const d of [-0.35, 0, 0.35]) { c.beginPath(); c.moveTo(x + d * r * 0.3, y + r); c.lineTo(x + d * r * 1.3, y - r * 0.8); c.stroke(); for (let i = 0; i < 6; i++) { const t = i / 6, px = x + d * r * (0.3 + 1.0 * (0.45 + t * 0.55)), py = y + r - 1.8 * r * (0.45 + t * 0.55); for (const s of [-1, 1]) { c.beginPath(); c.ellipse(px + s * r * 0.11, py, r * 0.07, r * 0.15, s * 0.5, 0, 7); c.fill(); } } } }
  else if (k === "leaf") { for (const a of [-0.7, 0, 0.7]) { c.save(); c.translate(x, y + r * 0.7); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(r * 0.45, -r * 0.7, 0, -r * 1.5); c.quadraticCurveTo(-r * 0.45, -r * 0.7, 0, 0); c.fill(); c.restore(); } }
  else if (k === "ball") for (const [dx, q] of [[-0.6, 0.5], [0.6, 0.5], [0, 0.62]]) { const g = c.createRadialGradient(x + dx * r - q * r * 0.35, y - q * r * 0.35, 0, x + dx * r, y, q * r); g.addColorStop(0, "#FFFFFF"); g.addColorStop(0.35, col); g.addColorStop(1, "#4A0C14"); c.fillStyle = g; circ(x + dx * r, y, q * r); c.fillStyle = "#D8B45A"; c.fillRect(x + dx * r - r * 0.09, y - q * r - r * 0.12, r * 0.18, r * 0.15); }
  else if (k === "fir") { fir(c, x - r * 0.75, y + r, r * 1.5, col); fir(c, x + r * 0.7, y + r, r * 1.6, col); fir(c, x, y + r, r * 2.1, col); }
  else if (k === "star") { c.beginPath(); for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, R = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } c.fill(); }
  else if (k === "bulbs") { c.beginPath(); c.moveTo(x - r * 1.6, y - r * 0.4); c.quadraticCurveTo(x, y + r * 0.5, x + r * 1.6, y - r * 0.4); c.stroke(); for (let i = -2; i <= 2; i++) circ(x + i * r * 0.62, y + r * 0.42 - Math.abs(i) * r * 0.2, r * 0.2); }
  else if (k === "cane") for (const s of [-1, 1]) { c.save(); c.translate(x, y); c.scale(s, 1); c.rotate(0.35); c.lineWidth = r * 0.26; c.strokeStyle = col; c.beginPath(); c.moveTo(0, r); c.lineTo(0, -r * 0.4); c.arc(r * 0.36, -r * 0.4, r * 0.36, Math.PI, 0); c.stroke(); c.strokeStyle = "#FFFFFF"; c.setLineDash([r * 0.12, r * 0.22]); c.lineWidth = r * 0.2; c.stroke(); c.restore(); }
  else if (k === "bowtie") { for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + s * r * 1.1, y - r * 0.9, x + s * r * 1.1, y); c.quadraticCurveTo(x + s * r * 1.1, y + r * 0.7, x, y); c.fill(); } circ(x, y, r * 0.2); }
  else if (k === "train") { c.fillRect(x - r, y - r * 0.1, r * 1.3, r * 0.6); c.fillRect(x + r * 0.25, y - r * 0.75, r * 0.7, r * 1.25); c.fillRect(x - r * 0.8, y - r * 0.6, r * 0.25, r * 0.5); for (const d of [-0.7, -0.15, 0.6]) circ(x + d * r, y + r * 0.65, r * 0.26); }
  c.restore();
};
// one canvas per product: front (u 0…0.5), side (0.5…0.75), top (0.75…1)
const pkgTex = (g) => canvasTex("b48pkg_" + g[0], 1024, 768, (c, W, H) => {
  const [, , w, h, d, name, sub, bg, bg2, ink, ar, arc] = g;
  const face = (x0, fw, isFront) => {
    c.save(); c.beginPath(); c.rect(x0, 0, fw, H); c.clip();
    const fW = H * (isFront ? w / h : d / h); c.translate(x0, 0); c.scale(fw / fW, 1);     // drawn in the face's own aspect
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, bg); gr.addColorStop(1, bg2); c.fillStyle = gr; c.fillRect(0, 0, fW, H);
    const m = Math.min(fW, H) * 0.05;
    c.strokeStyle = ink; c.globalAlpha = 0.55; c.lineWidth = m * 0.18; c.strokeRect(m, m, fW - 2 * m, H - 2 * m); c.globalAlpha = 1;
    if (isFront) {
      art(c, ar, fW / 2, H * 0.68, Math.min(fW * 0.24, H * 0.2), arc);
      fit(c, name, fW / 2, H * 0.36, Math.min(H * 0.26, fW * 0.5), fW * 0.84, { color: ink });
      fit(c, sub, fW / 2, H * 0.36 + Math.min(H * 0.1, fW * 0.13), Math.min(H * 0.075, fW * 0.1), fW * 0.7, { color: ink, w: 600, track: 0.08 });
    } else { c.translate(fW / 2, H / 2); c.rotate(-Math.PI / 2); fit(c, name, 0, fW * 0.14, fW * 0.42, H * 0.8, { color: ink }); }
    c.restore();
  };
  face(0, W * 0.5, true); face(W * 0.5, W * 0.25, false);
  c.fillStyle = bg; c.fillRect(W * 0.75, 0, W * 0.25, H); fit(c, name, W * 0.875, H / 2 + 25, 70, W * 0.21, { color: ink });
});
const wrapTex = (g) => canvasTex("b48wrap_" + g[0], 2048, 512, (c, W, H) => {   // a can / bottle label: the name three times round
  const [, kind, , , , name, sub, bg, bg2, ink, ar, arc] = g;
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  if (kind === "can") { c.fillStyle = bg2; c.fillRect(0, H * 0.62, W, H * 0.38); }
  for (let i = 0; i < 3; i++) {
    const x = ((i + 0.5) * W) / 3;
    fit(c, name, x, H * 0.4, H * 0.3, W * 0.28, { color: ink }); fit(c, sub, x, H * 0.54, H * 0.1, W * 0.2, { color: ink, w: 600, track: 0.1 });
    art(c, ar, x, H * 0.79, H * 0.13, arc);
  }
});
const boxPk = () => once("boxPk", () => {
  const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0, 0.5, 0); const uv = g.attributes.uv;
  const span = [[0.5, 0.75], [0.5, 0.75], [0.76, 0.99], [0.76, 0.99], [0, 0.5], [0, 0.5]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const j = f * 4 + i; uv.setX(j, span[f][0] + uv.getX(j) * (span[f][1] - span[f][0])); }
  return g;
});
const canGeo = () => once("canGeo", () => { const b = new THREE.CylinderGeometry(0.5, 0.5, 0.93, 20, 1, true); b.translate(0, 0.5, 0); return b; });
const canTop = () => once("canTop", () => merge([at(new THREE.CylinderGeometry(0.47, 0.47, 0.99, 20), [0, 0.5, 0]), at(new THREE.TorusGeometry(0.485, 0.02, 4, 18), [0, 0.985, 0], [Math.PI / 2, 0, 0]), at(new THREE.TorusGeometry(0.485, 0.02, 4, 18), [0, 0.02, 0], [Math.PI / 2, 0, 0])]));
const bottleGeo = () => once("botGeo", () => lathe([[0, 0], [0.46, 0], [0.5, 0.02], [0.5, 0.56], [0.44, 0.65], [0.2, 0.78], [0.17, 0.92], [0.2, 0.925], [0.2, 0.95], [0, 0.955]], 24));
const botLab = () => once("botLab", () => { const g = new THREE.CylinderGeometry(0.507, 0.507, 0.34, 24, 1, true); g.translate(0, 0.32, 0); return g; });
const botCap = () => once("botCap", () => { const g = new THREE.CylinderGeometry(0.21, 0.21, 0.1, 16); g.translate(0, 0.955, 0); return g; });

const buildGoods = () => once("goods", () => {
  const by = G.map(() => []), tags = [[], [], []];
  const cats = [[2, 3, 4, 5, 7, 1], [16, 17, 18, 19, 20], [21, 22, 23, 0, 6], [8, 9, 1, 15, 0], [10, 11, 12, 13, 14]];
  // place(u along the shelf, y, depth from the shelf's front edge inward, yaw jitter) → matrix
  const fill = (len, place, seed, dense) => {
    RUN.ys.forEach((y0, s) => {
      const room = (RUN.ys[s + 1] ?? RUN.h + 0.12) - y0 - 0.05, dy = y0 + 0.017; let u = 0.03, k = 0;
      while (u < len - 0.12 && k < 400) {
        const sd = seed * 131 + s * 17 + k * 7; k++;
        const cat = cats[Math.floor(rnd(sd) * cats.length)], ti = cat[Math.floor(rnd(sd + 3) * cat.length)], g = G[ti];
        const [w, h, d] = [g[2], g[3], g[4] || g[2]]; if (h > room) continue;
        const nf = 2 + Math.floor(rnd(sd + 5) * 3), st = g[1] === "bot" ? 1 : Math.max(1, Math.min(3, Math.floor(room / h)));
        const u0 = u;
        for (let n = 0; n < nf && u + w < len - 0.02; n++, u += w + 0.008) {
          const tall = st > 1 && rnd(sd + n * 13) < 0.22 ? st - 1 : st;            // a shopper has taken one from the top
          for (let q = 0; q < tall; q++) for (let dd = 0; dd < (dense ? 2 : 1); dd++) {
            if (dd && q) continue;
            const j = rnd(sd + n * 3 + q * 5);
            by[ti].push([place(u + w / 2, dy + q * (h + 0.001), 0.015 + 0.012 * j + dd * (d + 0.02) + d / 2, (j - 0.5) * 0.07), w, h, d]);
          }
        }
        tags[k % 3].push(place((u0 + u) / 2, y0 - 0.0105, -0.0095, 0));
        u += 0.02 + rnd(sd + 9) * 0.03;
      }
    });
  };
  RUNS.forEach((cx, r) => {
    const L = RUN.z0 - RUN.z1 - 0.95;
    for (const sd of [-1, 1]) {                          // sd = +1: faces +x
      if (!((r === 1 && sd > 0) || ((r === 2 || r === 3) && sd < 0))) continue;      // the other faces never come into this camera
      fill(L, (u, y, d, j) => mtx([cx + sd * (RUN.half - d), y, RUN.z0 - 0.5 - u], [0, (sd * Math.PI) / 2 + j, 0]), r * 2 + (sd > 0 ? 1 : 0) + 1, r === 1 || r === 2);
    }
    if (r) fill(0.92, (u, y, d, j) => mtx([cx - 0.46 + u, y, RUN.z0 - d], [0, j, 0]), 40 + r, true);   // the end cap, facing +z
  });
  const grp = new THREE.Group();
  G.forEach((g, i) => {
    if (!by[i].length) return;
    const ms = by[i].map(([m, w, h, d]) => m.clone().multiply(mtx([0, 0, 0], [0, 0, 0], [w, h, d])));
    if (g[1] === "box") { grp.add(inst("pk" + g[0], boxPk(), new THREE.MeshStandardMaterial({ map: pkgTex(g), roughness: 0.5, normalMap: T("painted_plaster_wall", 1).normalMap, normalScale: new THREE.Vector2(0.12, 0.12) }), ms)); return; }
    // a cylinder's u = 0.5 faces −z: turn the middle name to the shelf's front (+z), a few degrees off as shoppers leave them
    const mr = ms.map((m, q) => m.clone().multiply(mtx([0, 0, 0], [0, Math.PI + (rnd(q) - 0.5) * 0.4, 0])));
    if (g[1] === "can") { grp.add(inst("pc" + g[0], canGeo(), new THREE.MeshStandardMaterial({ map: wrapTex(g), roughness: 0.42 }), mr)); grp.add(inst("pt" + g[0], canTop(), TN("Metal009", 0.4, "#C9D2DC", { metal: 0.9, rough: 0.5, env: 1 }), ms)); }
    else { grp.add(inst("pb" + g[0], bottleGeo(), new THREE.MeshPhysicalMaterial({ color: g[12], roughness: 0.12, clearcoat: 0.6, envMapIntensity: 1.1 }), ms)); grp.add(inst("pl" + g[0], botLab(), new THREE.MeshStandardMaterial({ map: wrapTex(g), roughness: 0.6 }), mr)); grp.add(inst("pq" + g[0], botCap(), S("#C9A25A", 0.35, 0.8), ms)); }
  });
  [["SALE", "#C0262F", "#FFFFFF"], ["NEW", "#005DC8", "#FFFFFF"], ["HOLIDAY", "#F4F1E8", "#24482E"]].forEach(([s, bg, ink], i) => {   // shelf-edge cards, words only
    const t = canvasTex("b48tag" + s, 256, 128, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); fit(c, s, w / 2, h * 0.7, 84, w * 0.86, { color: ink }); });
    grp.add(inst("tag" + s, new THREE.PlaneGeometry(0.07, 0.034), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 }), tags[i]));
  });
  return grp;
});
const gondolas = () => once("gond", () => {
  const steel = [], chan = [], back = [], L = RUN.z0 - RUN.z1 - 0.5;
  RUNS.forEach((cx) => {
    const zc = RUN.z0 - 0.5 - L / 2;
    back.push([cx, RUN.h / 2, zc, 0.04, RUN.h, L - 0.04], [cx, RUN.h / 2, RUN.z0 - 0.455, 0.86, RUN.h, 0.02]);
    steel.push([cx, 0.07, zc, 0.84, 0.13, L - 0.06], [cx, 0.07, RUN.z0 - 0.23, 0.88, 0.13, 0.42], [cx, RUN.h + 0.02, zc, 0.12, 0.03, L]);
    RUN.ys.forEach((y) => {
      for (const sd of [-1, 1]) { steel.push([cx + sd * 0.232, y, zc, 0.41, 0.024, L - 0.06]); chan.push([cx + sd * (RUN.half - 0.002), y - 0.01, zc, 0.012, 0.044, L - 0.07]); }
      steel.push([cx, y, RUN.z0 - 0.225, 0.9, 0.024, 0.42]); chan.push([cx, y - 0.01, RUN.z0 - 0.004, 0.91, 0.044, 0.012]);
    });
    for (let z = RUN.z0 - 0.55; z > RUN.z1; z -= 1.22) steel.push([cx, RUN.h / 2, z, 0.07, RUN.h + 0.02, 0.05]);
    for (const s of [-1, 1]) steel.push([cx + s * 0.465, RUN.h / 2, RUN.z0 - 0.42, 0.02, RUN.h, 0.06]);
  });
  const g = new THREE.Group(), add = (list, m) => g.add(new THREE.Mesh(mergeBoxes(list), m));
  add(steel, TN("painted_metal_shutter", 3.1, "#C3CEDC", { metal: 0.25, rough: 0.75, ns: 0.12 }));
  add(chan, S("#0F3A78", 0.45, 0.1));
  add(back, TN("hessian_230", 0.35, "#9FB0C6", { rough: 0.9, ns: 0.6 }));
  return g;
});

// ── floor, ceiling, walls ──────────────────────────────────────────────────────────────────────────────────────────────────
const floorTex = () => canvasTex("b48floor", 2048, 2048, (c, W) => {           // 8 × 8 vinyl tiles of 0.3 m, speckled, two tones, dark joints
  const n = 8, t = W / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = (rnd(i * 31 + j * 7) - 0.5) * 9, acc = (i + j) % 8 === 0;
    c.fillStyle = acc ? `rgb(${92 + v},${124 + v},${168 + v})` : `rgb(${196 + v},${203 + v},${212 + v})`; c.fillRect(i * t, j * t, t, t);
    for (let k = 0; k < 420; k++) { const s = i * 977 + j * 131 + k * 3, l = rnd(s + 2); c.fillStyle = l > 0.6 ? `rgba(255,255,255,${0.2 + 0.4 * rnd(s + 5)})` : `rgba(70,84,108,${0.12 + 0.3 * rnd(s + 5)})`; c.fillRect(i * t + rnd(s) * t, j * t + rnd(s + 1) * t, 1 + rnd(s + 3) * 7, 1 + rnd(s + 4) * 3); }
  }
  c.strokeStyle = "rgba(52,64,84,0.75)"; c.lineWidth = 3; for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * t, 0); c.lineTo(i * t, W); c.moveTo(0, i * t); c.lineTo(W, i * t); c.stroke(); }
});
const Room = () => {
  const fl = once("floorM", () => { const t = floorTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 2.4, 1 / 2.4); return new THREE.MeshStandardMaterial({ map: t, roughnessMap: T("concrete_floor_worn_001", 2.2).roughnessMap, roughness: 0.55, normalMap: T("painted_plaster_wall", 1.6).normalMap, normalScale: new THREE.Vector2(0.15, 0.15), envMapIntensity: 0.9 }); });
  const wall = TN("painted_plaster_wall", 2, "#6F93C4", { rough: 0.9 }), pl = once("panels", () => {
    const L = [], F = [];
    for (const x of [-4, -2.55, AC, 0.35, 1.8, 3.25]) for (let z = 1.2; z > -16; z -= 2.4) { L.push(mtx([x, CEIL - 0.022, z])); F.push(mtx([x, CEIL - 0.011, z])); }
    const g = new THREE.Group();
    g.add(inst("lp", boxG(0.27, 0.012, 1.17), new THREE.MeshStandardMaterial({ color: "#EAF2FF", emissive: "#DCEBFF", emissiveIntensity: 1.35, roughness: 0.6 }), L)); g.add(inst("lf", boxG(0.31, 0.02, 1.21), S("#D7DEE8", 0.5, 0.3), F));
    g.traverse((o) => { o.userData = { noShadow: true }; }); return g;
  });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -6]} geometry={planeG(17, 24)} material={fl} />
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, CEIL, -6]} geometry={planeG(17, 24)} material={T("OfficeCeiling001", 3.6, { color: "#AFC0D8" })} userData={{ noShadow: true }} />
      <primitive object={pl} />
      <mesh position={[0, CEIL / 2, -17.6]} geometry={planeG(17, CEIL)} material={wall} />
      <mesh position={[-7.4, CEIL / 2, -6]} rotation={[0, Math.PI / 2, 0]} geometry={planeG(24, CEIL)} material={wall} />
      <mesh position={[6.6, CEIL / 2, -6]} rotation={[0, -Math.PI / 2, 0]} geometry={planeG(24, CEIL)} material={wall} />
      <mesh position={[AC, 1.05, -17.55]} geometry={boxG(9, 2.1, 0.06)} material={T("wood_floor", 1.6, { color: "#B9A48C" })} />
      <mesh position={[AC, 2.72, -17.5]} geometry={boxG(4.2, 0.72, 0.08)} material={S("#0B2F63", 0.5, 0.2)} />
      <mesh position={[AC, 2.72, -17.45]} geometry={new THREE.PlaneGeometry(4.1, 0.66)} material={once("deptM", () => new THREE.MeshBasicMaterial({ map: canvasTex("b48dept", 2048, 330, (c, w, h) => { c.fillStyle = "#0E3A79"; c.fillRect(0, 0, w, h); fit(c, "GIFTS", w * 0.24, h * 0.67, 200, w * 0.36, { color: "#FFFFFF", track: 0.03 }); fit(c, "GROCERY", w * 0.76, h * 0.67, 200, w * 0.42, { color: "#FFFFFF", track: 0.03 }); }) }))} />
    </group>
  );
};

// ── the tree at the aisle's end ─────────────────────────────────────────────────────────────────────────────────────────────
const GRN = ["#2A5236", "#356344", "#1F3F2A", "#42714E"];
const treeObj = () => once("tree", () => {
  const H = 2.75, M = [], C = [], O = [[], [], []], B = [], z = V3(0, 0, 1);
  const sp = (() => { const L = []; for (let i = 0; i < 12; i++) { const a = i * 2.4, g = new THREE.ConeGeometry(0.007, 0.13, 3, 1, true); g.rotateX(Math.PI / 2); g.translate(0, 0, 0.065); L.push(at(g, [0, 0, i * 0.016], [Math.sin(a) * 0.7, Math.cos(a) * 0.7, 0])); } return merge(L); })();
  for (let i = 0; i < 3000; i++) {
    const t = Math.pow(rnd(i), 0.62), tier = 0.75 + 0.25 * (1 - ((t * 9) % 1)), a = i * 2.39996, R = (0.04 + 0.95 * t) * tier, r = R * (0.62 + 0.38 * rnd(i * 3)), y = 0.35 + (1 - t) * (H - 0.45);
    const d = V3(Math.cos(a), -0.32 + 0.3 * (1 - t), Math.sin(a)).normalize();
    M.push(new THREE.Matrix4().compose(V3(Math.cos(a) * r, y, Math.sin(a) * r), new THREE.Quaternion().setFromUnitVectors(z, d), V3(1, 1, 1).multiplyScalar(0.8 + 0.5 * rnd(i * 7)))); C.push(GRN[i % 4]);
  }
  for (let i = 0; i < 150; i++) { const t = Math.pow(rnd(i * 5 + 1), 0.6), a = i * 2.39996 + 0.4, R = 0.06 + 0.98 * t, y = 0.33 + (1 - t) * (H - 0.45); (i % 2 ? B : O[(i >> 1) % 3]).push(mtx([Math.cos(a) * R, y, Math.sin(a) * R], [0, 0, 0], i % 2 ? 0.5 : 0.9 + 0.5 * rnd(i))); }
  const g = new THREE.Group(), ball = new THREE.SphereGeometry(0.045, 16, 12);
  g.add(inst("trN", sp, new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide }), M, C));
  ["#B9252F", "#D9B25A", "#3F7CC8"].forEach((c, i) => g.add(inst("trO" + i, ball, new THREE.MeshStandardMaterial({ color: c, roughness: 0.18, metalness: 0.55, envMapIntensity: 1.2 }), O[i])));
  g.add(inst("trB", ball, new THREE.MeshStandardMaterial({ color: "#7A4A18", emissive: "#FFB050", emissiveIntensity: 1.8 }), B));
  const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 + Math.PI / 2, R = i % 2 ? 0.07 : 0.16; i ? st.lineTo(Math.cos(a) * R, Math.sin(a) * R) : st.moveTo(Math.cos(a) * R, Math.sin(a) * R); }
  const star = new THREE.Mesh(new THREE.ExtrudeGeometry(st, { depth: 0.03, bevelSize: 0.01, bevelThickness: 0.015, bevelSegments: 2 }), new THREE.MeshStandardMaterial({ color: "#E9C15F", emissive: "#C98A2A", emissiveIntensity: 0.7, metalness: 0.6, roughness: 0.3 })); star.position.set(0, H + 0.04, -0.02); g.add(star);
  g.add(new THREE.Mesh(merge([at(new THREE.CylinderGeometry(0.06, 0.08, 0.5, 14), [0, 0.3, 0]), at(new THREE.ConeGeometry(0.55, H - 0.5, 16), [0, 0.35 + (H - 0.5) / 2, 0])]), S("#152A1D", 0.95)));
  g.add(new THREE.Mesh(at(new THREE.CylinderGeometry(0.3, 0.24, 0.26, 28), [0, 0.13, 0]), T("wood_table_001", 0.5)));
  return g;
});

// ── the hanging digital aisle sign: a dark steel housing on two wire ropes; its picture rolls up from CHRISTMAS BASKET to 13 CATEGORIES ─
const signTex = () => canvasTex("b48sign", 2048, 1820, (c, W, H) => {
  const h = H / 2, page = (y0, l1, l2, p1, p2) => {
    c.save(); c.translate(0, y0);
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0C3E86"); g.addColorStop(1, "#062450"); c.fillStyle = g; c.fillRect(0, 0, W, h);
    c.strokeStyle = "rgba(179,206,239,0.55)"; c.lineWidth = 7; c.strokeRect(38, 38, W - 76, h - 76);
    for (const x of [185, W - 185]) { flake(c, x, 235, 82, "rgba(179,206,239,0.9)"); if (y0 === 0) fir(c, x, h - 78, 230, "rgba(77,142,217,0.75)"); }
    fit(c, l1, W / 2, p1[0], p1[1], p1[2], { color: "#FFFFFF" }); fit(c, l2, W / 2, p2[0], p2[1], p2[2], { color: "#FFFFFF", track: 0.01 });
    c.restore();
  };
  page(0, "CHRISTMAS", "BASKET", [430, 300, 1330], [735, 300, 1330]);
  page(h, "13", "CATEGORIES", [500, 600, 1200], [795, 300, W * 0.86]);
});
const AisleSign = ({ f, on }) => {
  const s = smoother(clamp01((f - (on - 3)) / 4));     // rolls up over 4 frames, settled one frame after the word's first frame
  const t = signTex(); t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 0.5); t.offset.set(0, 0.5 - 0.5 * s);
  const { w, h } = SIGN, rl = CEIL - SIGN.y - h / 2;
  return (
    <group position={[SIGN.x, SIGN.y, SIGN.z]}>
      <mesh geometry={bevelBox(w + 0.09, h + 0.09, 0.09, 0.018, 3)} material={TN("Metal009", 0.8, "#2A3444", { metal: 0.7, rough: 0.6, env: 0.9 })} position={[0, 0, -0.05]} />
      <mesh geometry={once("signG", () => new THREE.PlaneGeometry(w, h))} material={once("signM", () => new THREE.MeshBasicMaterial({ map: signTex(), color: "#F4F7FB" }))} position={[0, 0, 0.006]} />
      {[-0.85, 0.85].map((x) => <group key={x}><mesh position={[x, h / 2 + rl / 2, -0.05]} geometry={once("rope", () => new THREE.CylinderGeometry(0.006, 0.006, rl, 10))} material={S("#AEB8C4", 0.35, 0.9)} /><mesh position={[x, h / 2 + 0.06, -0.05]} geometry={boxG(0.07, 0.05, 0.05)} material={S("#8A95A4", 0.4, 0.9)} /></group>)}
      <primitive object={garland("sign", [[[-w / 2 - 0.02, h / 2 + 0.07, 0.03], [-w / 4, h / 2 + 0.05, 0.03], [0, h / 2 + 0.07, 0.03], [w / 4, h / 2 + 0.05, 0.03], [w / 2 + 0.02, h / 2 + 0.07, 0.03]]], { R: 0.06, dens: 110, bulbEvery: 0.15, bulbR: 0.013 })} />
      <Bow p={[-w / 2 + 0.02, h / 2 + 0.05, 0.12]} s={1.5} /><Bow p={[w / 2 - 0.02, h / 2 + 0.05, 0.12]} s={1.5} />
    </group>
  );
};

const Garlands = () => {
  const { C, hooks } = once("garC", () => {
    const C = [], hooks = [];
    for (const cx of [AC, AC + 2.9]) for (const z of [-4.0, -8.2, -10.6, -13]) {      // swags across the aisles, from ceiling hooks
      C.push([[cx - 1.35, 3.5, z], [cx - 0.7, 3.2, z], [cx, 3.08, z], [cx + 0.7, 3.2, z], [cx + 1.35, 3.5, z]]);
      for (const s of [-1.35, 1.35]) hooks.push(mtx([cx + s, 3.6, z]));
    }
    return { C, hooks };
  });
  const tops = once("garT", () => [RUNS[1], RUNS[2]].flatMap((cx) => { const sd = cx < AC ? 1 : -1, L = []; for (let z = RUN.z0 - 0.5; z > -13; z -= 1.22) L.push([[cx + sd * 0.1, RUN.h + 0.07, z], [cx + sd * 0.2, RUN.h + 0.04, z - 0.6], [cx + sd * 0.1, RUN.h + 0.07, z - 1.2]]); return L; }).concat(RUNS.slice(1).map((cx) => [[cx - 0.47, RUN.h + 0.07, RUN.z0 - 0.4], [cx, RUN.h + 0.04, RUN.z0 - 0.36], [cx + 0.47, RUN.h + 0.07, RUN.z0 - 0.4]])));
  return (
    <group>
      <primitive object={garland("swag", C, { R: 0.09, dens: 60, s: 1.3, bulbEvery: 0.22, bulbR: 0.02 })} />
      <primitive object={garland("tops", tops, { R: 0.06, dens: 70, bulbEvery: 0.24, bulbR: 0.013 })} />
      <primitive object={once("hooksO", () => inst("hooks", new THREE.CylinderGeometry(0.004, 0.004, 0.2, 6), S("#AEB8C4", 0.4, 0.9), hooks))} />
      <primitive object={inst("swBow", bowGeo(), velvet(), C.flatMap((c) => [mtx([c[0][0], c[0][1] - 0.02, c[0][2] + 0.1], [0, 0, 0], 1.7), mtx([c[4][0], c[4][1] - 0.02, c[4][2] + 0.1], [0, 0, 0], 1.7)]))} />
    </group>
  );
};
export const Store = ({ f, on13 }) => (
  <group>
    <Room />
    <primitive object={gondolas()} />
    <primitive object={buildGoods()} />
    <group position={[AC, 0, -15.4]}><primitive object={treeObj()} /></group>
    <Garlands />
    <AisleSign f={f} on={on13} />
    {RUNS.map((x) => <Blob key={x} p={[x, 0.006, RUN.z0 - 0.1]} w={1.5} d={1.3} k={0.5} />)}
  </group>
);
