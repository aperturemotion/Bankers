// @ts-nocheck
// ★ V45 v5, builder V — canvas prints for the SpaceX scale models (all drawn with canvasTex: font-safe, deterministic, cached):
//   · shipTex / shipORM   Starship (the upper stage): stainless rings with weld seams, the black hexagonal heat-shield tiles over the
//                         windward half (u 0.5…1, physically sized — 3.2 mm hexes at 1:100 — even up the nose cone)
//   · boosterTex / ORM    Super Heavy: stainless rings, weld seams, the SPACEX wordmark running up its side
//   · ringTex             the hot-staging ring: steel with its row of vent openings
//   · gridTex             a grid fin's lattice
//   · f9Tex               Falcon 9: white paint, the black interstage, the SPACEX wordmark, the fairing seam
//   · plateTex(word)      a display stand's engraved brass plate
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

// the Starship upper stage at 1:100 (metres): body radius, body height, nose height; v of the canvas = ARC LENGTH from the base
export const SHIP = { R: 0.045, body: 0.335, nose: 0.185 };
const rho = (SHIP.R * SHIP.R + SHIP.nose * SHIP.nose) / (2 * SHIP.R);
/** the ship's radius at height y (0 = its base) */
export const shipR = (y) => {
  if (y <= SHIP.body) return SHIP.R;
  const t = Math.min(SHIP.nose, y - SHIP.body);
  return Math.max(0, Math.sqrt(Math.max(0, rho * rho - t * t)) + SHIP.R - rho);
};
// profile samples (y, r, arclength s) up the ship
export const SHIP_PROF = (() => {
  const out = []; let s = 0, py = 0, pr = SHIP.R;
  const ys = []; for (let i = 0; i <= 8; i++) ys.push((SHIP.body * i) / 8);
  for (let i = 1; i <= 64; i++) { const t = i / 64; ys.push(SHIP.body + SHIP.nose * (1 - Math.pow(1 - t, 1.6))); }
  for (const y of ys) { const r = y >= SHIP.body + SHIP.nose - 1e-6 ? 0 : shipR(y); s += Math.hypot(y - py, r - pr); out.push([y, r, s]); py = y; pr = r; }
  return out;
})();
export const SHIP_LEN = SHIP_PROF[SHIP_PROF.length - 1][2];
const rAtS = (s) => { for (let i = 1; i < SHIP_PROF.length; i++) { if (SHIP_PROF[i][2] >= s) { const [, r0, s0] = SHIP_PROF[i - 1], [, r1, s1] = SHIP_PROF[i]; return r0 + ((r1 - r0) * (s - s0)) / Math.max(1e-9, s1 - s0); } } return 0; };

const SW = 2048, SH = 4096;
// stainless: rings (one per 18.3 mm at 1:100 = a 1.83 m real ring), each a slightly different sheen, a weld bead between rings and one
// vertical weld per ring
const steel = (c, w, h, ringPx, seed, uFrom = 0, uTo = 1) => {
  const x0 = uFrom * w, x1 = uTo * w;
  const g = c.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, "#C9D0D8"); g.addColorStop(0.5, "#DDE3E9"); g.addColorStop(1, "#C3CAD3");
  c.fillStyle = g; c.fillRect(x0, 0, x1 - x0, h);
  for (let k = 0, y = h; y > 0; k++, y -= ringPx) {
    const v = rnd(seed + k * 7.3);
    c.fillStyle = v < 0.5 ? `rgba(40,52,70,${0.03 + v * 0.07})` : `rgba(255,255,255,${0.02 + (v - 0.5) * 0.1})`;
    c.fillRect(x0, y - ringPx, x1 - x0, ringPx);
    // the weld bead between rings: a dark line with a bright edge
    c.fillStyle = "rgba(60,66,74,0.55)"; c.fillRect(x0, y - 2, x1 - x0, 2);
    c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(x0, y - 4, x1 - x0, 1.5);
    // one vertical weld per ring
    const vx = x0 + rnd(seed + k * 3.7) * (x1 - x0);
    c.fillStyle = "rgba(60,66,74,0.45)"; c.fillRect(vx, y - ringPx, 2, ringPx);
  }
  // faint heat/handling streaks
  for (let i = 0; i < 160; i++) {
    const x = x0 + rnd(seed + i * 1.7) * (x1 - x0), y = rnd(seed + i * 2.9) * h, l = 30 + rnd(seed + i) * 260;
    c.fillStyle = `rgba(${rnd(i) < 0.6 ? "70,80,96" : "255,250,240"},${0.025 + rnd(i * 3.3) * 0.04})`; c.fillRect(x, y, 1 + rnd(i * 5) * 3, l);
  }
};
// the hexagonal tiles over u ∈ [u0, u1] (pointy-top, offset rows), physically sized: a = 1.6 mm at 1:100
const tiles = (c, w, h, u0, u1, pxPerM_v, len, rOf, orm) => {
  const a = 0.0016, rowM = 1.5 * a, rows = Math.ceil(len / rowM);
  c.fillStyle = orm ? "rgb(0,30,0)" : "#0B0D10";
  for (let j = 0; j < rows; j++) {
    const s = (j + 0.5) * rowM, r = Math.max(0.0035, rOf(s)), circ = 2 * Math.PI * r;
    const hexW = Math.sqrt(3) * a, cols = Math.max(2, Math.round(((u1 - u0) * circ) / hexW));
    const du = (u1 - u0) / cols, yc = h - s * pxPerM_v, ah = a * pxPerM_v;
    for (let i = 0; i < cols + 1; i++) {
      const u = u0 + (i + (j % 2 ? 0.5 : 0)) * du;
      if (u > u1 - du * 0.3) continue;
      const xc = u * w, hw = (du * w) / 2 - 0.9, hh = ah - 0.9;
      const v = rnd(j * 131 + i * 7.1);
      c.fillStyle = orm ? `rgb(0,${170 + Math.floor(v * 40)},0)` : `rgb(${16 + v * 14},${18 + v * 14},${22 + v * 14})`;
      c.beginPath();
      c.moveTo(xc, yc - hh); c.lineTo(xc + hw, yc - hh / 2); c.lineTo(xc + hw, yc + hh / 2); c.lineTo(xc, yc + hh); c.lineTo(xc - hw, yc + hh / 2); c.lineTo(xc - hw, yc - hh / 2);
      c.closePath(); c.fill();
    }
  }
};
export const shipTex = () => canvasTex("v46r_ship", SW, SH, (c, w, h) => {
  const pxv = h / SHIP_LEN;
  steel(c, w, h, 0.0183 * pxv, 11);
  // the windward half: a dark bed under the tiles (the gaps), then the tiles
  c.fillStyle = "#050607"; c.fillRect(0.5 * w, 0, 0.5 * w, h);
  tiles(c, w, h, 0.5, 1.0, pxv, SHIP_LEN, rAtS, false);
});
// roughness in G, metalness in B (three's ORM channels)
export const shipORM = () => canvasTex("v46r_shipORM", 512, 1024, (c, w, h) => {
  c.fillStyle = "rgb(0,80,255)"; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgb(0,215,0)"; c.fillRect(0.5 * w, 0, 0.5 * w, h);
});

// Super Heavy at 1:100: radius 0.045, steel height 0.69
export const BOOST = { R: 0.045, H: 0.69, ring: 0.02 };
export const boosterTex = () => canvasTex("v46r_boost", SW, SH, (c, w, h) => {
  const pxv = h / BOOST.H;
  steel(c, w, h, 0.0183 * pxv, 29);
  // the SPACEX wordmark running up the side facing u = 0.07 (bottom to top), black
  c.save(); c.translate(0.07 * w, h * 0.55); c.rotate(-Math.PI / 2);
  c.fillStyle = "#0A0C10"; c.font = `800 ${Math.round(0.03 * pxv)}px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle";
  if ("letterSpacing" in c) c.letterSpacing = `${Math.round(0.006 * pxv)}px`;
  c.fillText("SPACEX", 0, 0);
  c.restore();
  // a dark aft band (the engine-section skirt, sooted)
  const g = c.createLinearGradient(0, h, 0, h - 0.05 * pxv); g.addColorStop(0, "rgba(20,22,26,0.85)"); g.addColorStop(1, "rgba(20,22,26,0)");
  c.fillStyle = g; c.fillRect(0, h - 0.05 * pxv, w, 0.05 * pxv);
});
export const boosterORM = () => canvasTex("v46r_boostORM", 64, 64, (c, w, h) => { c.fillStyle = "rgb(0,85,255)"; c.fillRect(0, 0, w, h); });
export const ringTex = () => canvasTex("v46r_ring", 2048, 128, (c, w, h) => {
  c.fillStyle = "#B9C1CB"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 48; i++) { const x = (i + 0.5) * (w / 48); c.fillStyle = "#07090C"; c.fillRect(x - 14, 22, 28, h - 44); c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(x - 14, h - 24, 28, 2); }
  c.fillStyle = "rgba(40,46,56,0.7)"; c.fillRect(0, 0, w, 4); c.fillRect(0, h - 4, w, 4);
});
export const gridTex = () => canvasTex("v46r_grid", 256, 256, (c, w, h) => {
  c.fillStyle = "#2A2F37"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#06070A";
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) c.fillRect(8 + i * 30.5, 8 + j * 30.5, 24, 24);
});
// Falcon 9 at 1:144: v = height / F9.H
export const F9 = { R: 0.0127, S1: 0.286, IS: 0.046, S2: 0.063, FR: 0.0181, FB: 0.045, FN: 0.046 };
F9.H = F9.S1 + F9.IS + F9.S2 + 0.006 + F9.FB + F9.FN;
export const f9Tex = (key = "f9", logo = true) => canvasTex("v46r_" + key, 512, 2048, (c, w, h) => {
  const pv = h / F9.H, Y = (y) => h - y * pv;
  c.fillStyle = "#ECEFF3"; c.fillRect(0, 0, w, h);
  // panel lines, a soft soot near the base
  c.fillStyle = "rgba(120,130,145,0.25)"; for (let y = 0.03; y < F9.S1; y += 0.031) c.fillRect(0, Y(y), w, 1.5);
  const g = c.createLinearGradient(0, Y(0), 0, Y(0.05)); g.addColorStop(0, "rgba(40,40,44,0.5)"); g.addColorStop(1, "rgba(40,40,44,0)"); c.fillStyle = g; c.fillRect(0, Y(0.05), w, 0.05 * pv);
  // the black interstage
  c.fillStyle = "#121418"; c.fillRect(0, Y(F9.S1 + F9.IS), w, F9.IS * pv);
  // the fairing's vertical seams (two halves)
  c.fillStyle = "rgba(90,100,115,0.5)"; const fy = F9.S1 + F9.IS + F9.S2 + 0.006; c.fillRect(0.25 * w - 1, 0, 2, Y(fy)); c.fillRect(0.75 * w - 1, 0, 2, Y(fy));
  if (logo) {
    // SPACEX running up the first stage (u = 0: the side that faces the front)
    c.save(); c.translate(0.02 * w, Y(F9.S1 * 0.62)); c.rotate(-Math.PI / 2);
    c.fillStyle = "#0B0D12"; c.font = `800 ${Math.round(0.0125 * pv)}px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle";
    if ("letterSpacing" in c) c.letterSpacing = `${Math.round(0.002 * pv)}px`;
    c.fillText("SPACEX", 0, 0); c.restore();
    c.save(); c.translate(1.02 * w, Y(F9.S1 * 0.62)); c.rotate(-Math.PI / 2);
    c.fillStyle = "#0B0D12"; c.font = `800 ${Math.round(0.0125 * pv)}px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle";
    if ("letterSpacing" in c) c.letterSpacing = `${Math.round(0.002 * pv)}px`;
    c.fillText("SPACEX", 0, 0); c.restore();
  }
});
// a display stand's brass plate: an engraved name in spaced caps inside a fine border
export const plateTex = (word) => canvasTex("v46r_plate_" + word, 1024, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#C9A55A"); g.addColorStop(0.5, "#E8CD8A"); g.addColorStop(1, "#B38E45");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "90,60,20" : "255,240,200"},0.08)`; c.fillRect(0, rnd(i * 3.1) * h, w, 1); }
  c.strokeStyle = "#5A4012"; c.lineWidth = 5; c.strokeRect(18, 18, w - 36, h - 36); c.lineWidth = 2; c.strokeRect(30, 30, w - 60, h - 60);
  c.fillStyle = "#2E1F06"; c.textAlign = "center"; c.textBaseline = "middle";
  let px = 120; c.font = `800 ${px}px ${BODY}`;
  if ("letterSpacing" in c) c.letterSpacing = "14px";
  while (c.measureText(word).width > w - 140 && px > 40) { px -= 4; c.font = `800 ${px}px ${BODY}`; }
  c.fillText(word, w / 2, h / 2 + 6);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
