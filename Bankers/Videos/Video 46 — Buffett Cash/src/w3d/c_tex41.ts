// @ts-nocheck
// ★ V41 rev 1 (builder C) — the boardroom's NEW printed / material surfaces (Timur's notes of 2026-12-02): the executive name plates
//   (engraved brushed brass + their lit letters), the presentation case (stitched navy leather, velvet, the engraved 99.5 % plaque),
//   the 0.5 % folio, the channel-stitched chair leather, the credenza's books / clock / framed engraving, the sconce's linen shade, and the
//   vault's time lock (fine movement dials, the engraved DATE plate, the big date wheels). Every one drawn with kit.canvasTex (keys c41r_).
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { SERIF, SANS, line, rule, grain } from "./print_type";

const rep = (t, rx, ry) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
const lin = (t) => { const c = t.clone(); c.colorSpace = THREE.NoColorSpace; c.needsUpdate = true; return c; };

// ── brass ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** brushed brass: a warm gradient, long fine horizontal hairlines, a few soft polish clouds */
export const brushBrass = (c, w, h, seed = 1, tone = 1) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, tone > 0 ? "#C7A55E" : "#9C7A3C"); g.addColorStop(0.42, tone > 0 ? "#E6CB88" : "#B99550"); g.addColorStop(1, tone > 0 ? "#AD8744" : "#7E602C");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < Math.round((w * h) / 260); i++) {
    const v = rnd(i * 5 + seed), y = rnd(i * 7 + seed * 3) * h, x = rnd(i * 3 + seed) * w, l = 30 + rnd(i * 11 + seed) * w * 0.4;
    c.fillStyle = v > 0.5 ? `rgba(255,242,205,${0.04 + v * 0.07})` : `rgba(80,52,16,${0.03 + v * 0.06})`;
    c.fillRect(x, y, l, 1); c.fillRect(x - w, y, l, 1);
  }
};
/** a letter cut into brass and filled with black wax: the lit lower-right lip, the dark cut, a hint of the upper-left wall */
const cut = (c, s, x, y, o) => {
  const k = Math.max(1, o.px / 60);
  line(c, s, x + 1.6 * k, y + 1.8 * k, { ...o, color: "rgba(255,240,200,0.65)" });
  line(c, s, x - 0.8 * k, y - 0.8 * k, { ...o, color: "rgba(40,24,6,0.55)" });
  line(c, s, x, y, { ...o, color: o.color ?? "#17100A" });
};
const engravedBorder = (c, w, h, m, k = 1) => {
  c.strokeStyle = "rgba(38,24,8,0.85)"; c.lineWidth = 5 * k; c.strokeRect(m, m, w - 2 * m, h - 2 * m);
  c.strokeStyle = "rgba(255,238,196,0.55)"; c.lineWidth = 1.6 * k; c.strokeRect(m + 3 * k, m + 3 * k, w - 2 * m - 6 * k, h - 2 * m - 6 * k);
  c.strokeStyle = "rgba(38,24,8,0.6)"; c.lineWidth = 1.6 * k; c.strokeRect(m + 11 * k, m + 11 * k, w - 2 * m - 22 * k, h - 2 * m - 22 * k);
};
const cornerLeaf = (c, x, y, sx, sy, s, color = "rgba(38,24,8,0.75)") => {
  // a small engraved corner flourish (two curls)
  c.save(); c.translate(x, y); c.scale(sx * s, sy * s); c.strokeStyle = color; c.lineWidth = 2.2 / s;
  c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(0, 8, 8, 0, 30, 0); c.stroke();
  c.beginPath(); c.moveTo(8, 30); c.bezierCurveTo(10, 16, 16, 10, 30, 8); c.stroke();
  c.beginPath(); c.arc(14, 14, 3.5, 0, 6.29); c.stroke();
  c.restore();
};

// ── the executive name plates (shared with B's "why" desk): face, lit-letter mask, bloom halo ─────────────────────────────────────────
export const PLATE_TW = 1024, PLATE_TH = 256;            // the face's canvas (0.30 × 0.075 m)
const plateLayout = (c, w, h, name, age) => {
  // the name in spaced bold serif capitals; with an age: NAME ◆ 73 on one line
  const px = age != null ? 118 : 132, track = age != null ? 12 : 18;
  c.font = `700 ${px}px ${SERIF}`; if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  const nw = c.measureText(name).width, aw = age != null ? c.measureText(String(age)).width : 0;
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  const gap = age != null ? 86 : 0, tot = nw + gap + aw, x0 = (w - tot) / 2 + track / 2, base = h / 2 + px * 0.34;
  return { px, track, nw, aw, gap, x0, base };
};
const plateText = (c, w, h, name, age, color, drawCut) => {
  const L = plateLayout(c, w, h, name, age);
  const o = { w: 700, px: L.px, fam: SERIF, track: L.track, align: "left" };
  const put = (s, x) => (drawCut ? cut(c, s, x, L.base, { ...o, color }) : line(c, s, x, L.base, { ...o, color }));
  put(name, L.x0);
  if (age != null) {
    const dx = L.x0 + L.nw + L.gap / 2 - L.track / 2, dy = h / 2;
    c.fillStyle = color; c.beginPath(); c.moveTo(dx, dy - 13); c.lineTo(dx + 13, dy); c.lineTo(dx, dy + 13); c.lineTo(dx - 13, dy); c.closePath(); c.fill();
    put(String(age), L.x0 + L.nw + L.gap);
  }
};
export const plateFaceTex = (name, age) => canvasTex(`c41r_pf_${name}_${age ?? ""}`, PLATE_TW, PLATE_TH, (c, w, h) => {
  brushBrass(c, w, h, name.length * 17 + 3);
  engravedBorder(c, w, h, 14, 1);
  [[30, 30, 1, 1], [w - 30, 30, -1, 1], [30, h - 30, 1, -1], [w - 30, h - 30, -1, -1]].forEach(([x, y, sx, sy]) => cornerLeaf(c, x, y, sx, sy, 1));
  plateText(c, w, h, name, age, "#17100A", true);
});
/** the emissive mask: only the cut letters (they are lit from behind through the wax-free cut) */
export const plateLitTex = (name, age) => canvasTex(`c41r_pl_${name}_${age ?? ""}`, PLATE_TW, PLATE_TH, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  c.filter = "blur(3px)"; plateText(c, w, h, name, age, "rgba(255,200,120,0.9)", false); c.filter = "none";
  plateText(c, w, h, name, age, "#FFFFFF", false);
});
/** the bloom round the lit letters: the same layout, heavily blurred (drawn over a margin: the halo quad is 1.5 × the face) */
export const PLATE_HALO = 1.5;
export const plateHaloTex = (name, age) => canvasTex(`c41r_ph_${name}_${age ?? ""}`, 768, 288, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  c.save(); c.translate(w * (1 - 1 / PLATE_HALO) / 2, h * (1 - 1 / PLATE_HALO) / 2); c.scale(w / PLATE_HALO / PLATE_TW, h / PLATE_HALO / PLATE_TH);
  // a faint even back-glow over the whole face (the plate is lit from behind), the wide bloom, the tight bloom
  c.filter = "blur(40px)"; c.fillStyle = "rgba(255,255,255,0.16)"; c.fillRect(40, 40, PLATE_TW - 80, PLATE_TH - 80);
  c.filter = "blur(46px)"; plateText(c, PLATE_TW, PLATE_TH, name, age, "rgba(255,255,255,0.9)", false);
  c.filter = "blur(16px)"; plateText(c, PLATE_TW, PLATE_TH, name, age, "rgba(255,255,255,0.9)", false);
  c.restore(); c.filter = "none";
});

// ── leather, velvet, stitching ─────────────────────────────────────────────────────────────────────────────────────────────────────
const pebble = (c, w, h, n, seed, lo = "4,8,18", hi = "110,132,175") => {
  for (let i = 0; i < n; i++) {
    const v = rnd(i * 3 + seed), x = rnd(i * 7 + seed) * w, y = rnd(i * 11 + seed) * h, s = 0.8 + rnd(i * 5 + seed) * 2.6;
    c.fillStyle = v > 0.5 ? `rgba(${hi},${0.03 + 0.07 * v})` : `rgba(${lo},${0.08 + 0.16 * v})`;
    c.beginPath(); c.arc(x, y, s, 0, 6.29); c.fill();
  }
};
const stitchRect = (c, x0, y0, x1, y1, len, color = "rgba(214,196,150,0.85)", lw = 3) => {
  c.strokeStyle = color; c.lineWidth = lw; c.setLineDash([len, len * 0.7]); c.strokeRect(x0, y0, x1 - x0, y1 - y0); c.setLineDash([]);
  c.strokeStyle = "rgba(0,0,0,0.35)"; c.lineWidth = lw * 0.6; c.setLineDash([len, len * 0.7]); c.lineDashOffset = -1; c.strokeRect(x0 + 1.5, y0 + 1.5, x1 - x0, y1 - y0); c.setLineDash([]); c.lineDashOffset = 0;
};
/** navy hide over a hard case: a face of the case (aspect w:h), its edge welted (a darker crease) and saddle-stitched 9 mm in */
export const caseLeatherTex = (key, w, h) => canvasTex("c41r_cl_" + key, w, h, (c) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#1E3050"); g.addColorStop(1, "#16243E");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  pebble(c, w, h, Math.round((w * h) / 22), key.length * 31);
  const m = Math.round(Math.min(w, h) * 0.08);
  c.strokeStyle = "rgba(0,0,0,0.45)"; c.lineWidth = 6; c.strokeRect(m * 0.45, m * 0.45, w - m * 0.9, h - m * 0.9);
  stitchRect(c, m, m, w - m, h - m, 12);
});
export const caseLeatherBump = (key, w, h) => lin(caseLeatherTex(key, w, h));
/** velvet: deep blue pile, soft mottling */
export const velvetTex = () => canvasTex("c41r_velvet", 256, 256, (c, w, h) => {
  c.fillStyle = "#16295A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { const v = rnd(i * 3 + 9); c.fillStyle = v > 0.5 ? `rgba(90,120,200,${0.04 + v * 0.06})` : `rgba(4,8,24,${0.06 + v * 0.1})`; c.fillRect(rnd(i * 7) * w, rnd(i * 13) * h, 2, 2); }
});
/** the engraved presentation plaque on the case's front: 99.5% · TO CHARITY (Anton figure, spaced serif legend) */
export const casePlaqueTex = () => canvasTex("c41r_plq995", 1536, 300, (c, w, h) => {
  brushBrass(c, w, h, 41);
  engravedBorder(c, w, h, 16, 1.2);
  [[34, 34, 1, 1], [w - 34, 34, -1, 1], [34, h - 34, 1, -1], [w - 34, h - 34, -1, -1]].forEach(([x, y, sx, sy]) => cornerLeaf(c, x, y, sx, sy, 1.2));
  const fs = 208;
  c.font = `400 ${fs}px Anton`; const bw = c.measureText("99.5%").width;
  c.font = `700 92px ${SERIF}`; if ("letterSpacing" in c) c.letterSpacing = "14px"; const sw = c.measureText("TO CHARITY").width; if ("letterSpacing" in c) c.letterSpacing = "0px";
  const gap = 110, x0 = (w - (bw + gap + sw)) / 2;
  cut(c, "99.5%", x0, h / 2 + fs * 0.36, { w: 400, px: fs, fam: "Anton" });
  const dx = x0 + bw + gap / 2, dy = h / 2;
  c.fillStyle = "#17100A"; c.beginPath(); c.moveTo(dx, dy - 16); c.lineTo(dx + 16, dy); c.lineTo(dx, dy + 16); c.lineTo(dx - 16, dy); c.closePath(); c.fill();
  cut(c, "TO CHARITY", x0 + bw + gap, h / 2 + 33, { w: 700, px: 92, fam: SERIF, track: 14 });
});
/** the folio's small plaque: 0.5% */
export const folioPlaqueTex = () => canvasTex("c41r_plq05", 640, 320, (c, w, h) => {
  brushBrass(c, w, h, 57);
  engravedBorder(c, w, h, 14, 1.1);
  cut(c, "0.5%", w / 2, h / 2 + 76, { w: 400, px: 212, fam: "Anton", align: "center" });
});

// ── the chairs: navy hide, channel-stitched faces, the bump that sinks the channels ──────────────────────────────────────────────────
/** a cushion face: n vertical channels (dir "v") or horizontal (dir "h"), each seam a dark crease with two rows of stitching */
const channels = (c, w, h, n, dir, bump) => {
  if (bump) { c.fillStyle = "#808080"; c.fillRect(0, 0, w, h); }
  else { c.fillStyle = "#1B2B4C"; c.fillRect(0, 0, w, h); pebble(c, w, h, Math.round((w * h) / 14), n * 7 + (dir === "v" ? 1 : 2)); }
  const L = dir === "v" ? w : h;
  for (let i = 0; i < n; i++) {
    // each channel rounded: lighter crown, darker toward the seams
    const a = (i / n) * L, b = ((i + 1) / n) * L;
    const g = dir === "v" ? c.createLinearGradient(a, 0, b, 0) : c.createLinearGradient(0, a, 0, b);
    if (bump) { g.addColorStop(0, "#202020"); g.addColorStop(0.18, "#9A9A9A"); g.addColorStop(0.5, "#E8E8E8"); g.addColorStop(0.82, "#9A9A9A"); g.addColorStop(1, "#202020"); }
    else { g.addColorStop(0, "rgba(0,0,0,0.5)"); g.addColorStop(0.2, "rgba(0,0,0,0.05)"); g.addColorStop(0.5, "rgba(140,165,215,0.12)"); g.addColorStop(0.8, "rgba(0,0,0,0.05)"); g.addColorStop(1, "rgba(0,0,0,0.5)"); }
    c.fillStyle = g; dir === "v" ? c.fillRect(a, 0, b - a, h) : c.fillRect(0, a, w, b - a);
    if (!bump && i > 0) {
      c.strokeStyle = "rgba(196,178,140,0.55)"; c.lineWidth = 2; c.setLineDash([7, 6]);
      [-7, 7].forEach((o) => { c.beginPath(); dir === "v" ? (c.moveTo(a + o, 0), c.lineTo(a + o, h)) : (c.moveTo(0, a + o), c.lineTo(w, a + o)); c.stroke(); });
      c.setLineDash([]);
    }
  }
};
export const chairFaceTex = (n, dir) => canvasTex(`c41r_chf_${n}${dir}`, 512, 512, (c, w, h) => channels(c, w, h, n, dir, false));
export const chairFaceBump = (n, dir) => lin(canvasTex(`c41r_chb_${n}${dir}`, 256, 256, (c, w, h) => channels(c, w, h, n, dir, true)));
/** plain hide for backs, sides, arms (pebble grain) and its bump */
export const hideTex = () => rep(canvasTex("c41r_hide", 512, 512, (c, w, h) => { c.fillStyle = "#1B2B4C"; c.fillRect(0, 0, w, h); pebble(c, w, h, 14000, 5); }), 2, 2);
export const hideBump = () => rep(lin(canvasTex("c41r_hideb", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 16000; i++) { const v = rnd(i * 3 + 77); c.fillStyle = v > 0.5 ? `rgba(255,255,255,${0.1 + 0.2 * v})` : `rgba(0,0,0,${0.12 + 0.25 * v})`; c.beginPath(); c.arc(rnd(i * 7 + 1) * w, rnd(i * 11 + 2) * h, 1 + rnd(i * 5) * 2.4, 0, 6.29); c.fill(); }
})), 2, 2);

// ── the credenza: book spines, a carriage clock's dial, a framed engraving (a classical building, no person) ───────────────────────
const SPINES = [
  ["ANNUAL REPORT", "2019", "#1E3A5F"], ["ANNUAL REPORT", "2020", "#1E3A5F"], ["ANNUAL REPORT", "2021", "#1E3A5F"], ["ANNUAL REPORT", "2022", "#1E3A5F"],
  ["BOARD MINUTES", "VOL. IV", "#5A1F24"], ["BOARD MINUTES", "VOL. V", "#5A1F24"], ["GRANTS", "2015 – 2020", "#22402F"], ["GRANTS", "2021 – 2025", "#22402F"],
  ["BY-LAWS", "OF THE FOUNDATION", "#3A2A1C"], ["CORRESPONDENCE", "1998 – 2010", "#2B2F3A"], ["CORRESPONDENCE", "2011 – 2025", "#2B2F3A"], ["TRUST", "INSTRUMENTS", "#4A3420"],
];
export const SPINE_N = SPINES.length;
/** one book's spine (cloth with a fine weave, gilt bands, the title running up the spine) */
export const spineTex = (i) => canvasTex("c41r_spine_" + i, 128, 768, (c, w, h) => {
  const [t, s, col] = SPINES[i % SPINES.length];
  c.fillStyle = col; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 1600; k++) { const v = rnd(k * 3 + i * 101); c.fillStyle = v > 0.5 ? `rgba(255,255,255,${0.02 + v * 0.04})` : `rgba(0,0,0,${0.05 + v * 0.08})`; c.fillRect(rnd(k * 7 + i) * w, rnd(k * 13 + i) * h, 2, 1); }
  const sh = c.createLinearGradient(0, 0, w, 0); sh.addColorStop(0, "rgba(0,0,0,0.45)"); sh.addColorStop(0.3, "rgba(255,255,255,0.1)"); sh.addColorStop(1, "rgba(0,0,0,0.5)");
  c.fillStyle = sh; c.fillRect(0, 0, w, h);
  const gilt = "#DDBC6A";
  [24, 36, h - 36, h - 24].forEach((y) => rule(c, 6, y, w - 6, 3, gilt));
  [92, h - 92].forEach((y) => { c.fillStyle = "rgba(0,0,0,0.32)"; c.fillRect(3, y - 9, w - 6, 18); rule(c, 6, y - 9, w - 6, 2, gilt); rule(c, 6, y + 9, w - 6, 2, gilt); });
  c.save(); c.translate(w / 2, h / 2); c.rotate(-Math.PI / 2);
  line(c, t, 0, -4, { w: 700, px: 36, fam: SERIF, color: gilt, align: "center", track: 3, maxW: h - 230 });
  line(c, s, 0, 34, { w: 400, px: 26, fam: SERIF, color: gilt, align: "center", track: 2, maxW: h - 230 });
  c.restore();
});
export const clockDialTex = () => canvasTex("c41r_cdial", 512, 512, (c, w, h) => {
  const cx = w / 2, cy = h / 2, R = w / 2 - 4;
  const g = c.createRadialGradient(cx - 60, cy - 80, 10, cx, cy, R); g.addColorStop(0, "#FFFDF6"); g.addColorStop(1, "#E6DFCC");
  c.fillStyle = "#1A1408"; c.fillRect(0, 0, w, h); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, 6.29); c.fill();
  c.strokeStyle = "#1A1A1A";
  for (let i = 0; i < 60; i++) { const a = (i / 60) * 6.2832, big = i % 5 === 0; c.lineWidth = big ? 4 : 1.5; c.beginPath(); c.moveTo(cx + Math.sin(a) * (R - 10), cy - Math.cos(a) * (R - 10)); c.lineTo(cx + Math.sin(a) * (R - (big ? 34 : 22)), cy - Math.cos(a) * (R - (big ? 34 : 22))); c.stroke(); }
  const RN = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  RN.forEach((s, i) => { const a = (i / 12) * 6.2832; c.save(); c.translate(cx + Math.sin(a) * (R - 78), cy - Math.cos(a) * (R - 78)); c.rotate(a); line(c, s, 0, 16, { w: 400, px: 46, fam: SERIF, color: "#151515", align: "center" }); c.restore(); });
  line(c, "OMAHA", cx, cy + 92, { w: 400, px: 24, fam: SERIF, color: "#3A3A3A", align: "center", track: 6 });
});
/** a classical building engraved in fine hatching (no person), in a cream mount */
export const engravingTex = () => canvasTex("c41r_engr", 768, 1024, (c, w, h) => {
  c.fillStyle = "#EFE8D6"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 5000, rnd, "90,80,60", 0.02, 0.05, 1.5);
  const x0 = 90, y0 = 110, x1 = w - 90, y1 = h - 200, INK = "#1E2430";
  c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x0, y0, x1 - x0, y1 - y0); c.lineWidth = 1; c.strokeRect(x0 - 10, y0 - 10, x1 - x0 + 20, y1 - y0 + 20);
  c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
  c.lineWidth = 1;
  for (let y = y0; y < y1; y += 5) { c.globalAlpha = 0.18 + 0.4 * ((y - y0) / (y1 - y0)) * 0.5; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); }
  c.globalAlpha = 1;
  const cx = w / 2, bw = 420, top = y0 + 300, base = y1 - 120;
  c.fillStyle = "#F4F0E2"; c.beginPath(); c.moveTo(cx - bw / 2 - 24, top); c.lineTo(cx, top - 150); c.lineTo(cx + bw / 2 + 24, top); c.closePath(); c.fill(); c.lineWidth = 2.5; c.stroke();
  c.beginPath(); c.moveTo(cx - bw / 2 + 20, top - 12); c.lineTo(cx, top - 130); c.lineTo(cx + bw / 2 - 20, top - 12); c.closePath(); c.lineWidth = 1.2; c.stroke();
  c.fillRect(cx - bw / 2 - 24, top, bw + 48, 26); c.lineWidth = 2.5; c.strokeRect(cx - bw / 2 - 24, top, bw + 48, 26);
  for (let k = 0; k < 8; k++) { const x = cx - bw / 2 + 24 + (k * (bw - 48)) / 7, cw = 30; c.fillStyle = "#F7F4EA"; c.fillRect(x - cw / 2, top + 34, cw, base - top - 48);
    c.lineWidth = 1.5; c.strokeRect(x - cw / 2, top + 34, cw, base - top - 48); for (let j = 1; j < 4; j++) { c.lineWidth = 0.8; c.beginPath(); c.moveTo(x - cw / 2 + (j * cw) / 4, top + 38); c.lineTo(x - cw / 2 + (j * cw) / 4, base - 16); c.stroke(); }
    for (let y = top + 36; y < base - 14; y += 4) { c.lineWidth = 0.8; c.beginPath(); c.moveTo(x + cw / 2 - 7, y); c.lineTo(x + cw / 2, y); c.stroke(); }
    c.lineWidth = 1.5; c.strokeRect(x - cw / 2 - 5, top + 28, cw + 10, 7); c.strokeRect(x - cw / 2 - 5, base - 15, cw + 10, 7); }
  for (let y = top + 36; y < base - 14; y += 3) { c.globalAlpha = 0.3; c.lineWidth = 0.8; c.beginPath(); c.moveTo(cx - bw / 2 + 40, y); c.lineTo(cx + bw / 2 - 40, y); c.stroke(); }
  c.globalAlpha = 1;
  for (let k = 0; k < 5; k++) { c.lineWidth = 1.6; c.strokeRect(cx - bw / 2 - 30 - k * 16, base - 8 + k * 12, bw + 60 + k * 32, 12); }
  for (let y = base + 60; y < y1; y += 4) { c.globalAlpha = 0.5; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y + 2); c.stroke(); }
  c.restore(); c.globalAlpha = 1;
  line(c, "THE EXCHANGE, 1887", w / 2, h - 130, { w: 400, px: 34, fam: SERIF, color: INK, align: "center", track: 6, style: "italic" });
  line(c, "ENGRAVED AFTER A DRAWING", w / 2, h - 90, { w: 400, px: 20, fam: SERIF, color: "#4A4A4A", align: "center", track: 4 });
});

// ── the sconce's shade: a pleated linen drum, lit from inside (brighter toward the opening, the pleats darker) ───────────────────────
export const shadeTex = () => canvasTex("c41r_shade", 512, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#FFF1D6"); g.addColorStop(0.55, "#F6DDB0"); g.addColorStop(1, "#FFE9C4");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 48; i++) { const x = (i / 48) * w; c.fillStyle = "rgba(120,80,30,0.12)"; c.fillRect(x, 0, 3, h); c.fillStyle = "rgba(255,255,255,0.18)"; c.fillRect(x + 4, 0, 2, h); }
  for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(120,90,50,${0.03 + rnd(y) * 0.04})`; c.fillRect(0, y, w, 1); }
  c.fillStyle = "#B8935A"; c.fillRect(0, 0, w, 8); c.fillRect(0, h - 8, w, 8);   // the binding tape top and bottom
});

// ── the TIME LOCK: three fine movement dials, the engraved DATE plate, the date wheels ───────────────────────────────────────────────
/** a movement's dial: silvered, engraved hour ring 0 … 72, a guilloché centre, the maker's line, MOVEMENT I / II / III */
export const tlDialTex = (k) => canvasTex("c41r_tld_" + k, 512, 512, (c, w, h) => {
  const cx = w / 2, cy = h / 2, R = w / 2 - 2;
  c.fillStyle = "#14100A"; c.fillRect(0, 0, w, h);
  const g = c.createRadialGradient(cx - 50, cy - 70, 10, cx, cy, R); g.addColorStop(0, "#F7F5EE"); g.addColorStop(1, "#D9D6CC");
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, 6.29); c.fill();
  // the guilloché centre
  c.save(); c.beginPath(); c.arc(cx, cy, R * 0.52, 0, 6.29); c.clip();
  c.strokeStyle = "rgba(90,90,96,0.28)"; c.lineWidth = 1;
  for (let i = 0; i < 64; i++) { c.beginPath(); for (let t = 0; t <= 6.3; t += 0.05) { const r = R * 0.52 * (0.5 + 0.5 * Math.abs(Math.sin(4 * t))); const a = t + (i / 64) * 6.2832; const X = cx + r * Math.cos(a), Y = cy + r * Math.sin(a); t ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); }
  c.restore();
  c.strokeStyle = "#1A1A1A"; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, R - 6, 0, 6.29); c.stroke(); c.beginPath(); c.arc(cx, cy, R * 0.56, 0, 6.29); c.stroke();
  for (let i = 0; i < 144; i++) {
    const a = (i / 144) * 6.2832 - Math.PI / 2, big = i % 12 === 0, mid = i % 2 === 0;
    c.lineWidth = big ? 5 : mid ? 2 : 1; const r0 = R - 8, r1 = R - (big ? 40 : mid ? 26 : 18);
    c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
    if (big) line(c, String(i / 2), cx + Math.cos(a) * (R - 74), cy + Math.sin(a) * (R - 74) + 15, { w: 700, px: 42, fam: SERIF, color: "#121212", align: "center" });
  }
  line(c, "MOVEMENT " + ["I", "II", "III"][k], cx, cy - 64, { w: 700, px: 24, fam: SERIF, color: "#2A2A2A", align: "center", track: 5 });
  line(c, "72 HOURS", cx, cy + 84, { w: 400, px: 22, fam: SERIF, color: "#2A2A2A", align: "center", track: 5 });
});
/** the engraved brass DATE plate behind the drums: the legend ALL SHARES GIVEN BY inside its own ruled panel (8 % margin each side),
 *  the three window openings outlined, MONTH / DAY / YEAR under them, engraved diamonds between the groups.
 *  lay: { cols: [[u, label]…] (u = x / width, −0.5 … 0.5), sep: [u…], winY (v of the windows' centre from the top, 0 … 1), winH } */
export const DATE_PW = 2048, DATE_PH = 922;
export const datePlateTex = (lay) => canvasTex("c41r_dplate", DATE_PW, DATE_PH, (c, w, h) => {
  brushBrass(c, w, h, 91);
  engravedBorder(c, w, h, 16, 1.6);
  [[42, 42, 1, 1], [w - 42, 42, -1, 1], [42, h - 42, 1, -1], [w - 42, h - 42, -1, -1]].forEach(([x, y, sx, sy]) => cornerLeaf(c, x, y, sx, sy, 1.6));
  // the legend panel: ruled, the words centred with a wide margin (measured: they never reach the rules)
  const wy0 = (lay.winY - lay.winH / 2) * h, wy1 = (lay.winY + lay.winH / 2) * h;
  const ly0 = 92, ly1 = wy0 - 58, lx0 = 170, lx1 = w - 170;
  c.strokeStyle = "rgba(38,24,8,0.85)"; c.lineWidth = 4; c.strokeRect(lx0, ly0, lx1 - lx0, ly1 - ly0);
  c.strokeStyle = "rgba(255,238,196,0.5)"; c.lineWidth = 1.5; c.strokeRect(lx0 + 8, ly0 + 8, lx1 - lx0 - 16, ly1 - ly0 - 16);
  let px = 112; c.font = `700 ${px}px ${SERIF}`; if ("letterSpacing" in c) c.letterSpacing = "18px";
  while (c.measureText("ALL SHARES GIVEN BY").width > (lx1 - lx0) * 0.84 && px > 40) { px -= 4; c.font = `700 ${px}px ${SERIF}`; }
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  cut(c, "ALL SHARES GIVEN BY", w / 2 + 9, (ly0 + ly1) / 2 + px * 0.34, { w: 700, px, fam: SERIF, align: "center", track: 18 });
  // the window openings' engraved surround (the holes themselves are cut in the plate)
  const cy = (wy0 + wy1) / 2;
  lay.sep.forEach((u) => { const x = w * (0.5 + u); c.fillStyle = "#17100A"; c.beginPath(); c.moveTo(x, cy - 16); c.lineTo(x + 16, cy); c.lineTo(x, cy + 16); c.lineTo(x - 16, cy); c.closePath(); c.fill(); });
  lay.cols.forEach(([u, lab]) => cut(c, lab, w * (0.5 + u) + 6, wy1 + 108, { w: 700, px: 58, fam: SERIF, align: "center", track: 12 }));
});
/** a date drum: N cells round the drum (u across, v round); ivory enamel, a big black Anton figure, a fine rule between the cells */
export const dateWheelTex = (vals, key, cw = 128, ch = 200) => canvasTex("c41r_dw_" + key, cw, ch * vals.length, (c, w, h) => {
  vals.forEach((v, i) => {
    const y0 = i * ch;
    const g = c.createLinearGradient(0, y0, 0, y0 + ch); g.addColorStop(0, "#BDB6A2"); g.addColorStop(0.22, "#F4F0E4"); g.addColorStop(0.5, "#FCFAF3"); g.addColorStop(0.78, "#F4F0E4"); g.addColorStop(1, "#BDB6A2");
    c.fillStyle = g; c.fillRect(0, y0, w, ch);
    c.fillStyle = "rgba(0,0,0,0.4)"; c.fillRect(0, y0, w, 2);
    const px = Math.round(ch * (v.length > 2 ? 0.78 : 0.82));
    line(c, v, w / 2, y0 + ch / 2 + px * 0.36, { w: 400, px, fam: "Anton", color: "#0C0C0C", align: "center", maxW: w * 0.9 });
  });
});
/** the maker's plate on the door (engraved): neutral, no brand */
export const makerTex = () => canvasTex("c41r_maker", 1024, 256, (c, w, h) => {
  brushBrass(c, w, h, 13);
  engravedBorder(c, w, h, 12, 1);
  cut(c, "TIME LOCK", w / 2, 108, { w: 700, px: 64, fam: SERIF, align: "center", track: 14 });
  cut(c, "THREE MOVEMENTS  ·  72 HOURS", w / 2, 190, { w: 700, px: 40, fam: SERIF, align: "center", track: 8 });
});
