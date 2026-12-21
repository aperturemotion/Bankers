// @ts-nocheck
// ★ V47 rev 2 builder I2 — every printed / painted surface of THE LIVING ROOM (question, 1856–2078), through kit.canvasTex (font-safe):
//   the two oil paintings (brush-stroke passes over a real composition, canvas weave), the phone's home screen (wallpaper, status bar,
//   a weather widget, app icons with names, dock) and its notification banner "Check your score", the book covers and page edges, the TV
//   remote's printed top (button legends), the wool rug, the knitted throw, the pillow fabrics, the fruit skins, the night street outside.
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

const F = (w, px) => `${w} ${px}px ${BODY}`;
export const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
export const tx = (c, s, x, y, px, wt = 600, color = "#111", align = "left", track = 0) => {
  c.font = F(wt, px); c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillText(s, x, y); const w = c.measureText(s).width;
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  return w;
};
const lerpC = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const hex = (s) => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];

// ── THE PAINTINGS: compose → impasto brush pass sampling the composition → canvas weave ───────────────────────────────────────
const brushPass = (c, w, h, seed, n, len, wid, dirAt) => {
  const src = c.getImageData(0, 0, w, h).data;
  for (let i = 0; i < n; i++) {
    const x = rnd(seed + i * 1.37) * w, y = rnd(seed + i * 2.71) * h;
    const k = (Math.floor(y) * w + Math.floor(x)) * 4; const j = 18 * (rnd(seed + i * 5.3) - 0.5);
    const r = Math.max(0, Math.min(255, src[k] + j)), g = Math.max(0, Math.min(255, src[k + 1] + j)), b = Math.max(0, Math.min(255, src[k + 2] + j));
    const a = dirAt(x, y) + 0.35 * (rnd(seed + i * 7.1) - 0.5), L = len * (0.6 + 0.8 * rnd(seed + i * 3.3)), W = wid * (0.6 + 0.8 * rnd(seed + i * 4.4));
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = `rgba(${r},${g},${b},0.85)`; c.beginPath(); c.ellipse(0, 0, L / 2, W / 2, 0, 0, 7); c.fill();
    c.fillStyle = `rgba(255,255,255,${0.10 * rnd(seed + i)})`; c.beginPath(); c.ellipse(-L * 0.1, -W * 0.2, L * 0.35, W * 0.18, 0, 0, 7); c.fill();   // the paint ridge catching light
    c.restore();
  }
};
const weave = (c, w, h, seed) => {
  for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(0,0,0,${0.035 + 0.02 * rnd(seed + y)})`; c.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 3) { c.fillStyle = `rgba(255,255,255,${0.025 + 0.02 * rnd(seed + x * 3)})`; c.fillRect(x, 0, 1, h); }
};
/** painting 1: a coast at dusk — layered sky with clouds, a headland, the sea with light on it, rocks and a small sailboat */
export const paintingCoast = () => canvasTex("i2eq_paint_coast", 1024, 1280, (c, w, h) => {
  const sky = c.createLinearGradient(0, 0, 0, h * 0.58); sky.addColorStop(0, "#2B4A78"); sky.addColorStop(0.45, "#6F8FB8"); sky.addColorStop(0.8, "#E9C08A"); sky.addColorStop(1, "#F2D7A6");
  c.fillStyle = sky; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) { const cx = rnd(i * 3 + 1) * w, cy = 120 + rnd(i * 5 + 2) * 420, rw = 160 + 220 * rnd(i * 7), rh = 40 + 50 * rnd(i * 11);
    const g = c.createRadialGradient(cx, cy, 0, cx, cy, rw); g.addColorStop(0, i % 2 ? "rgba(246,226,200,0.85)" : "rgba(190,170,190,0.75)"); g.addColorStop(1, "rgba(200,190,200,0)"); c.fillStyle = g; c.beginPath(); c.ellipse(cx, cy, rw, rh, 0, 0, 7); c.fill(); }
  c.fillStyle = "#F7E3BB"; c.beginPath(); c.arc(w * 0.66, h * 0.55, 34, 0, 7); c.fill();       // the low sun
  // the headland
  c.fillStyle = "#3B4E5E"; c.beginPath(); c.moveTo(0, h * 0.5); for (let x = 0; x <= w * 0.55; x += 10) c.lineTo(x, h * 0.5 - 90 * Math.sin(x / (w * 0.55) * Math.PI) * (0.8 + 0.2 * Math.sin(x * 0.05))); c.lineTo(w * 0.55, h * 0.6); c.lineTo(0, h * 0.62); c.closePath(); c.fill();
  // the sea
  const sea = c.createLinearGradient(0, h * 0.58, 0, h); sea.addColorStop(0, "#5E7FA3"); sea.addColorStop(0.5, "#2F557E"); sea.addColorStop(1, "#1B3556"); c.fillStyle = sea; c.fillRect(0, h * 0.58, w, h);
  for (let i = 0; i < 260; i++) { const y = h * 0.58 + Math.pow(rnd(i * 3), 1.5) * h * 0.42, x = w * 0.66 + (rnd(i * 5) - 0.5) * (60 + (y - h * 0.58) * 0.9); c.fillStyle = `rgba(250,226,180,${0.5 * rnd(i * 7)})`; c.fillRect(x, y, 10 + 30 * rnd(i), 3); }
  // rocks in the foreground and the surf
  c.fillStyle = "#2A2F35"; c.beginPath(); c.moveTo(0, h); c.lineTo(0, h * 0.82); c.quadraticCurveTo(w * 0.18, h * 0.76, w * 0.32, h * 0.86); c.quadraticCurveTo(w * 0.42, h * 0.92, w * 0.5, h); c.closePath(); c.fill();
  c.fillStyle = "rgba(240,244,248,0.8)"; for (let i = 0; i < 40; i++) { c.beginPath(); c.ellipse(w * (0.25 + 0.3 * rnd(i)), h * (0.86 + 0.08 * rnd(i * 3)), 30 * rnd(i * 5) + 10, 5, -0.2, 0, 7); c.fill(); }
  // a small sailboat on the horizon
  c.fillStyle = "#F4EBDD"; c.beginPath(); c.moveTo(w * 0.8, h * 0.535); c.lineTo(w * 0.8, h * 0.47); c.lineTo(w * 0.83, h * 0.535); c.closePath(); c.fill(); c.fillStyle = "#1F2A36"; c.fillRect(w * 0.785, h * 0.535, 40, 7);
  brushPass(c, w, h, 11, 9000, 30, 9, (x, y) => (y < h * 0.58 ? 0.05 * Math.sin(x * 0.01) : (y > h * 0.8 && x < w * 0.5 ? -0.5 : 0)));
  brushPass(c, w, h, 23, 5000, 14, 5, () => 0);
  weave(c, w, h, 3);
});
/** painting 2: a mountain lake — peaks with snow, a pine forest, the lake with reflections, a meadow foreground with flowers */
export const paintingLake = () => canvasTex("i2eq_paint_lake2", 1024, 1280, (c, w, h) => {
  const sky = c.createLinearGradient(0, 0, 0, h * 0.5); sky.addColorStop(0, "#56809F"); sky.addColorStop(0.6, "#A9C3D6"); sky.addColorStop(1, "#E3E6DF"); c.fillStyle = sky; c.fillRect(0, 0, w, h);
  // soft cumulus: many overlapping lit / shaded puffs
  for (let k = 0; k < 5; k++) { const cx = w * (0.1 + 0.2 * k) + 60 * rnd(k * 9), cy = h * (0.08 + 0.06 * rnd(k * 4)), sz = 70 + 50 * rnd(k * 6);
    for (let i = 0; i < 26; i++) { const px = cx + (rnd(k * 50 + i) - 0.5) * sz * 3, py = cy + (rnd(k * 70 + i) - 0.5) * sz * 0.7, r = sz * (0.35 + 0.4 * rnd(k * 90 + i));
      const g = c.createRadialGradient(px - r * 0.3, py - r * 0.4, r * 0.1, px, py, r); g.addColorStop(0, "rgba(255,252,246,0.85)"); g.addColorStop(0.7, "rgba(214,222,230,0.5)"); g.addColorStop(1, "rgba(200,212,224,0)"); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, 7); c.fill(); } }
  // fractal ridge line
  const fr = (x, seed, f1) => { let v = 0, a = 1, f = f1; for (let o = 0; o < 6; o++) { v += a * Math.sin(x * f + seed * (o + 1) * 1.7) * (0.6 + 0.4 * Math.sin(x * f * 0.37 + o)); a *= 0.5; f *= 2.1; } return v; };
  const range = (y0, amp, f1, seed, lit, shade, haze, snowLine) => {
    const H = []; for (let x = 0; x <= w; x += 2) H.push(y0 - amp * (0.55 + 0.45 * fr(x, seed, f1)));
    for (let xi = 0; xi < H.length; xi++) {
      const x = xi * 2, top = H[xi], slope = (H[Math.min(H.length - 1, xi + 1)] - H[Math.max(0, xi - 1)]);
      const t = Math.max(0, Math.min(1, 0.5 + slope * 0.25));            // faces turned to the light (left) are lighter
      const col = lerpC(hex(shade), hex(lit), t);
      const g = c.createLinearGradient(0, top, 0, y0 + 40); g.addColorStop(0, `rgb(${col})`); g.addColorStop(1, haze); c.fillStyle = g; c.fillRect(x, top, 2.2, y0 + 60 - top);
      if (snowLine && top < snowLine) { const depth = (snowLine - top) * (0.5 + 0.5 * rnd(xi * 3.1 + seed)); const sc = lerpC([176, 190, 210], [250, 250, 252], t);
        const sg = c.createLinearGradient(0, top, 0, top + depth); sg.addColorStop(0, `rgba(${sc},0.98)`); sg.addColorStop(0.8, `rgba(${sc},0.85)`); sg.addColorStop(1, `rgba(${sc},0)`); c.fillStyle = sg; c.fillRect(x, top, 2.2, depth); }
    }
  };
  range(h * 0.43, 300, 0.0045, 1.3, "#A7B4C4", "#5E6E86", "#B9C6D2", h * 0.3);
  range(h * 0.5, 150, 0.009, 4.1, "#6F8466", "#3D4F4A", "#7E8F86", 0);
  // the pine forest at the shore: layered conifers, each with tiers of boughs
  for (let i = 0; i < 260; i++) { const x = rnd(i * 3) * w, base = h * 0.535 + 12 * rnd(i * 5), th = 50 + 90 * rnd(i * 7), wd = th * 0.2;
    const dk = i % 3 ? [26, 52, 44] : [36, 66, 54];
    for (let k = 0; k < 6; k++) { const yy = base - th + th * k / 6, bw = wd * (0.3 + 0.75 * k / 6); c.fillStyle = `rgb(${dk[0] + k * 2},${dk[1] + k * 3},${dk[2] + k * 2})`; c.beginPath(); c.moveTo(x, yy - th * 0.08); c.lineTo(x + bw, yy + th * 0.16); c.lineTo(x - bw, yy + th * 0.16); c.closePath(); c.fill();
      c.fillStyle = "rgba(170,190,140,0.18)"; c.beginPath(); c.moveTo(x, yy - th * 0.08); c.lineTo(x - bw, yy + th * 0.16); c.lineTo(x - bw * 0.4, yy + th * 0.16); c.closePath(); c.fill(); } }
  // the lake: mirrored, darker, with ripples
  const img = c.getImageData(0, Math.floor(h * 0.25), w, Math.floor(h * 0.3));
  c.save(); c.translate(0, h * 1.08); c.scale(1, -1); c.globalAlpha = 0.55; const t = document.createElement("canvas"); t.width = w; t.height = img.height; t.getContext("2d").putImageData(img, 0, 0); c.drawImage(t, 0, h * 0.25); c.restore();
  c.fillStyle = "rgba(30,60,90,0.35)"; c.fillRect(0, h * 0.54, w, h * 0.2);
  for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(230,240,250,${0.25 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, h * 0.55 + rnd(i * 5) * h * 0.18, 20 + 40 * rnd(i * 7), 2); }
  // the meadow foreground with flowers
  const mg = c.createLinearGradient(0, h * 0.72, 0, h); mg.addColorStop(0, "#5D7A3E"); mg.addColorStop(1, "#33492A"); c.fillStyle = mg; c.beginPath(); c.moveTo(0, h * 0.76); c.quadraticCurveTo(w * 0.5, h * 0.7, w, h * 0.78); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill();
  for (let i = 0; i < 500; i++) { c.fillStyle = ["#E8C14A", "#F2EFE6", "#C9603E", "#9B7FC4"][i % 4]; c.beginPath(); c.arc(rnd(i * 13) * w, h * 0.77 + rnd(i * 17) * h * 0.23, 2 + 4 * rnd(i), 0, 7); c.fill(); }
  brushPass(c, w, h, 41, 9000, 26, 8, (x, y) => (y > h * 0.54 && y < h * 0.74 ? 0 : y > h * 0.74 ? -1.2 + 0.4 * Math.sin(x * 0.02) : 0.2 * Math.sin(x * 0.008)));
  brushPass(c, w, h, 59, 5000, 12, 4, () => 0.1);
  weave(c, w, h, 7);
});

// ── THE PHONE: home screen (1000 × 2172 = 71.5 × 155-mm glass aspect of the display) and the notification ───────────────────────
export const PS = { w: 1000, h: 2130 };
const icon = (c, x, y, s, kind) => {
  const bg = { mail: ["#3B8CF5", "#1866D6"], cal: ["#FFFFFF", "#F1F1F1"], photos: ["#FFFFFF", "#F4F4F4"], camera: ["#9AA0A8", "#5E636B"], maps: ["#8FD07A", "#4FA3E0"], weather: ["#5AA8F0", "#1F6FD0"], clock: ["#1C1C1E", "#000"], notes: ["#FFE680", "#F9C93C"],
    remind: ["#FFFFFF", "#F2F2F2"], bank: ["#1F5FB8", "#0B3A7A"], wallet: ["#2A2A2E", "#000"], music: ["#FF6A7C", "#F23652"], news: ["#FF6A6A", "#E83A3A"], health: ["#FFFFFF", "#F2F2F2"], settings: ["#A3A8AF", "#6E737A"], credit: ["#2D7BE5", "#0E3F8C"],
    phone: ["#6EE27A", "#2EBF45"], msg: ["#6EE27A", "#2EBF45"], browser: ["#FFFFFF", "#EDEDED"], files: ["#5DB2FF", "#1E7BE8"], podcasts: ["#C66CF0", "#8A2FD0"], store: ["#4FB0FF", "#1673E6"] }[kind];
  const g = c.createLinearGradient(0, y, 0, y + s); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); c.fillStyle = g; rr(c, x, y, s, s, s * 0.225); c.fill();
  const cx = x + s / 2, cy = y + s / 2, W = "#FFFFFF";
  c.lineCap = "round"; c.lineJoin = "round";
  if (kind === "mail") { c.fillStyle = W; rr(c, x + s * 0.18, y + s * 0.3, s * 0.64, s * 0.42, 8); c.fill(); c.strokeStyle = "#1866D6"; c.lineWidth = 6; c.beginPath(); c.moveTo(x + s * 0.2, y + s * 0.33); c.lineTo(cx, cy + 4); c.lineTo(x + s * 0.8, y + s * 0.33); c.stroke(); }
  else if (kind === "cal") { tx(c, "MON", cx, y + s * 0.3, s * 0.15, 700, "#E5453B", "center"); tx(c, "21", cx, y + s * 0.78, s * 0.46, 400, "#111", "center"); }
  else if (kind === "photos") { ["#F6B73C", "#E8574C", "#C04FD0", "#4E7BE8", "#3EC1D3", "#7BCB50"].forEach((col, i) => { c.save(); c.translate(cx, cy); c.rotate(i * Math.PI / 3); c.fillStyle = col; c.globalAlpha = 0.85; c.beginPath(); c.ellipse(0, -s * 0.17, s * 0.1, s * 0.17, 0, 0, 7); c.fill(); c.restore(); }); c.globalAlpha = 1; }
  else if (kind === "camera") { c.fillStyle = "#2B2D31"; rr(c, x + s * 0.17, y + s * 0.32, s * 0.66, s * 0.44, 10); c.fill(); c.fillStyle = "#D5D8DC"; c.beginPath(); c.arc(cx, cy + 6, s * 0.15, 0, 7); c.fill(); c.fillStyle = "#1D3B5A"; c.beginPath(); c.arc(cx, cy + 6, s * 0.1, 0, 7); c.fill(); }
  else if (kind === "maps") { c.strokeStyle = W; c.lineWidth = 10; c.beginPath(); c.moveTo(x + s * 0.1, y + s * 0.7); c.lineTo(x + s * 0.9, y + s * 0.35); c.stroke(); c.fillStyle = "#E8453B"; c.beginPath(); c.arc(cx, y + s * 0.4, s * 0.1, 0, 7); c.fill(); }
  else if (kind === "weather") { c.fillStyle = "#FFD84A"; c.beginPath(); c.arc(x + s * 0.4, y + s * 0.42, s * 0.16, 0, 7); c.fill(); c.fillStyle = W; c.beginPath(); c.ellipse(x + s * 0.58, y + s * 0.62, s * 0.24, s * 0.12, 0, 0, 7); c.fill(); }
  else if (kind === "clock") { c.fillStyle = W; c.beginPath(); c.arc(cx, cy, s * 0.38, 0, 7); c.fill(); c.strokeStyle = "#111"; c.lineWidth = 5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, cy - s * 0.26); c.moveTo(cx, cy); c.lineTo(cx + s * 0.18, cy + 4); c.stroke(); c.fillStyle = "#F08A24"; c.fillRect(cx - 1, cy, 3, s * 0.3); }
  else if (kind === "notes") { c.fillStyle = "#FFFDF3"; c.fillRect(x, y + s * 0.3, s, s * 0.7); c.fillStyle = "rgba(0,0,0,0.12)"; for (let i = 0; i < 4; i++) c.fillRect(x + s * 0.12, y + s * (0.45 + i * 0.13), s * 0.76, 3); }
  else if (kind === "remind") { ["#3B8CF5", "#E8453B", "#F6A623"].forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.arc(x + s * 0.24, y + s * (0.28 + i * 0.22), s * 0.07, 0, 7); c.stroke(); c.fillStyle = "#C8C8CC"; c.fillRect(x + s * 0.38, y + s * (0.27 + i * 0.22), s * 0.44, 5); }); }
  else if (kind === "bank") { c.fillStyle = W; c.beginPath(); c.moveTo(x + s * 0.18, y + s * 0.4); c.lineTo(cx, y + s * 0.2); c.lineTo(x + s * 0.82, y + s * 0.4); c.closePath(); c.fill(); for (let i = 0; i < 4; i++) c.fillRect(x + s * (0.24 + i * 0.15), y + s * 0.44, s * 0.07, s * 0.28); c.fillRect(x + s * 0.18, y + s * 0.74, s * 0.64, s * 0.07); }
  else if (kind === "wallet") { ["#F6A623", "#4FB06C", "#3B8CF5", "#E8453B"].forEach((col, i) => { c.fillStyle = col; rr(c, x + s * 0.16, y + s * (0.22 + i * 0.09), s * 0.68, s * 0.3, 8); c.fill(); }); c.fillStyle = "#2A2A2E"; rr(c, x + s * 0.14, y + s * 0.52, s * 0.72, s * 0.3, 8); c.fill(); }
  else if (kind === "music") { c.fillStyle = W; c.beginPath(); c.arc(x + s * 0.38, y + s * 0.68, s * 0.09, 0, 7); c.fill(); c.beginPath(); c.arc(x + s * 0.66, y + s * 0.6, s * 0.09, 0, 7); c.fill(); c.fillRect(x + s * 0.44, y + s * 0.24, s * 0.05, s * 0.44); c.fillRect(x + s * 0.72, y + s * 0.18, s * 0.05, s * 0.42); c.beginPath(); c.moveTo(x + s * 0.44, y + s * 0.24); c.lineTo(x + s * 0.77, y + s * 0.18); c.lineTo(x + s * 0.77, y + s * 0.28); c.lineTo(x + s * 0.44, y + s * 0.34); c.fill(); }
  else if (kind === "news") { c.fillStyle = W; rr(c, x + s * 0.2, y + s * 0.2, s * 0.6, s * 0.6, 10); c.fill(); c.fillStyle = "#E83A3A"; tx(c, "N", cx, cy + s * 0.14, s * 0.4, 800, "#E83A3A", "center"); }
  else if (kind === "health") { c.fillStyle = "#FF3B5C"; c.beginPath(); c.moveTo(cx, y + s * 0.78); c.bezierCurveTo(x + s * 0.1, y + s * 0.5, x + s * 0.25, y + s * 0.15, cx, y + s * 0.35); c.bezierCurveTo(x + s * 0.75, y + s * 0.15, x + s * 0.9, y + s * 0.5, cx, y + s * 0.78); c.fill(); }
  else if (kind === "settings") { c.save(); c.translate(cx, cy); for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.fillStyle = "#3E4248"; c.fillRect(-s * 0.05, -s * 0.38, s * 0.1, s * 0.12); } c.fillStyle = "#3E4248"; c.beginPath(); c.arc(0, 0, s * 0.27, 0, 7); c.fill(); c.fillStyle = "#C8CCD2"; c.beginPath(); c.arc(0, 0, s * 0.14, 0, 7); c.fill(); c.restore(); }
  else if (kind === "credit") { c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = s * 0.09; c.beginPath(); c.arc(cx, y + s * 0.62, s * 0.3, Math.PI, 0); c.stroke(); c.strokeStyle = "#7DF0A8"; c.beginPath(); c.arc(cx, y + s * 0.62, s * 0.3, Math.PI, Math.PI * 1.72); c.stroke(); c.strokeStyle = W; c.lineWidth = 6; c.beginPath(); c.moveTo(cx, y + s * 0.62); c.lineTo(cx + s * 0.17, y + s * 0.42); c.stroke(); c.fillStyle = W; c.beginPath(); c.arc(cx, y + s * 0.62, s * 0.05, 0, 7); c.fill(); }
  else if (kind === "phone") { c.fillStyle = W; c.save(); c.translate(cx, cy); c.rotate(-0.7); rr(c, -s * 0.1, -s * 0.28, s * 0.2, s * 0.56, s * 0.08); c.fill(); c.restore(); }
  else if (kind === "msg") { c.fillStyle = W; c.beginPath(); c.ellipse(cx, cy - 4, s * 0.32, s * 0.25, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(x + s * 0.28, y + s * 0.62); c.lineTo(x + s * 0.22, y + s * 0.8); c.lineTo(x + s * 0.42, y + s * 0.68); c.fill(); }
  else if (kind === "browser") { c.strokeStyle = "#1E7BE8"; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, s * 0.34, 0, 7); c.stroke(); c.fillStyle = "#E8453B"; c.beginPath(); c.moveTo(cx, cy - s * 0.26); c.lineTo(cx + s * 0.06, cy); c.lineTo(cx - s * 0.06, cy); c.fill(); c.fillStyle = "#C8C8CC"; c.beginPath(); c.moveTo(cx, cy + s * 0.26); c.lineTo(cx + s * 0.06, cy); c.lineTo(cx - s * 0.06, cy); c.fill(); }
  else if (kind === "files") { c.fillStyle = W; rr(c, x + s * 0.18, y + s * 0.3, s * 0.64, s * 0.46, 8); c.fill(); c.fillRect(x + s * 0.18, y + s * 0.24, s * 0.26, s * 0.1); }
  else if (kind === "podcasts") { c.strokeStyle = W; c.lineWidth = 6; for (const r of [0.14, 0.26]) { c.beginPath(); c.arc(cx, cy - 6, s * r, Math.PI * 0.8, Math.PI * 2.2); c.stroke(); } c.fillStyle = W; c.beginPath(); c.arc(cx, cy - 6, s * 0.06, 0, 7); c.fill(); c.fillRect(cx - 5, cy + 6, 10, s * 0.26); }
  else if (kind === "store") { c.strokeStyle = W; c.lineWidth = 9; c.beginPath(); c.moveTo(x + s * 0.32, y + s * 0.72); c.lineTo(cx, y + s * 0.26); c.lineTo(x + s * 0.68, y + s * 0.72); c.moveTo(x + s * 0.28, y + s * 0.58); c.lineTo(x + s * 0.72, y + s * 0.58); c.stroke(); }
};
const statusBar = (c, w, dark = false) => {
  const col = dark ? "#111" : "#FFFFFF";
  tx(c, "9:41", 120, 98, 50, 700, col, "center");
  // signal bars, wi-fi, battery
  for (let i = 0; i < 4; i++) { c.fillStyle = col; rr(c, 700 + i * 18, 86 - 10 - i * 8, 12, 14 + i * 8, 3); c.fill(); }
  c.strokeStyle = col; c.lineWidth = 6; c.lineCap = "round"; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(800, 98, 10 + i * 12, -Math.PI * 0.75, -Math.PI * 0.25); c.stroke(); }
  c.lineWidth = 3; rr(c, 846, 66, 70, 34, 10); c.stroke(); c.fillStyle = col; rr(c, 851, 71, 46, 24, 6); c.fill(); rr(c, 919, 76, 5, 14, 2); c.fill();
};
export const homeTex = () => canvasTex("i2eq_home2", PS.w, PS.h, (c, w, h) => {
  // the wallpaper: deep blue waves with soft light
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#0E2C63"); g.addColorStop(0.5, "#1D4C9A"); g.addColorStop(1, "#0A1D45"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 6; k++) { const y0 = h * (0.2 + 0.13 * k); const wg = c.createLinearGradient(0, y0 - 200, 0, y0 + 300); wg.addColorStop(0, `rgba(${90 + k * 20},${150 + k * 12},255,0)`); wg.addColorStop(0.5, `rgba(${90 + k * 20},${150 + k * 12},255,${0.18 + 0.03 * k})`); wg.addColorStop(1, "rgba(80,140,255,0)"); c.fillStyle = wg;
    c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 10) c.lineTo(x, y0 + 120 * Math.sin(x * 0.004 + k * 1.3) + 60 * Math.sin(x * 0.011 + k)); c.lineTo(w, h); c.closePath(); c.fill(); }
  const vg = c.createRadialGradient(w * 0.5, h * 0.45, w * 0.2, w * 0.5, h * 0.5, h * 0.7); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.35)"); c.fillStyle = vg; c.fillRect(0, 0, w, h);
  statusBar(c, w);
  // the camera cut-out (a pill) at the top centre
  c.fillStyle = "#000"; rr(c, w / 2 - 125, 46, 250, 74, 37); c.fill();
  // a weather widget (2 × 2) and a calendar widget (2 × 2)
  const glass = (x, y, ww, hh) => { c.fillStyle = "rgba(255,255,255,0.16)"; rr(c, x, y, ww, hh, 46); c.fill(); c.strokeStyle = "rgba(255,255,255,0.18)"; c.lineWidth = 2; c.stroke(); };
  glass(64, 196, 420, 420); tx(c, "Home", 100, 262, 38, 700, "#FFF"); tx(c, "41°", 100, 382, 110, 300, "#FFF");
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(130, 470, 22, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,0.75)"; c.beginPath(); c.ellipse(165, 490, 46, 22, 0, 0, 7); c.fill();
  tx(c, "Partly cloudy", 100, 556, 32, 600, "#FFF"); tx(c, "H:47° L:33°", 100, 596, 30, 500, "rgba(255,255,255,0.85)");
  glass(516, 196, 420, 420); tx(c, "MONDAY", 552, 262, 32, 700, "#FF6B5E"); tx(c, "21", 552, 370, 100, 400, "#FFF");
  c.fillStyle = "#4D9BFF"; c.fillRect(552, 420, 6, 70); tx(c, "Dinner", 574, 448, 32, 700, "#FFF"); tx(c, "7:30 – 9:00 PM", 574, 486, 28, 500, "rgba(255,255,255,0.8)");
  tx(c, "No more events today", 552, 572, 26, 500, "rgba(255,255,255,0.75)");
  tx(c, "Weather", 274, 660, 28, 500, "#FFF", "center"); tx(c, "Calendar", 726, 660, 28, 500, "#FFF", "center");
  // the app grid (4 × 4) with names
  const apps = [["mail", "Mail"], ["cal", "Calendar"], ["photos", "Photos"], ["camera", "Camera"], ["maps", "Maps"], ["clock", "Clock"], ["notes", "Notes"], ["remind", "Reminders"],
    ["bank", "Bank"], ["wallet", "Wallet"], ["credit", "Credit Score"], ["health", "Health"], ["news", "News"], ["podcasts", "Podcasts"], ["files", "Files"], ["settings", "Settings"]];
  const S = 186, gx = [64, 314, 564, 750 + 64 - 64], X = (i) => 64 + i * (S + 52.7);
  apps.forEach(([k, name], i) => { const col = i % 4, row = Math.floor(i / 4); const x = X(col), y = 712 + row * 270; icon(c, x, y, S, k); tx(c, name, x + S / 2, y + S + 48, 29, 500, "#FFFFFF", "center"); });
  // a badge on Mail
  c.fillStyle = "#FF3B30"; c.beginPath(); c.arc(X(0) + S - 6, 712 + 6, 30, 0, 7); c.fill(); tx(c, "3", X(0) + S - 6, 712 + 19, 36, 700, "#FFF", "center");
  // the search pill, the dock
  c.fillStyle = "rgba(255,255,255,0.22)"; rr(c, w / 2 - 120, 1786, 240, 60, 30); c.fill();
  c.strokeStyle = "#FFF"; c.lineWidth = 4; c.beginPath(); c.arc(w / 2 - 66, 1813, 11, 0, 7); c.stroke(); c.beginPath(); c.moveTo(w / 2 - 58, 1821); c.lineTo(w / 2 - 50, 1829); c.stroke(); tx(c, "Search", w / 2 + 18, 1826, 30, 600, "#FFF", "center");
  c.fillStyle = "rgba(255,255,255,0.2)"; rr(c, 34, 1866, w - 68, 214, 70); c.fill();
  [["phone"], ["msg"], ["browser"], ["music"]].forEach(([k], i) => icon(c, X(i), 1880, S, k));
  c.fillStyle = "rgba(255,255,255,0.85)"; rr(c, w / 2 - 140, h - 26, 280, 12, 6); c.fill();
});
/** the notification banner (its own plane, slides down from under the status bar): app icon, app name, time, title, body */
export const NB = { w: 940, h: 288 };
export const notifTex = () => canvasTex("i2eq_notif3", NB.w, NB.h, (c, w, h) => {
  c.save(); c.shadowColor = "rgba(0,0,0,0.35)"; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = "rgb(244,245,249)"; rr(c, 10, 8, w - 20, h - 26, 56); c.fill(); c.restore();
  icon(c, 44, 46, 104, "credit");
  tx(c, "CREDIT SCORE", 176, 82, 28, 600, "#6A6E76", "left", 1);
  tx(c, "now", w - 50, 82, 28, 500, "#8A8E96", "right");
  tx(c, "Check your score", 176, 148, 52, 800, "#111318");
  tx(c, "Your credit score was updated today.", 176, 196, 34, 500, "#2C2F35");
  tx(c, "Tap to see what changed.", 176, 238, 34, 500, "#2C2F35");
});

// ── THE BOOKS: cloth covers with real titles, spines, page edges ───────────────────────────────────────────────────────────────
const BOOKS = [
  { t: ["THE", "HOUSE", "BOOK"], a: "Interiors and Ideas", col: "#1F3A5F", ink: "#E8D7A8" },
  { t: ["COASTS", "OF THE", "WORLD"], a: "A Photographic Atlas", col: "#D9CFB8", ink: "#1D2A3A" },
  { t: ["A SHORT", "HISTORY OF", "MONEY"], a: "Revised Edition", col: "#6B2730", ink: "#F0E3C4" },
  { t: ["SLOW", "COOKING"], a: "Recipes for Every Season", col: "#2F4A3A", ink: "#F2EAD3" },
];
export const coverTex = (k) => canvasTex("i2eq_cover_" + k, 768, 1024, (c, w, h) => {
  const b = BOOKS[k]; c.fillStyle = b.col; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(0,0,0,${0.05 * rnd(k * 31 + y)})`; c.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(255,255,255,${0.04 * rnd(k * 17 + x)})`; c.fillRect(x, 0, 1, h); }
  c.strokeStyle = b.ink; c.lineWidth = 4; c.strokeRect(46, 46, w - 92, h - 92); c.lineWidth = 1.5; c.strokeRect(58, 58, w - 116, h - 116);
  b.t.forEach((s, i) => tx(c, s, w / 2, 300 + i * 120, b.t.length > 2 ? 92 : 112, 800, b.ink, "center", 4));
  c.fillStyle = b.ink; c.fillRect(w / 2 - 80, 300 + b.t.length * 120 - 40, 160, 4);
  tx(c, b.a, w / 2, 300 + b.t.length * 120 + 40, 38, 500, b.ink, "center", 1);
  // a small emblem
  c.strokeStyle = b.ink; c.lineWidth = 4; c.beginPath(); c.arc(w / 2, h - 170, 40, 0, 7); c.stroke(); c.beginPath(); c.moveTo(w / 2 - 22, h - 160); c.lineTo(w / 2, h - 196); c.lineTo(w / 2 + 22, h - 160); c.stroke();
});
export const spineTexL = (k) => canvasTex("i2eq_spine_" + k, 1024, 128, (c, w, h) => {
  const b = BOOKS[k]; c.fillStyle = b.col; c.fillRect(0, 0, w, h);
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(0,0,0,0.3)"); g.addColorStop(0.3, "rgba(255,255,255,0.08)"); g.addColorStop(1, "rgba(0,0,0,0.3)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  tx(c, b.t.join(" "), 60, h / 2 + 16, 46, 800, b.ink, "left", 3); tx(c, "HOUSE PRESS", w - 40, h / 2 + 12, 30, 600, b.ink, "right", 2);
});
export const pagesTex = () => canvasTex("i2eq_pages", 512, 128, (c, w, h) => {
  c.fillStyle = "#EFE8D8"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 1) { c.fillStyle = `rgba(110,95,70,${0.06 + 0.1 * rnd(y * 7)})`; c.fillRect(0, y, w, 0.6); }
});

// ── THE TV REMOTE: the printed top (button legends + body graphics), planar over the remote (0.045 × 0.19 m) ────────────────────
export const RM = { w: 0.045, d: 0.19 };
export const REMOTE_BTN = (() => {      // [x, z (metres from the top-left of the top face), w, d, kind, label]
  const o = [];
  o.push([0.0035, 0.012, 0.009, 0.009, "power", ""]);
  o.push([0.0325, 0.012, 0.009, 0.009, "small", "INPUT"]);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { const lab = r < 3 ? String(r * 3 + k + 1) : ["", "0", ""][k]; if (r === 3 && k !== 1) continue; o.push([0.0055 + k * 0.0125, 0.03 + r * 0.0105, 0.0095, 0.0078, "num", lab]); }
  o.push([0.0055, 0.142, 0.0095, 0.024, "rocker", "VOL"]); o.push([0.0305, 0.142, 0.0095, 0.024, "rocker", "CH"]);
  o.push([0.0175, 0.146, 0.01, 0.007, "small", "MUTE"]);
  ["#D9443B", "#3FA34D", "#E2C23A", "#3B76D9"].forEach((col, i) => o.push([0.006 + i * 0.0092, 0.172, 0.0072, 0.0045, "color" + i, ""]));
  return o;
})();
export const DPAD = { x: 0.0225, z: 0.113, r: 0.0145, ok: 0.0065 };
export const remoteTex = () => canvasTex("i2eq_remote", 512, Math.round(512 * RM.d / RM.w), (c, w, h) => {
  const S = w / RM.w;
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#15171B"); g.addColorStop(0.5, "#23262C"); g.addColorStop(1, "#15171B"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(255,255,255,${0.025 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 1, 1); }
  REMOTE_BTN.forEach(([x, z, bw, bd, kind, lab]) => {
    const X = x * S, Y = z * S, Wd = bw * S, D = bd * S;
    const col = kind === "power" ? "#C9342C" : kind.startsWith("color") ? ["#D9443B", "#3FA34D", "#E2C23A", "#3B76D9"][+kind.slice(5)] : "#3A3E46";
    c.fillStyle = col; rr(c, X, Y, Wd, D, Math.min(Wd, D) * 0.4); c.fill();
    if (kind === "power") { c.strokeStyle = "#FFF"; c.lineWidth = 6; c.beginPath(); c.arc(X + Wd / 2, Y + D / 2 + 3, Wd * 0.25, -Math.PI * 0.3, Math.PI * 1.3); c.stroke(); c.beginPath(); c.moveTo(X + Wd / 2, Y + D * 0.18); c.lineTo(X + Wd / 2, Y + D * 0.5); c.stroke(); }
    else if (kind === "num") tx(c, lab, X + Wd / 2, Y + D * 0.72, D * 0.62, 600, "#F2F3F5", "center");
    else if (kind === "rocker") { tx(c, "+", X + Wd / 2, Y + D * 0.24, Wd * 0.6, 600, "#F2F3F5", "center"); tx(c, lab, X + Wd / 2, Y + D * 0.57, Wd * 0.34, 700, "#F2F3F5", "center"); tx(c, "–", X + Wd / 2, Y + D * 0.92, Wd * 0.6, 600, "#F2F3F5", "center"); }
    else if (kind === "small") tx(c, lab, X + Wd / 2, Y + D + 34, 26, 600, "#B8BEC8", "center");
  });
  // the d-pad ring + OK, the labels around it
  const cx = DPAD.x * S, cy = DPAD.z * S;
  c.fillStyle = "#3A3E46"; c.beginPath(); c.arc(cx, cy, DPAD.r * S, 0, 7); c.fill(); c.fillStyle = "#1B1D22"; c.beginPath(); c.arc(cx, cy, DPAD.ok * S + 8, 0, 7); c.fill();
  c.fillStyle = "#4A4F58"; c.beginPath(); c.arc(cx, cy, DPAD.ok * S, 0, 7); c.fill(); tx(c, "OK", cx, cy + 14, 38, 700, "#F2F3F5", "center");
  c.fillStyle = "#C9CED6"; for (let i = 0; i < 4; i++) { c.save(); c.translate(cx, cy); c.rotate(i * Math.PI / 2); c.beginPath(); c.moveTo(0, -DPAD.r * S + 16); c.lineTo(12, -DPAD.r * S + 34); c.lineTo(-12, -DPAD.r * S + 34); c.fill(); c.restore(); }
  tx(c, "HOME", cx - DPAD.r * S + 10, cy - DPAD.r * S - 20, 26, 600, "#B8BEC8", "center"); tx(c, "BACK", cx + DPAD.r * S - 10, cy - DPAD.r * S - 20, 26, 600, "#B8BEC8", "center");
  tx(c, "GUIDE", cx - DPAD.r * S + 10, cy + DPAD.r * S + 40, 26, 600, "#B8BEC8", "center"); tx(c, "INFO", cx + DPAD.r * S - 10, cy + DPAD.r * S + 40, 26, 600, "#B8BEC8", "center");
  // the IR window band at the top
  c.fillStyle = "#08090B"; c.fillRect(0, 0, w, 18);
});

// ── FABRICS, RUG, FRUIT SKINS, THE NIGHT STREET ───────────────────────────────────────────────────────────────────────────────
/** the wool rug: a navy field, a cream double border, a quiet lattice */
export const rugTex = () => canvasTex("i2eq_rug", 1024, 1536, (c, w, h) => {
  c.fillStyle = "#1E3354"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#D9CDB2"; c.lineWidth = 22; c.strokeRect(60, 60, w - 120, h - 120); c.lineWidth = 6; c.strokeRect(110, 110, w - 220, h - 220);
  c.strokeStyle = "rgba(217,205,178,0.35)"; c.lineWidth = 4; for (let x = 150; x < w - 150; x += 120) for (let y = 150; y < h - 150; y += 120) { c.beginPath(); c.moveTo(x, y + 60); c.lineTo(x + 60, y); c.lineTo(x + 120, y + 60); c.lineTo(x + 60, y + 120); c.closePath(); c.stroke(); }
  for (let i = 0; i < 40000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,255,255"},${0.06 * rnd(i * 3)})`; c.fillRect(rnd(i * 5) * w, rnd(i * 7) * h, 2, 2); }
});
/** a chunky cable knit for the throw (colour; the stitch relief is in the colour's shading) */
export const knitTex = () => canvasTex("i2eq_knit", 512, 512, (c, w, h) => {
  c.fillStyle = "#C9B58F"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 32) for (let y = 0; y < h; y += 24) {
    for (const s of [-1, 1]) { const g = c.createLinearGradient(x + 16 + s * 8, y, x + 16, y + 24); g.addColorStop(0, "#E4D3AE"); g.addColorStop(1, "#9E8A64"); c.fillStyle = g; c.beginPath(); c.ellipse(x + 16 + s * 7, y + 12, 7, 13, s * 0.5, 0, 7); c.fill(); }
  }
});
/** pillow A: a woven cream linen with navy stripes and a fringe band */
export const pillowStripeTex = () => canvasTex("i2eq_pillowA", 512, 512, (c, w, h) => {
  c.fillStyle = "#E6DDCB"; c.fillRect(0, 0, w, h);
  for (const [y, hh] of [[90, 26], [140, 8], [350, 8], [380, 26]]) { c.fillStyle = "#22365A"; c.fillRect(0, y, w, hh); }
  for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(0,0,0,${0.05 * rnd(y)})`; c.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 3) { c.fillStyle = `rgba(255,255,255,${0.05 * rnd(x * 3)})`; c.fillRect(x, 0, 1, h); }
});
/** apple skin: red over yellow-green with vertical streaks and lenticels (u around, v up) */
export const appleTex = (k) => canvasTex("i2eq_apple_" + k, 512, 512, (c, w, h) => {
  const base = k === 2 ? ["#9DBA3A", "#C9D35A"] : ["#B3242A", "#D9A33A"];
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, base[1]); g.addColorStop(0.35, base[0]); g.addColorStop(1, base[0]); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { const x = rnd(i * 3 + k) * w; c.fillStyle = k === 2 ? `rgba(220,200,80,${0.2 * rnd(i)})` : `rgba(${120 + 60 * rnd(i)},20,25,${0.35 * rnd(i * 5)})`; c.fillRect(x, 0, 2 + 6 * rnd(i * 7), h); }
  for (let i = 0; i < 900; i++) { c.fillStyle = "rgba(240,220,170,0.6)"; c.beginPath(); c.arc(rnd(i * 11 + k) * w, rnd(i * 13 + k) * h, 1.2, 0, 7); c.fill(); }
  c.fillStyle = k === 2 ? "#6D7F2A" : "#5A2A12"; c.fillRect(0, 0, w, 14);     // the stem cavity
});
/** orange peel: colour + a pore bump map */
export const orangeTex = () => canvasTex("i2eq_orange", 512, 512, (c, w, h) => {
  c.fillStyle = "#E9861F"; c.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "190,90,10" : "255,180,80"},${0.25 * rnd(i * 3)})`; c.beginPath(); c.arc(rnd(i * 5) * w, rnd(i * 7) * h, 2.2, 0, 7); c.fill(); }
});
export const poreBump = () => canvasTex("i2eq_pores", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(30,30,30,${0.6 * rnd(i)})`; c.beginPath(); c.arc(rnd(i * 5 + 1) * w, rnd(i * 7 + 2) * h, 1.6 + rnd(i * 3), 0, 7); c.fill(); }
});
/** banana skin: yellow with ridges darker, brown speckles, green-brown ends (u around, v along) */
export const bananaTex = () => canvasTex("i2eq_banana", 256, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5A4A22"); g.addColorStop(0.06, "#B9B04A"); g.addColorStop(0.2, "#EDCB45"); g.addColorStop(0.85, "#F0CF4C"); g.addColorStop(0.96, "#8A7A32"); g.addColorStop(1, "#2E2412");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 5; i++) { c.fillStyle = "rgba(150,120,30,0.35)"; c.fillRect(i * w / 5, 0, 4, h); }
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(90,60,20,${0.55 * rnd(i)})`; c.beginPath(); c.arc(rnd(i * 3) * w, (0.1 + 0.8 * rnd(i * 5)) * h, 1 + 2.5 * rnd(i * 7), 0, 7); c.fill(); }
});
/** the plate's glaze: white stoneware with a navy rim band (v along the lathe profile) */
export const plateTex = () => canvasTex("i2eq_plate", 64, 512, (c, w, h) => {
  c.fillStyle = "#F3F1EC"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#24406B"; c.fillRect(0, h * 0.08, w, h * 0.05); c.fillRect(0, h * 0.16, w, h * 0.012);
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(120,110,90,${0.15 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 1, 1); }
});
/** the night street outside the window: houses across the road with lit windows, a street lamp, trees, a parked car, sky */
export const nightTex = () => canvasTex("i2eq_night", 1024, 1024, (c, w, h) => {
  const sky = c.createLinearGradient(0, 0, 0, h * 0.6); sky.addColorStop(0, "#06122A"); sky.addColorStop(1, "#1B3561"); c.fillStyle = sky; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${0.5 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h * 0.35, 2, 2); }
  // houses across the street
  const house = (x, y, ww, hh, roof, col, lit) => {
    c.fillStyle = col; c.fillRect(x, y, ww, hh);
    c.fillStyle = "#0B1426"; c.beginPath(); c.moveTo(x - 20, y); c.lineTo(x + ww / 2, y - roof); c.lineTo(x + ww + 20, y); c.closePath(); c.fill();
    for (let i = 0; i < hh / 10; i++) { c.fillStyle = "rgba(0,0,0,0.12)"; c.fillRect(x, y + i * 10, ww, 2); }   // siding
    lit.forEach(([wx, wy, on]) => { c.fillStyle = on ? "#F5C77A" : "#16243C"; c.fillRect(x + wx, y + wy, 54, 70); c.fillStyle = "#2A3446"; c.fillRect(x + wx + 25, y + wy, 4, 70); c.fillRect(x + wx, y + wy + 33, 54, 4); if (on) { c.fillStyle = "rgba(245,199,122,0.25)"; c.fillRect(x + wx - 10, y + wy - 10, 74, 90); } });
    c.fillStyle = "#3A2A20"; c.fillRect(x + ww * 0.45, y + hh - 110, 50, 110);
  };
  house(40, 520, 360, 260, 150, "#24324A", [[40, 60, true], [250, 60, false], [40, 160, false], [250, 160, true]]);
  house(560, 540, 400, 240, 140, "#2A3A55", [[50, 50, true], [300, 50, true], [50, 150, false], [300, 150, false]]);
  // trees (trunk + branch structure + leaf clusters) and the street lamp
  const tree = (x, y, s) => { c.strokeStyle = "#0A0F1A"; c.lineWidth = 10 * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 200 * s); c.stroke(); for (let i = 0; i < 9; i++) { c.lineWidth = 4 * s; c.beginPath(); c.moveTo(x, y - (90 + 12 * i) * s); c.lineTo(x + (rnd(i * 3 + x) - 0.5) * 160 * s, y - (170 + 20 * i) * s); c.stroke(); } for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(${12 + 20 * rnd(i)},${28 + 26 * rnd(i * 3)},${30 + 20 * rnd(i * 5)},0.9)`; c.beginPath(); c.arc(x + (rnd(i * 7 + x) - 0.5) * 220 * s, y - (180 + 150 * rnd(i * 11 + x)) * s, (16 + 18 * rnd(i)) * s, 0, 7); c.fill(); } };
  tree(470, 820, 1.2); tree(980, 830, 1.0);
  c.fillStyle = "#1C2230"; c.fillRect(300, 560, 10, 320); c.fillStyle = "#FFE3A6"; c.beginPath(); c.arc(305, 556, 14, 0, 7); c.fill();
  const lg = c.createRadialGradient(305, 560, 0, 305, 560, 160); lg.addColorStop(0, "rgba(255,220,150,0.45)"); lg.addColorStop(1, "rgba(255,220,150,0)"); c.fillStyle = lg; c.fillRect(140, 400, 330, 330);
  // the road, kerb and a parked car
  c.fillStyle = "#121925"; c.fillRect(0, 860, w, 164); c.fillStyle = "#2B3443"; c.fillRect(0, 850, w, 12);
  c.fillStyle = "#33435E"; rr(c, 620, 880, 260, 70, 24); c.fill(); rr(c, 670, 846, 160, 50, 20); c.fill(); c.fillStyle = "#0A0F18"; c.beginPath(); c.arc(670, 950, 24, 0, 7); c.arc(830, 950, 24, 0, 7); c.fill();
  c.fillStyle = "rgba(200,220,255,0.25)"; rr(c, 684, 852, 60, 36, 8); c.fill(); rr(c, 754, 852, 64, 36, 8); c.fill();
});
