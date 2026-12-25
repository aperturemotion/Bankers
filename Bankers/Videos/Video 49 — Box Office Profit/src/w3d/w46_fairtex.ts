// @ts-nocheck
// ★ V45 v5, builder W — FAIR's print: the four backlit sign faces on the brass totem (the three company logos drawn as faithfully as
//   canvas allows — the amazon wordmark with its orange smile arrow, the Meta infinity mark and wordmark, the six-colour Google wordmark —
//   each over its holder's name and Bloomberg's December 17, 2026 figure; the top face TOGETHER / $857 BILLION), and the marble floor:
//   a 4 × 4 checker of real black and cream marble tiles (ambientCG Marble016 / Marble014, CC0) with fine grout.
import { canvasTex, rnd } from "./kit";
import { BODY, FIGURE } from "./fonts3d";
import { compTex } from "./w46_pbr";

const spacing = (c, px) => { if ("letterSpacing" in c) c.letterSpacing = px + "px"; };
const fit = (c, txt, wt, face, px0, sp, maxW) => { c.font = `${wt} ${px0}px ${face}`; spacing(c, sp); const mw = c.measureText(txt).width; const px = Math.min(px0, Math.floor((px0 * maxW) / Math.max(1, mw))); c.font = `${wt} ${px}px ${face}`; return px; };

export const SIGN = { w: 0.82, h: 0.56, fw: 0.78, fh: 0.52, px: 2048, py: 1366 };
const face = (c, w, h) => {
  // a backlit opal acrylic face: white, a faint diffuser falloff toward the edges
  c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, w, h);
  const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.62); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(150,160,175,0.16)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
};
const lower = (c, w, h, name, fig) => {
  const ink = "#0E1B33";
  c.fillStyle = "#D5DBE4"; c.fillRect(140, 640, w - 280, 5);
  c.fillStyle = ink; c.textAlign = "center"; c.textBaseline = "alphabetic";
  fit(c, name, 800, BODY, 120, 18, w - 360); c.fillText(name, w / 2, 812); spacing(c, 0);
  c.fillStyle = "#0B2C63"; fit(c, fig, 400, FIGURE, 330, 4, w - 220); c.fillText(fig, w / 2, 1190); spacing(c, 0);
  c.fillStyle = "#6A7588"; c.font = `700 54px ${BODY}`; spacing(c, 12); c.fillText("NET WORTH", w / 2, 1290); spacing(c, 0);
};
const amazonLogo = (c, w) => {
  const y = 430; c.fillStyle = "#131921"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `800 330px ${BODY}`; spacing(c, -14); c.fillText("amazon", w / 2, y);
  const tw = c.measureText("amazon").width; spacing(c, 0);
  const x0 = w / 2 - tw / 2, aX = x0 + tw * 0.07, zX = x0 + tw * 0.66;
  // the smile: a swoosh from under the "a" to under the "z", thick in the middle, the arrowhead at the "z"
  c.fillStyle = "#FF9900";
  c.beginPath(); c.moveTo(aX, y + 52); c.quadraticCurveTo((aX + zX) / 2, y + 190, zX - 6, y + 70);
  c.quadraticCurveTo((aX + zX) / 2, y + 140, aX, y + 52); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(zX - 40, y + 40); c.quadraticCurveTo(zX + 20, y + 44, zX + 46, y + 38); c.quadraticCurveTo(zX + 44, y + 80, zX + 34, y + 118);
  c.quadraticCurveTo(zX + 28, y + 86, zX + 10, y + 70); c.closePath(); c.fill();
};
const metaLogo = (c, w) => {
  // the mark: an infinity loop, the right loop taller (seen in perspective), a blue gradient stroke; the wordmark beside it
  const cx = w / 2 - 430, cy = 330, ax = 250, ay = 150;
  const pts = []; for (let i = 0; i <= 360; i++) { const t = (i / 360) * Math.PI * 2; const s = Math.sin(t), q = Math.cos(t), d = 1 + s * s; const k = q > 0 ? 1.18 : 0.92; pts.push([cx + (ax * q) / d, cy + ((ay * s * q) / d) * 1.7 * k]); }
  const gr = c.createLinearGradient(cx - ax, cy, cx + ax, cy); gr.addColorStop(0, "#0064E1"); gr.addColorStop(0.55, "#0082FB"); gr.addColorStop(1, "#0064E1");
  c.strokeStyle = gr; c.lineWidth = 64; c.lineJoin = "round"; c.lineCap = "round";
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.stroke();
  c.fillStyle = "#1C2B33"; c.textAlign = "left"; c.textBaseline = "alphabetic"; c.font = `600 290px ${BODY}`; spacing(c, -4); c.fillText("Meta", cx + ax + 90, cy + 100); spacing(c, 0);
};
const googleLogo = (c, w) => {
  const cols = ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"], txt = "Google";
  c.font = `500 340px ${BODY}`; c.textBaseline = "alphabetic"; c.textAlign = "left";
  const ws = [...txt].map((ch) => c.measureText(ch).width), tw = ws.reduce((a, b) => a + b, 0) - 5 * 4;
  let x = w / 2 - tw / 2;
  [...txt].forEach((ch, i) => { c.fillStyle = cols[i]; c.fillText(ch, x, 450); x += ws[i] - 4; });
};
export const signTex = (kind) => canvasTex("w46_sign_" + kind, SIGN.px, SIGN.py, (c, w, h) => {
  face(c, w, h);
  if (kind === "amz") { amazonLogo(c, w); lower(c, w, h, "JEFF BEZOS", "$368 BILLION"); }
  if (kind === "meta") { metaLogo(c, w); lower(c, w, h, "MARK ZUCKERBERG", "$248 BILLION"); }
  if (kind === "goo") { googleLogo(c, w); lower(c, w, h, "LARRY PAGE", "$241 BILLION"); }
  if (kind === "sum") {
    const ink = "#0E1B33"; c.textAlign = "center"; c.textBaseline = "alphabetic";
    c.fillStyle = ink; fit(c, "TOGETHER", 800, BODY, 170, 30, w - 400); c.fillText("TOGETHER", w / 2, 330); spacing(c, 0);
    c.fillStyle = "#D5DBE4"; c.fillRect(140, 410, w - 280, 5);
    c.fillStyle = "#0B2C63"; fit(c, "$857 BILLION", 400, FIGURE, 470, 4, w - 220); c.fillText("$857 BILLION", w / 2, 900); spacing(c, 0);
    c.fillStyle = "#6A7588"; fit(c, "BLOOMBERG, DECEMBER 17, 2026", 700, BODY, 70, 10, w - 360); c.fillText("BLOOMBERG, DECEMBER 17, 2026", w / 2, 1160); spacing(c, 0);
  }
});

// the floor: 4 × 4 tiles of 0.6 m per texture tile (2.4 m), black and cream alternating, each tile a different cut of its slab
export const FLOOR_TILE = 2.4;
export const floorTex = () => compTex("w46_floor", 2048, 2048, ["tex/marble016/diff.jpg", "tex/marble014/diff.jpg"], (c, w, h, [blk, crm]) => {
  const n = 4, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const im = (i + j) % 2 ? crm : blk, k = i * 7 + j * 13;
    if (!im) { c.fillStyle = (i + j) % 2 ? "#D8CFC0" : "#15171B"; c.fillRect(i * s, j * s, s, s); continue; }
    const sw = im.width * 0.55, sx = rnd(k) * (im.width - sw), sy = rnd(k + 5) * (im.height - sw);
    c.save(); c.translate(i * s + s / 2, j * s + s / 2); c.rotate((Math.floor(rnd(k + 9) * 4) * Math.PI) / 2);
    c.drawImage(im, sx, sy, sw, sw, -s / 2, -s / 2, s, s); c.restore();
  }
  // the grout: a fine dark joint and a pale arris either side
  for (let i = 0; i <= n; i++) {
    c.fillStyle = "rgba(20,18,16,0.85)"; c.fillRect(i * s - 2, 0, 4, h); c.fillRect(0, i * s - 2, w, 4);
    c.fillStyle = "rgba(255,255,255,0.10)"; c.fillRect(i * s + 2, 0, 2, h); c.fillRect(0, i * s + 2, w, 2);
  }
});
