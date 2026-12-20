// @ts-nocheck
// ★ V46 builder C — PRINT for the stream, the fill and the per-day (all through canvasTex / a font+image-safe twin of it).
//   · drawSeal(c, cx, cy, r, ink)  THE DEPARTMENT OF THE TREASURY seal: ring text "THE DEPARTMENT OF THE TREASURY" + "1789", the shield
//                                  with the balance scales (chief), the chevron with 13 stars, the key (base), the laurel-free ring rules
//   · brickTop / brickLong / brickShort  a 4,000-note brick of $100s (2 × 2 straps of 100 notes, 10 high: 0.312 × 0.109 × 0.132 m)
//                                  bound with ONE white paper strap round its middle that carries the Treasury seal
//   · scaleTex (silo sight-glass scale), plateText (engraved brass plate lines), counterTex (the LED cash-counter face)
import * as THREE from "three";
import { delayRender, continueRender } from "remotion";
import { aud } from "../bnx/aud";
import { FONTS_READY } from "../bnx/fonts";
import { canvasTex, rnd } from "./kit";
import { FIGURE, BODY, SERIF } from "./fonts3d";

export const BRK = { w: 0.312, h: 0.109, d: 0.132, strap: 0.082 };   // x along the notes' long side, y the 10 layers, z two notes wide
const SEAL_INK = "#163A6E", STRAP_PAPER = "#F3EFE4";

// ── the Treasury seal ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const star = (c, x, y, r) => {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r; c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); }
  c.closePath(); c.fill();
};
const arcText = (c, s, cx, cy, R, mid, px, top = true) => {
  // characters centred on angle `mid`, upright along the top (top = true) or along the bottom reading left → right
  c.font = `700 ${px}px ${SERIF}`;
  const widths = [...s].map((ch) => c.measureText(ch).width + px * 0.08);
  const tot = widths.reduce((a, b) => a + b, 0), span = tot / R;
  let a = top ? mid - span / 2 : mid + span / 2;
  c.textAlign = "center"; c.textBaseline = "middle";
  [...s].forEach((ch, i) => {
    const da = widths[i] / R, ac = top ? a + da / 2 : a - da / 2;
    c.save(); c.translate(cx + R * Math.cos(ac), cy + R * Math.sin(ac));
    c.rotate(top ? ac + Math.PI / 2 : ac - Math.PI / 2); c.fillText(ch, 0, 0); c.restore();
    a = top ? a + da : a - da;
  });
};
export const drawSeal = (c, cx, cy, r, ink = SEAL_INK) => {
  c.save();
  c.strokeStyle = ink; c.fillStyle = ink;
  // the rings
  c.lineWidth = r * 0.05; c.beginPath(); c.arc(cx, cy, r * 0.97, 0, Math.PI * 2); c.stroke();
  c.lineWidth = r * 0.02; c.beginPath(); c.arc(cx, cy, r * 0.9, 0, Math.PI * 2); c.stroke();
  c.lineWidth = r * 0.025; c.beginPath(); c.arc(cx, cy, r * 0.66, 0, Math.PI * 2); c.stroke();
  // the ring text
  const R = r * 0.78, px = Math.max(8, r * 0.15);
  arcText(c, "THE DEPARTMENT OF THE TREASURY", cx, cy, R, -Math.PI / 2, px, true);
  arcText(c, "1789", cx, cy, R, Math.PI / 2, px * 1.05, false);
  // two small stars between the text runs
  star(c, cx + R * Math.cos(Math.PI * 0.2), cy + R * Math.sin(Math.PI * 0.2), px * 0.35);
  star(c, cx + R * Math.cos(Math.PI * 0.8), cy + R * Math.sin(Math.PI * 0.8), px * 0.35);
  // the shield (flat top, pointed base)
  const sw = r * 0.78, sh = r * 0.95, sx = cx - sw / 2, sy = cy - sh * 0.47;
  const shield = () => { c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + sw, sy); c.lineTo(sx + sw, sy + sh * 0.55); c.quadraticCurveTo(sx + sw, sy + sh * 0.88, cx, sy + sh); c.quadraticCurveTo(sx, sy + sh * 0.88, sx, sy + sh * 0.55); c.closePath(); };
  c.save(); shield(); c.fillStyle = STRAP_PAPER; c.fill(); c.lineWidth = r * 0.035; c.stroke(); c.clip();
  // chief: the balance scales
  c.lineWidth = r * 0.025;
  const by = sy + sh * 0.2;
  c.beginPath(); c.moveTo(cx, sy + sh * 0.07); c.lineTo(cx, sy + sh * 0.33); c.stroke();
  c.beginPath(); c.moveTo(cx - sw * 0.3, by); c.lineTo(cx + sw * 0.3, by); c.stroke();
  for (const k of [-1, 1]) {
    const px0 = cx + k * sw * 0.3;
    c.beginPath(); c.moveTo(px0, by); c.lineTo(px0 - sw * 0.08, by + sh * 0.1); c.moveTo(px0, by); c.lineTo(px0 + sw * 0.08, by + sh * 0.1); c.stroke();
    c.beginPath(); c.arc(px0, by + sh * 0.1, sw * 0.09, 0, Math.PI); c.fill();
  }
  c.beginPath(); c.arc(cx, sy + sh * 0.07, r * 0.025, 0, Math.PI * 2); c.fill();
  // the chevron with 13 stars
  const cy0 = sy + sh * 0.6, cw = sh * 0.13;
  c.beginPath(); c.moveTo(sx - 2, cy0 + cw * 0.2); c.lineTo(cx, sy + sh * 0.37); c.lineTo(sx + sw + 2, cy0 + cw * 0.2); c.lineTo(sx + sw + 2, cy0 + cw * 1.25); c.lineTo(cx, sy + sh * 0.37 + cw * 1.05); c.lineTo(sx - 2, cy0 + cw * 1.25); c.closePath(); c.fill();
  c.fillStyle = STRAP_PAPER;
  for (let i = 0; i < 13; i++) {
    const t = i / 12, x = sx + sw * (0.06 + 0.88 * t);
    const yTop = t < 0.5 ? cy0 + cw * 0.2 + (sy + sh * 0.37 - cy0 - cw * 0.2) * (t / 0.5) : sy + sh * 0.37 + (cy0 + cw * 0.2 - sy - sh * 0.37) * ((t - 0.5) / 0.5);
    star(c, x, yTop + cw * 0.52, cw * 0.27);
  }
  // base: the key (bow, shank, bit)
  c.fillStyle = ink; c.strokeStyle = ink; c.lineWidth = r * 0.03;
  const ky = sy + sh * 0.8;
  c.beginPath(); c.arc(cx - sw * 0.2, ky, sw * 0.07, 0, Math.PI * 2); c.stroke();
  c.fillRect(cx - sw * 0.13, ky - r * 0.016, sw * 0.36, r * 0.032);
  c.fillRect(cx + sw * 0.15, ky, r * 0.03, sh * 0.07); c.fillRect(cx + sw * 0.07, ky, r * 0.03, sh * 0.05);
  c.restore();
  c.restore();
};

// ── an image + fonts safe canvas texture (the note scan must be in before the brick faces are drawn) ─────────────────────────────
const IMG = {};
const loadImg = (name) => {
  if (IMG[name]) return IMG[name];
  const o = { img: null, ready: null };
  if (typeof document !== "undefined") {
    const img = new Image(); o.img = img;
    o.ready = new Promise((res) => { img.onload = () => res(); img.onerror = () => res(); });
    img.src = aud(name);
  } else o.ready = Promise.resolve();
  return (IMG[name] = o);
};
const imgCache = new Map();
export const imgCanvasTex = (key, w, h, imgName, draw) => {
  if (imgCache.has(key)) return imgCache.get(key);
  const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  imgCache.set(key, t);
  if (typeof document === "undefined") return t;
  const hd = delayRender("c47 tex " + key);
  const im = loadImg(imgName);
  Promise.all([im.ready, FONTS_READY.catch(() => {})]).then(() => {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h, im.img);
    t.image = c; t.needsUpdate = true;
    continueRender(hd);
  });
  return t;
};

// paper-edge stripes for the brick sides: 10 straps of 100 sheets, a dark hairline between straps
const edges = (c, x0, w, h, seed) => {
  c.fillStyle = "#DCE1D2"; c.fillRect(x0, 0, w, h);
  const n = 10, bh = h / n;
  for (let b = 0; b < n; b++) {
    const y0 = b * bh;
    for (let i = 0; i < 26; i++) { c.fillStyle = rnd(seed + b * 31 + i) < 0.5 ? "rgba(110,130,100,0.10)" : "rgba(255,255,248,0.18)"; c.fillRect(x0, y0 + (i / 26) * bh, w, bh / 52); }
    c.fillStyle = "rgba(40,55,45,0.55)"; c.fillRect(x0, y0 + bh - 3, w, 3);
    c.fillStyle = "rgba(255,255,255,0.25)"; c.fillRect(x0, y0, w, 2);
  }
  // fine sheet grain
  for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(60,75,60,${rnd(seed + i) * 0.09})`; c.fillRect(x0 + rnd(seed + i + 7) * w, rnd(seed + i + 3) * h, 6 + rnd(i) * 40, 1); }
};
const strapPaper = (c, x0, w, h, seed = 3) => {
  c.fillStyle = STRAP_PAPER; c.fillRect(x0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd(seed + i) < 0.5 ? "140,120,90" : "255,255,255"},${rnd(seed + i + 1) * 0.08})`; c.fillRect(x0 + rnd(seed + i + 2) * w, rnd(seed + i + 3) * h, 2, 3); }
  c.fillStyle = SEAL_INK; c.fillRect(x0 + w * 0.06, 0, Math.max(3, w * 0.025), h); c.fillRect(x0 + w * 0.94 - Math.max(3, w * 0.025), 0, Math.max(3, w * 0.025), h);
};

// top/bottom: 2 × 2 notes (the $100 scan), the strap across the middle (x = along the brick's 0.312, y = across its 0.132)
export const brickTop = () => imgCanvasTex("c47_brick_top", 2048, 868, "bill100.png", (c, w, h, img) => {
  c.fillStyle = "#E6EAE2"; c.fillRect(0, 0, w, h);
  const nw = w / 2, nh = h / 2;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    try { c.drawImage(img, i * nw + 2, j * nh + 2, nw - 4, nh - 4); } catch (e) {}
    c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(i * nw, j * nh + nh - 3, nw, 3); c.fillRect(i * nw + nw - 3, j * nh, 3, nh);
  }
  const sw = (BRK.strap / BRK.w) * w, sx = (w - sw) / 2;
  strapPaper(c, sx, sw, h);
  drawSeal(c, w / 2, h / 2, sw * 0.42);
  // the paper sheen falls off at the edges
  const v = c.createLinearGradient(0, 0, 0, h); v.addColorStop(0, "rgba(0,0,0,0.12)"); v.addColorStop(0.05, "rgba(0,0,0,0)"); v.addColorStop(0.95, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.12)");
  c.fillStyle = v; c.fillRect(0, 0, w, h);
});
// long side (faces ±z): 0.312 × 0.109 — the note stack edge-on, the strap with a small seal
export const brickLong = () => canvasTex("c47_brick_long", 1024, 358, (c, w, h) => {
  edges(c, 0, w, h, 11);
  c.fillStyle = "rgba(30,40,35,0.35)"; c.fillRect(w / 2 - 2, 0, 4, h);   // the two strap columns meet
  const sw = (BRK.strap / BRK.w) * w, sx = (w - sw) / 2;
  strapPaper(c, sx, sw, h, 21);
  drawSeal(c, w / 2, h / 2, Math.min(sw, h) * 0.42);
});
// short side (faces ±x): 0.132 × 0.109 — edges only (the strap runs round the middle, not the ends)
export const brickShort = () => canvasTex("c47_brick_short", 512, 422, (c, w, h) => {
  edges(c, 0, w, h, 41);
  c.fillStyle = "rgba(30,40,35,0.35)"; c.fillRect(w / 2 - 2, 0, 4, h);
});
// the materials for a brick box (BoxGeometry face order: +x, −x, +y, −y, +z, −z)
let BM = null;
export const brickMats = () => {
  if (BM) return BM;
  const top = new THREE.MeshStandardMaterial({ map: brickTop(), roughness: 0.78, envMapIntensity: 0.5 });
  const lng = new THREE.MeshStandardMaterial({ map: brickLong(), roughness: 0.86, envMapIntensity: 0.4 });
  const sht = new THREE.MeshStandardMaterial({ map: brickShort(), roughness: 0.88, envMapIntensity: 0.4 });
  BM = [sht, sht, top, top, lng, lng];
  return BM;
};

// ── the silo's engraved scale (a tall strip beside the sight glass): ticks every 0.25 m, a long tick + numeral-free bar each metre ──
export const scaleTex = (hM) => canvasTex("c47_scale_" + hM, 256, 2048, (c, w, h) => {
  c.fillStyle = "#B08A45"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "90,60,20" : "255,235,190"},${rnd(i + 1) * 0.12})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1, 4 + rnd(i + 4) * 12); }
  const n = Math.round(hM * 4);
  for (let i = 0; i <= n; i++) {
    const y = h - (i / n) * h, major = i % 4 === 0, half = i % 2 === 0;
    c.fillStyle = "#3A2808"; c.fillRect(major ? 20 : half ? 70 : 110, y - (major ? 5 : 3), w - (major ? 40 : half ? 90 : 130), major ? 10 : 6);
    c.fillStyle = "rgba(255,240,200,0.5)"; c.fillRect(major ? 20 : half ? 70 : 110, y + (major ? 5 : 3), w - (major ? 40 : half ? 90 : 130), 2);
  }
  c.strokeStyle = "#3A2808"; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12);
});

// ── engraved plate text: dark engraved letters with a light lower lip, on transparent (laid 5 mm proud over a brass plate) ───────────
export const plateText = (key, text, w, h, px, font = FIGURE, track = 6, gilt = false) => canvasTex("c47_pt_" + key + (gilt ? "_g" : ""), w, h, (c) => {
  c.clearRect(0, 0, w, h);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `400 ${px}px ${font}`; if ("letterSpacing" in c) c.letterSpacing = track + "px";
  const y = h / 2 + px * 0.36;
  if (gilt) {   // V46 integrator: gilt letters in a dark engraved bed, so the figure reads on the dim bronze (was dark on bronze, low contrast)
    c.fillStyle = "rgba(8,6,2,0.85)"; c.fillText(text, w / 2 + 5, y + 7);
    c.fillStyle = "#FFE6A8"; c.fillText(text, w / 2, y);
  } else {
    c.fillStyle = "rgba(255,236,190,0.55)"; c.fillText(text, w / 2 + 2, y + 4);
    c.fillStyle = "#1E1406"; c.fillText(text, w / 2, y);
  }
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});

// ── THE CASH-COUNTER face: LED figures on black glass (amber-white), quantised per $1M; and its PER DAY line ─────────────────────────
export const counterTex = (m) => canvasTex("c47_cnt_" + m, 1536, 512, (c, w, h) => {
  c.fillStyle = "#05080D"; c.fillRect(0, 0, w, h);
  // the unlit segments' ghost (an LED face shows its 8s faintly)
  c.textAlign = "right"; c.textBaseline = "alphabetic"; c.font = `400 400px ${FIGURE}`;
  if ("letterSpacing" in c) c.letterSpacing = "18px";
  c.fillStyle = "rgba(255,190,90,0.06)"; c.fillText("$88M", w - 70, h / 2 + 150);
  c.shadowColor = "rgba(255,190,90,0.85)"; c.shadowBlur = 28;
  c.fillStyle = "#FFD89A"; c.fillText(`$${m}M`, w - 70, h / 2 + 150);
  c.shadowBlur = 0;
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  // the glass's faint horizontal scan texture
  for (let y = 0; y < h; y += 6) { c.fillStyle = "rgba(0,0,0,0.18)"; c.fillRect(0, y, w, 2); }
});
