// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) builder L — STARBASE textures (all canvas, all static: drawn once per key through kit.canvasTex).
//   · steel(): Starship / Super Heavy stainless — 1.83 m rings with staggered vertical sheet welds, faint rolling streaks;
//   · shipTex(): the ship's skin — the steel, the black hexagonal heat-shield tiles on the windward half, and the SPACEX wordmark in black
//     running down the leeward side; · boosterTex(): the booster's skin (steel, the dark aft skirt, the raceway shadow);
//   · hotTex(): the vented hot-staging ring; · finTex(): a grid-fin lattice (alpha holes, alphaTest); · puffTex(): a soft smoke puff;
//   · grassTex(), padTex(), cloudTex(): the coastal flats, the pad concrete, the cloud deck (peak).
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

export const R_STACK = 4.5;                 // 9 m diameter
export const BOOST_H = 69.0;                // Super Heavy barrel (base → top of the grid-fin section)
export const HOT_H = 2.2;                   // the hot-staging ring
export const SHIP_H = 50.3;                 // Starship
export const SHIP_CYL = 32.0;               // the ship's barrel; the ogive nose above it
export const STACK_H = BOOST_H + HOT_H + SHIP_H;   // ≈ 121.5 m
export const PXM = 72;
export const PEAK_HAZE = "#46638F";        // the peak's far haze: the cloud sea melting into the dusk at the horizon                      // texture pixels per metre on the skins
const CIRC = 2 * Math.PI * R_STACK;         // 28.27 m

const rep = (t, rx = 1, ry = 1) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };

// the stainless rings: each 1.83 m ring is welded from sheets, the vertical welds staggered ring to ring
const steel = (c, w, h, metres, seed) => {
  const ppm = h / metres;
  c.fillStyle = "#BFC4CB"; c.fillRect(0, 0, w, h);
  // broad rolling streaks (sheet to sheet tone)
  for (let i = 0; i < 90; i++) {
    const x = rnd(seed + i) * w, ww = 6 + rnd(seed + i + 7) * 40;
    c.fillStyle = `rgba(${rnd(i + seed * 3) > 0.5 ? "255,255,255" : "60,66,76"},${0.03 + rnd(seed + i * 5) * 0.05})`;
    c.fillRect(x, 0, ww, h);
  }
  const ringH = 1.83 * ppm, nR = Math.ceil(h / ringH);
  for (let r = 0; r < nR; r++) {
    const y = h - r * ringH;
    // each ring its own faint tone
    c.fillStyle = `rgba(${rnd(seed + r * 13) > 0.5 ? "255,255,255" : "40,46,56"},${0.02 + rnd(seed + r * 17) * 0.045})`;
    c.fillRect(0, y - ringH, w, ringH);
    // the circumferential weld: a dark line with a bright lip under it
    c.fillStyle = "rgba(48,52,60,0.55)"; c.fillRect(0, y - 2, w, 2.4);
    c.fillStyle = "rgba(255,255,255,0.22)"; c.fillRect(0, y + 0.4, w, 1.2);
    // vertical sheet welds (3 per ring, staggered)
    const off = rnd(seed + r * 31) * w;
    for (let k = 0; k < 3; k++) {
      const x = (off + (k * w) / 3) % w;
      c.fillStyle = "rgba(52,56,64,0.45)"; c.fillRect(x, y - ringH, 1.8, ringH);
      c.fillStyle = "rgba(255,255,255,0.16)"; c.fillRect(x + 1.8, y - ringH, 1, ringH);
    }
  }
};

// ── the SpaceX wordmark, drawn as type + the X's swoosh (the long arc of the X's rising stroke, tapering out past its top right) ──────
// drawn horizontally into ctx at (x, y) = left baseline, cap height ch, colour col
export const wordmark = (c, x, y, ch, col) => {
  c.save();
  c.fillStyle = col; c.strokeStyle = col;
  c.font = `800 ${Math.round(ch * 1.38)}px ${BODY}`;
  if ("letterSpacing" in c) c.letterSpacing = `${Math.round(ch * 0.16)}px`;
  c.textBaseline = "alphabetic";
  c.translate(x, y); c.scale(1.32, 1);       // the logo's extended letters
  c.fillText("SPACE", 0, 0);
  const wE = c.measureText("SPACE").width + ch * 0.02;
  // the X: the falling stroke straight, the rising stroke carried on as the swoosh
  const x0 = wE, xw = ch * 0.95, th = ch * 0.2;
  c.beginPath();
  c.moveTo(x0, -ch); c.lineTo(x0 + th * 1.1, -ch); c.lineTo(x0 + xw, 0); c.lineTo(x0 + xw - th * 1.1, 0); c.closePath(); c.fill();
  // the swoosh: from the X's lower left, up through its crossing, out past the top right in a flattening arc to a sharp tip
  c.beginPath();
  c.moveTo(x0 - th * 0.15, 0);
  c.lineTo(x0 + th * 1.05, 0);
  c.quadraticCurveTo(x0 + xw * 0.78, -ch * 0.62, x0 + xw * 2.05, -ch * 1.16);
  c.quadraticCurveTo(x0 + xw * 0.78, -ch * 0.88, x0 - th * 0.15, 0);
  c.closePath(); c.fill();
  c.restore();
};

// ── the ship's skin: u around (u = 0.5 faces the camera side, +z), v up the ship (0 base → 1 nose tip) ─────────────────────────
// tile half: world azimuth φ ∈ [115°, 295°] (u = (φ − 180°) / 360°) — the windward side, away from the camera
export const LETTER = { y0: 13.6, y1: 29.0, cap: 2.4 };       // ship-local heights of the wordmark (X at the bottom, S at the top)
export const shipTex = () => canvasTex("l46_ship", 2048, 3584, (c, w, h) => {
  steel(c, w, h, SHIP_H, 11);
  const ppm = h / SHIP_H, ppu = w;            // pixels per metre (up), pixels per u
  // the heat-shield tiles: hexagons ≈ 0.31 m across, black, with fine grey gaps; the edge of the field steps tile by tile
  const uA = -65 / 360, uB = 115 / 360;       // u from −0.18 to 0.32 (wraps through 0)
  const s = 0.31 * ppm / 2, dx = Math.sqrt(3) * s, dy = 1.5 * s;
  const field = (u) => { let q = u; if (q > 0.5) q -= 1; return q >= uA && q <= uB; };
  c.fillStyle = "#26282D";
  // tile field ground (the gaps), then each tile
  const colsN = Math.ceil(w / dx) + 2, rowsN = Math.ceil(h / dy) + 2;
  // the tiles stop just short of the nose tip's leeward curve; the field reaches the whole height
  for (let r = 0; r < rowsN; r++) {
    for (let k = 0; k < colsN; k++) {
      const cx = k * dx + (r % 2 ? dx / 2 : 0), cy = r * dy;
      const u = cx / w;
      if (!field(u)) continue;
      const g = 18 + Math.floor(rnd(r * 977 + k) * 14);
      c.fillStyle = `rgb(${g},${g + 1},${g + 4})`;
      c.beginPath();
      for (let a = 0; a < 6; a++) { const t = Math.PI / 6 + (a * Math.PI) / 3; const px = cx + Math.cos(t) * (s - 1.1), py = cy + Math.sin(t) * (s - 1.1); a ? c.lineTo(px, py) : c.moveTo(px, py); }
      c.closePath(); c.fill();
    }
  }
  // the wordmark, black, running down the leeward side (centred on u = 0.5), its letters' tops toward +u
  const capPx = LETTER.cap * ppm;
  const yTop = h - LETTER.y1 * ppm, yBot = h - LETTER.y0 * ppm;
  c.save();
  c.translate(0.5 * ppu - capPx * 0.5, yTop);
  c.rotate(Math.PI / 2);                       // the text runs down; its cap side toward −x of the canvas → reads top to bottom
  // measure to fit the run between y0 and y1
  const run = yBot - yTop;
  c.font = `800 ${Math.round(capPx * 1.38)}px ${BODY}`;
  const nat = (c.measureText("SPACE").width + capPx * 0.16 * 5) * 1.32 + capPx * 2.05 * 0.95;
  const k = Math.min(1, run / nat);
  c.scale(k, 1);
  wordmark(c, 0, 0, capPx, "#0B0C0E");
  c.restore();
  // faint soot/frost line where the ship meets the hot-staging ring
  const gb = c.createLinearGradient(0, h, 0, h - 1.2 * ppm);
  gb.addColorStop(0, "rgba(30,32,36,0.55)"); gb.addColorStop(1, "rgba(30,32,36,0)");
  c.fillStyle = gb; c.fillRect(0, h - 1.2 * ppm, w, 1.2 * ppm);
});

// ── the booster's skin: steel, the dark aft skirt (bottom 2.2 m), soot over the bottom rings; u as the ship ─────────────────────
export const boosterTex = () => canvasTex("l46_boost", 1536, 3840, (c, w, h) => {
  steel(c, w, h, BOOST_H, 29);
  const ppm = h / BOOST_H;
  const g = c.createLinearGradient(0, h, 0, h - 9 * ppm);
  g.addColorStop(0, "rgba(40,40,44,0.75)"); g.addColorStop(0.25, "rgba(40,40,44,0.28)"); g.addColorStop(1, "rgba(40,40,44,0)");
  c.fillStyle = g; c.fillRect(0, h - 9 * ppm, w, 9 * ppm);
  c.fillStyle = "#3A3C41"; c.fillRect(0, h - 2.2 * ppm, w, 2.2 * ppm);
  // the frost band on the liquid-oxygen tank (lower half): a pale, slightly blotchy coat, as on a loaded booster before launch
  for (let i = 0; i < 2600; i++) {
    const y = h - (6 + rnd(i * 3 + 1) * 26) * ppm, x = rnd(i * 3 + 2) * w, r = 6 + rnd(i * 3 + 3) * 22;
    c.fillStyle = `rgba(236,242,250,${0.05 + rnd(i * 7) * 0.08})`;
    c.beginPath(); c.ellipse(x, y, r * 1.6, r, 0, 0, Math.PI * 2); c.fill();
  }
});

// the hot-staging ring: steel with a band of tall dark vent openings (the ring's lattice)
export const hotTex = () => canvasTex("l46_hot", 2048, 160, (c, w, h) => {
  c.fillStyle = "#AEB3BA"; c.fillRect(0, 0, w, h);
  const n = 48;
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * (w / n);
    c.fillStyle = "#0C0D10"; c.fillRect(x - 13, h * 0.16, 26, h * 0.68);
    c.fillStyle = "rgba(255,255,255,0.25)"; c.fillRect(x + 13, h * 0.16, 2, h * 0.68);
  }
  c.fillStyle = "rgba(40,44,50,0.6)"; c.fillRect(0, 0, w, 3); c.fillRect(0, h - 3, w, 3);
});

// a grid fin: a waffle lattice in a steel frame (alpha holes; used with alphaTest so nothing sorts)
export const finTex = () => canvasTex("l46_fin", 512, 384, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.fillStyle = "#5C6068";
  c.fillRect(0, 0, w, h);
  const n = 11, m = 8, fw = 22;
  c.globalCompositeOperation = "destination-out";
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const cw = (w - 2 * fw) / n, chh = (h - 2 * fw) / m;
    c.fillRect(fw + i * cw + 4, fw + j * chh + 4, cw - 8, chh - 8);
  }
  c.globalCompositeOperation = "source-over";
});

// a soft billowing smoke puff (lit from above: brighter crown, darker underside), white so the instance colour tints it
export const puffTex = () => canvasTex("l46_puff", 256, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {
    const a = rnd(i * 5 + 1) * Math.PI * 2, d = rnd(i * 5 + 2) * w * 0.2;
    const x = w / 2 + Math.cos(a) * d, y = h / 2 + Math.sin(a) * d * 0.85, r = w * (0.16 + rnd(i * 5 + 3) * 0.14);
    const g = c.createRadialGradient(x, y - r * 0.25, 0, x, y, r);
    const lum = Math.round(190 + 65 * (1 - (y - h * 0.3) / (h * 0.5)));
    g.addColorStop(0, `rgba(${lum},${lum},${lum},0.42)`); g.addColorStop(0.6, `rgba(${lum - 30},${lum - 30},${lum - 26},0.2)`); g.addColorStop(1, "rgba(150,150,155,0)");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }
  // round off the square: a radial mask
  c.globalCompositeOperation = "destination-in";
  const m = c.createRadialGradient(w / 2, h / 2, w * 0.18, w / 2, h / 2, w * 0.5);
  m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = m; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = "source-over";
});

// the flame / plume: a lengthwise gradient (v = 0 nozzle → 1 tail), soft across (u) — white-hot core to orange to nothing
export const flameTex = (kind) => canvasTex("l46_flame_" + kind, 128, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);   // canvas top = v 1 = a cylinder's top = the nozzle end
  if (kind === "core") { g.addColorStop(0, "rgba(255,250,235,1)"); g.addColorStop(0.25, "rgba(255,226,170,0.9)"); g.addColorStop(0.55, "rgba(255,160,80,0.3)"); g.addColorStop(0.82, "rgba(255,120,60,0)"); g.addColorStop(1, "rgba(255,120,60,0)"); }
  else { g.addColorStop(0, "rgba(255,200,140,0.75)"); g.addColorStop(0.3, "rgba(255,150,80,0.45)"); g.addColorStop(0.7, "rgba(200,110,90,0.16)"); g.addColorStop(1, "rgba(160,100,110,0)"); }
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // soft across: darken toward the silhouette edges of the cone (u 0 and 1 meet at the back; the side faces fade by the view anyway)
});

const noise2 = (c, w, h, seed, oct, base) => {
  for (let o = 0; o < oct; o++) {
    const n = 8 << o, cs = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = rnd(seed + o * 7919 + i * 131 + j * 17);
      c.fillStyle = `rgba(${base},${base},${base},${(v * 0.5) / (o + 1)})`;
      c.fillRect(i * cs, j * cs, cs + 1, cs + 1);
    }
  }
};
// coastal grass flats: dark olive tufts, a few bare sandy patches
export const grassTex = () => rep(canvasTex("l46_grass", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#38422F"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) {
    const x = rnd(i * 2 + 1) * w, y = rnd(i * 2 + 2) * h, l = 4 + rnd(i * 3) * 10;
    const g = 50 + Math.floor(rnd(i * 5) * 40);
    c.strokeStyle = `rgba(${g},${g + 14},${g - 6},0.55)`; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd(i * 7) - 0.5) * 5, y - l); c.stroke();
  }
  for (let i = 0; i < 30; i++) {
    const x = rnd(i * 11 + 3) * w, y = rnd(i * 11 + 4) * h, r = 20 + rnd(i * 11 + 5) * 60;
    const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(120,112,90,0.35)"); g.addColorStop(1, "rgba(120,112,90,0)");
    c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
}), 60, 60);
// the pad concrete: slab joints every 6 m, stains, scorch round the mount
export const padTex = () => canvasTex("l46_pad", 2048, 2048, (c, w, h) => {
  c.fillStyle = "#8A8D90"; c.fillRect(0, 0, w, h);
  noise2(c, w, h, 5, 4, 70);
  const ppm = w / 96;
  c.strokeStyle = "rgba(40,42,46,0.5)"; c.lineWidth = 2;
  for (let x = 0; x <= 96; x += 6) { c.beginPath(); c.moveTo(x * ppm, 0); c.lineTo(x * ppm, h); c.stroke(); c.beginPath(); c.moveTo(0, x * ppm); c.lineTo(w, x * ppm); c.stroke(); }
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, 30 * ppm);
  g.addColorStop(0, "rgba(30,28,26,0.7)"); g.addColorStop(0.5, "rgba(40,38,36,0.35)"); g.addColorStop(1, "rgba(40,38,36,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
// the cloud deck seen from above (peak): soft cumulus tops, lighter crowns, blue-grey hollows
export const cloudTex = () => rep(canvasTex("l46_cloud", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#6F7F9C"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) {
    const x = rnd(i * 3 + 1) * w, y = rnd(i * 3 + 2) * h, r = 18 + rnd(i * 3 + 3) * 70;
    for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) {
      const g = c.createRadialGradient(x + ox, y + oy - r * 0.3, 0, x + ox, y + oy, r);
      g.addColorStop(0, "rgba(214,222,236,0.30)"); g.addColorStop(0.7, "rgba(170,182,206,0.12)"); g.addColorStop(1, "rgba(120,134,164,0)");
      c.fillStyle = g; c.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r);
    }
  }
}), 24, 24);
// the dusk sky (equirect on a sphere): canvas top = zenith; a thin warm line on the horizon, strongest toward u 0.75 (= −z, behind the pad)
export const skyTex = (kind) => canvasTex("l46_sky_" + kind, 1024, 1024, (c, w, h) => {
  const hi = kind === "peak";
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, hi ? "#020816" : "#030D22");
  g.addColorStop(0.22, hi ? "#06173A" : "#08224A");
  g.addColorStop(0.38, hi ? "#0F2E62" : "#123A72");
  g.addColorStop(0.46, hi ? "#24508E" : "#2A5A98");
  g.addColorStop(0.493, hi ? "#4A6FA6" : "#4F79B0");
  g.addColorStop(0.5, hi ? PEAK_HAZE : "#0C3060");
  g.addColorStop(1, hi ? PEAK_HAZE : "#0C3060");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // the warm afterglow: a thin band just above the horizon, wide in azimuth around the west (u ≈ 0.5 = behind the pad, −z)
  for (let x = 0; x < w; x += 2) {
    const u = x / w, d = Math.min(Math.abs(u - 0.75), 1 - Math.abs(u - 0.75));
    const k = 0.25 + 0.75 * Math.exp(-(d * d) / (2 * 0.16 * 0.16));
    const gg = c.createLinearGradient(0, h * 0.468, 0, h * 0.5);
    gg.addColorStop(0, "rgba(232,150,96,0)"); gg.addColorStop(0.6, `rgba(214,150,118,${0.45 * k})`); gg.addColorStop(0.9, `rgba(250,180,120,${0.95 * k})`); gg.addColorStop(0.985, `rgba(255,196,140,${0.9 * k})`); gg.addColorStop(1, `rgba(255,196,140,0)`);
    c.fillStyle = gg; c.fillRect(x, h * 0.468, 2, h * 0.032);
  }
});
