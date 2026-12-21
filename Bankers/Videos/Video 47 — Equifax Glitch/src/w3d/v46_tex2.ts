// @ts-nocheck
// ★ V46 story rebuild, builder V — print and surfaces for the CAR and the three HQ SIGNS (all canvas, deterministic, drawn once).
//   asphalt / puddles (a wet street) · facade (shopfronts and lit office windows at night) · teslaT (the Tesla "T" badge, chrome) ·
//   amazonSign (the lowercase wordmark and the smile arrow) · metaSign (the blue infinity mark) · googleSign (the six-colour wordmark) ·
//   spheresTex (the Spheres' glass lattice, the plants' warm glow behind) · officeTex (an office block's lit window grid).
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

const grain = (c, w, h, n, dark, light, a, sz = 2, seed = 0) => {
  for (let i = 0; i < n; i++) { const k = i + seed; c.fillStyle = `rgba(${rnd(k) < 0.5 ? dark : light},${rnd(k + 1) * a})`; c.fillRect(rnd(k + 2) * w, rnd(k + 3) * h, sz, sz); }
};

// wet asphalt: dark aggregate, tar sheen; one texture tile = 4 m
export const asphaltTex = () => canvasTex("v46c_asph", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#1A1F27"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 60000, "4,6,10", "120,130,145", 0.35, 2, 5);
  grain(c, w, h, 8000, "0,0,0", "170,180,195", 0.3, 3, 77);
  for (let i = 0; i < 18; i++) { const x = rnd(i * 3 + 1) * w, y = rnd(i * 5 + 2) * h, r = 60 + rnd(i) * 160; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(0,0,0,0.28)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
});
// the alpha of the road's surface: 1 = dry-ish tar (opaque), lower = standing water (the mirror world shows through); one tile = 8 m
export const puddleTex = () => canvasTex("v46c_pud", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#E0E0E0"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {
    const x = rnd(i * 7 + 3) * w, y = rnd(i * 11 + 4) * h, rx = 50 + rnd(i * 3) * 190, ry = rx * (0.3 + rnd(i * 13) * 0.5);
    const g = c.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, "rgba(90,90,90,1)"); g.addColorStop(0.7, "rgba(110,110,110,0.9)"); g.addColorStop(1, "rgba(224,224,224,0)");
    c.save(); c.translate(x, y); c.scale(1, ry / rx); c.translate(-x, -y); c.fillStyle = g; c.beginPath(); c.arc(x, y, rx, 0, 6.29); c.fill(); c.restore();
  }
  grain(c, w, h, 30000, "40,40,40", "255,255,255", 0.25, 2, 9);
});
// shopfronts at street level (glass, warm and cool interiors, mullions) and the floors above (stone, lit and dark windows); 24 m × 12 m
export const facadeTex = () => canvasTex("v46c_fac", 2048, 1024, (c, w, h) => {
  const px = w / 24;   // px per metre
  c.fillStyle = "#0E1B2E"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 20000, "0,0,0", "90,110,140", 0.25, 2, 3);
  // upper floors: windows 1.4 × 1.8 m every 3 m (x) and 3.2 m (y), from 4.5 m up
  for (let fl = 0; fl < 3; fl++) for (let i = 0; i < 8; i++) {
    const x = (i * 3 + 0.8) * px, y = h - (4.6 + fl * 3.2 + 1.8) * px, k = rnd(fl * 31 + i * 7 + 2);
    c.fillStyle = k < 0.35 ? "#FFD7A0" : k < 0.55 ? "#BFD4F2" : "#081220";
    c.fillRect(x, y, 1.4 * px, 1.8 * px);
    if (k < 0.55) { const g = c.createLinearGradient(0, y, 0, y + 1.8 * px); g.addColorStop(0, "rgba(0,0,0,0.35)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x, y, 1.4 * px, 1.8 * px); }
    c.fillStyle = "#0A1626"; c.fillRect(x + 0.68 * px, y, 0.04 * px, 1.8 * px);
  }
  // the shopfronts: 3 bays of 7 m, glass 0.3–3.4 m, a fascia above
  for (let b = 0; b < 3; b++) {
    const x0 = (b * 8 + 0.6) * px, wB = 7 * px, y0 = h - 3.4 * px, hB = 3.1 * px, warm = b !== 1;
    const g = c.createLinearGradient(0, y0, 0, y0 + hB); g.addColorStop(0, warm ? "#FFE2B8" : "#D8E6FA"); g.addColorStop(1, warm ? "#C98A48" : "#7E9CC6");
    c.fillStyle = g; c.fillRect(x0, y0, wB, hB);
    c.fillStyle = "rgba(10,20,35,0.5)"; for (let q = 0; q < 5; q++) c.fillRect(x0 + rnd(b * 9 + q) * wB, y0 + hB * 0.55, 0.5 * px, hB * 0.45);   // shelving and fittings inside
    c.fillStyle = "#0B1626"; for (let m = 0; m <= 3; m++) c.fillRect(x0 + (m * wB) / 3 - 4, y0, 8, hB);
    c.fillStyle = "#13243C"; c.fillRect(x0 - 10, y0 - 0.7 * px, wB + 20, 0.6 * px);
  }
});
// the Tesla "T" badge (chrome on transparent): the stem flaring into the arched bar, the thin arc above it
export const teslaT = () => canvasTex("v46c_T", 512, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#F4F7FB"); g.addColorStop(0.45, "#9AA6B6"); g.addColorStop(0.6, "#E9EEF5"); g.addColorStop(1, "#7C8796");
  c.fillStyle = g;
  const cx = w / 2;
  // the bar: an arch from the left tip to the right tip, thick in the middle
  c.beginPath();
  c.moveTo(cx - 236, 112); c.quadraticCurveTo(cx, 54, cx + 236, 112);
  c.quadraticCurveTo(cx + 150, 128, cx + 74, 140);
  c.quadraticCurveTo(cx + 38, 150, cx + 28, 176);           // into the stem
  c.lineTo(cx, 470); c.lineTo(cx - 28, 176);
  c.quadraticCurveTo(cx - 38, 150, cx - 74, 140);
  c.quadraticCurveTo(cx - 150, 128, cx - 236, 112); c.closePath(); c.fill();
  // the arc above
  c.beginPath(); c.moveTo(cx - 222, 70); c.quadraticCurveTo(cx, 6, cx + 222, 70); c.quadraticCurveTo(cx, 26, cx - 222, 70); c.closePath(); c.fill();
});
// AMAZON: the lowercase wordmark in white with the orange smile arrow from the "a" to the "z", on dark slate (a monument sign face)
export const amazonSign = () => canvasTex("v46h_amz", 2048, 768, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1C2633"); g.addColorStop(1, "#121A24"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  grain(c, w, h, 26000, "0,0,0", "120,135,155", 0.18, 2, 4);
  c.fillStyle = "#F4F6F8"; c.font = `800 360px ${BODY}`; c.textAlign = "center"; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = "-10px";
  const txt = "amazon", y = 430; c.fillText(txt, w / 2, y);
  const tw = c.measureText(txt).width; if ("letterSpacing" in c) c.letterSpacing = "0px";
  const x0 = w / 2 - tw / 2, aX = x0 + tw * 0.06, zX = x0 + tw * 0.655;
  // the smile: a curve under the word from under the "a" to under the "z", the arrowhead at the "z"
  c.strokeStyle = "#FF9900"; c.lineCap = "round"; c.lineWidth = 46;
  c.beginPath(); c.moveTo(aX, y + 70); c.quadraticCurveTo((aX + zX) / 2, y + 210, zX, y + 70); c.stroke();
  c.fillStyle = "#FF9900"; c.beginPath(); c.moveTo(zX + 52, y + 18); c.lineTo(zX + 34, y + 128); c.lineTo(zX - 52, y + 52); c.closePath(); c.fill();
});
// META: the blue infinity mark (a gradient lemniscate stroke) on the white sign face
export const metaSign = () => canvasTex("v46h_meta", 2048, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#F7F9FC"); g.addColorStop(1, "#E3E8F0"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  grain(c, w, h, 16000, "120,130,145", "255,255,255", 0.08, 2, 6);
  const cx = w / 2, cy = h / 2, ax = 560, ay = 300;
  const pts = []; for (let i = 0; i <= 400; i++) { const t = (i / 400) * Math.PI * 2; const s = Math.sin(t), q = Math.cos(t); const d = 1 + s * s; pts.push([cx + (ax * q) / d * 1.0, cy + (ay * s * q) / d * 1.55 + (q > 0 ? -1 : 1) * 0]); }
  const gr = c.createLinearGradient(cx - ax, 0, cx + ax, 0); gr.addColorStop(0, "#0064E0"); gr.addColorStop(0.5, "#0082FB"); gr.addColorStop(1, "#0064E0");
  c.strokeStyle = gr; c.lineWidth = 120; c.lineJoin = "round"; c.lineCap = "round";
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.stroke();
});
// GOOGLE: the six-colour wordmark (blue, red, yellow, blue, green, red) on a white sign face
export const googleSign = () => canvasTex("v46h_goo", 2048, 768, (c, w, h) => {
  c.fillStyle = "#F5F6F7"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 14000, "120,125,135", "255,255,255", 0.07, 2, 8);
  const cols = ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"], txt = "Google";
  c.font = `500 400px ${BODY}`; c.textBaseline = "alphabetic";
  const ws = [...txt].map((ch) => c.measureText(ch).width), tw = ws.reduce((a, b) => a + b, 0) - 5 * 6;
  let x = w / 2 - tw / 2;
  [...txt].forEach((ch, i) => { c.fillStyle = cols[i]; c.fillText(ch, x, 520); x += ws[i] - 6; });
});
// the Spheres' skin: an irregular five-sided lattice of dark steel over glass, the planted interior glowing warm-green behind
export const spheresTex = () => canvasTex("v46h_sph", 1024, 512, (c, w, h) => {
  // computed at half size (512 × 256, 200 cells) and drawn up smoothly: cheap, deterministic
  const N = 200, P = [], sw = 512, sh = 256;
  for (let i = 0; i < N; i++) { const y = 1 - (i + 0.5) * (2 / N), r = Math.sqrt(1 - y * y), a = i * 2.39996; P.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
  const cv = document.createElement("canvas"); cv.width = sw; cv.height = sh;
  const cx = cv.getContext("2d"), img = cx.createImageData(sw, sh), d = img.data;
  for (let j = 0; j < sh; j++) {
    const lat = Math.PI * (0.5 - (j + 0.5) / sh), cy = Math.sin(lat), cr = Math.cos(lat);
    for (let i = 0; i < sw; i++) {
      const lon = (2 * Math.PI * (i + 0.5)) / sw, x = Math.cos(lon) * cr, z = Math.sin(lon) * cr;
      let d1 = 9, d2 = 9;
      for (let k = 0; k < N; k++) { const p = P[k], dd = (p[0] - x) ** 2 + (p[1] - cy) ** 2 + (p[2] - z) ** 2; if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) d2 = dd; }
      const e = Math.sqrt(d2) - Math.sqrt(d1), o = (j * sw + i) * 4;
      const glow = 0.6 + 0.35 * Math.max(0, -cy) + 0.12 * Math.sin(lon * 7 + cy * 9) * Math.sin(lon * 3.3 - cy * 5.1);
      const m = Math.min(1, Math.max(0, (e - 0.008) / 0.012));   // a soft-edged steel line
      d[o] = 18 + (150 * glow - 18) * m; d[o + 1] = 26 + (170 * glow - 26) * m; d[o + 2] = 38 + (120 * glow - 38) * m; d[o + 3] = 255;
    }
  }
  cx.putImageData(img, 0, 0);
  c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high"; c.drawImage(cv, 0, 0, w, h);
});
// an office block's window grid at night: bands of glass 1.5 m apart (floors 4 m), a few bays lit warm or cool; 40 m × 24 m
export const officeTex = (seed = 1) => canvasTex("v46h_off" + seed, 2048, 1024, (c, w, h) => {
  const px = w / 40;
  c.fillStyle = "#0A1729"; c.fillRect(0, 0, w, h);
  for (let fl = 0; fl < 6; fl++) for (let i = 0; i < 26; i++) {
    const x = (i * 1.5 + 0.6) * px, y = h - (fl * 4 + 3.6) * px, k = rnd(seed * 101 + fl * 37 + Math.floor(i / 3) * 5);
    c.fillStyle = k < 0.22 ? "#F6D9AE" : k < 0.4 ? "#AFC6E8" : "#0E2038";
    c.fillRect(x, y, 1.36 * px, 2.9 * px);
  }
  c.fillStyle = "#16263D"; for (let fl = 0; fl <= 6; fl++) c.fillRect(0, h - fl * 4 * px - 0.7 * px, w, 0.7 * px);
});

// a light poured-concrete floor (sealed, a soft mottling, fine aggregate, saw-cut joints every 2 m); one tile = 4 m
export const concreteTex = () => canvasTex("v46c_conc", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#8B95A3"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { const x = rnd(i * 5 + 1) * w, y = rnd(i * 7 + 3) * h, r = 80 + rnd(i) * 220; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rnd(i + 2) < 0.5 ? "60,68,82" : "200,208,220"},0.16)`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  grain(c, w, h, 70000, "40,46,56", "215,222,232", 0.22, 2, 13);
  c.fillStyle = "rgba(30,36,46,0.7)"; for (let i = 0; i <= 2; i++) { c.fillRect(i * w / 2 - 2, 0, 4, h); c.fillRect(0, i * h / 2 - 2, w, 4); }
});
