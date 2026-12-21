// @ts-nocheck
// ★ V46 rebuild, builder V — THE VAULT's print and surfaces (all canvas, all deterministic, every key drawn once after the fonts load).
//   floor: polished blue-black granite tiles · wall: riveted steel lining plates · boxes: a block of safe-deposit doors (numbered brass
//   plates, two keyholes each) · turned: the vault door's machined concentric finish · tag: a pallet label sheet (name / figure / source) ·
//   pine: pallet boards.
import { canvasTex, rnd } from "./kit";
import { BODY, FIGURE } from "./fonts3d";

const spacing = (c, px) => { if ("letterSpacing" in c) c.letterSpacing = px + "px"; };
const grain = (c, w, h, n, dark, light, a, sz = 2, seed = 0) => {
  for (let i = 0; i < n; i++) { const k = i + seed; c.fillStyle = `rgba(${rnd(k) < 0.5 ? dark : light},${rnd(k + 1) * a})`; c.fillRect(rnd(k + 2) * w, rnd(k + 3) * h, sz, sz); }
};

// polished granite: 2 × 2 tiles of 1.0 m per texture tile, blue-black ground, a dense speckle of pale and dark crystals, fine dark joints
export const floorTex = () => canvasTex("v46_floor", 2048, 2048, (c, w, h) => {
  const n = 2, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = rnd(i * 7 + j * 13 + 3);
    const g = c.createLinearGradient(i * s, j * s, (i + 1) * s, (j + 1) * s);
    g.addColorStop(0, `hsl(216, 30%, ${13 + k * 3}%)`); g.addColorStop(1, `hsl(218, 32%, ${11 + k * 3}%)`);
    c.fillStyle = g; c.fillRect(i * s, j * s, s, s);
  }
  // crystals: many small irregular flecks (pale feldspar, black mica), a few larger
  for (let i = 0; i < 90000; i++) {
    const r = rnd(i * 1.7 + 5), x = rnd(i + 11) * w, y = rnd(i * 3 + 7) * h, z = 1 + rnd(i * 5 + 1) * (r > 0.97 ? 6 : 2.4);
    c.fillStyle = r < 0.45 ? `rgba(4,8,16,${0.25 + rnd(i + 9) * 0.5})` : r < 0.9 ? `rgba(150,170,200,${0.05 + rnd(i + 9) * 0.16})` : `rgba(210,222,240,${0.12 + rnd(i + 9) * 0.25})`;
    c.fillRect(x, y, z, z * (0.6 + rnd(i + 4) * 0.8));
  }
  c.fillStyle = "rgba(0,0,0,0.75)"; for (let i = 0; i <= n; i++) { c.fillRect(i * s - 3, 0, 6, h); c.fillRect(0, i * s - 3, w, 6); }
  c.fillStyle = "rgba(170,190,220,0.08)"; for (let i = 0; i <= n; i++) { c.fillRect(i * s + 3, 0, 2, h); c.fillRect(0, i * s + 3, w, 2); }
});

// the steel lining: plates 1.2 m wide × 1.2 m tall (one texture tile = 2 × 2 plates), a dark seam, a row of domed rivets either side
export const wallTex = () => canvasTex("v46_wall", 1024, 1024, (c, w, h) => {
  const n = 2, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = rnd(i * 5 + j * 11 + 1);
    const g = c.createLinearGradient(i * s, j * s, i * s, (j + 1) * s);
    g.addColorStop(0, `hsl(214, 34%, ${30 + k * 4}%)`); g.addColorStop(1, `hsl(214, 36%, ${25 + k * 4}%)`);
    c.fillStyle = g; c.fillRect(i * s, j * s, s, s);
    // a brushed grain, horizontal, very faint
    for (let q = 0; q < 260; q++) { const y = j * s + rnd(q * 7 + i * 3 + j) * s; c.fillStyle = `rgba(${rnd(q) < 0.5 ? "0,0,0" : "220,232,250"},${0.03 + rnd(q + 2) * 0.05})`; c.fillRect(i * s, y, s, 1); }
  }
  grain(c, w, h, 9000, "0,0,0", "220,230,250", 0.06);
  // seams and rivets
  for (let i = 0; i <= n; i++) {
    c.fillStyle = "rgba(2,8,20,0.85)"; c.fillRect(i * s - 3, 0, 6, h); c.fillRect(0, i * s - 3, w, 6);
  }
  const rivet = (x, y) => {
    const g = c.createRadialGradient(x - 2, y - 2, 0.5, x, y, 7); g.addColorStop(0, "rgba(230,238,250,0.9)"); g.addColorStop(0.45, "rgba(120,140,170,0.9)"); g.addColorStop(1, "rgba(10,20,40,0.9)");
    c.fillStyle = g; c.beginPath(); c.arc(x, y, 6.5, 0, 6.29); c.fill();
  };
  for (let i = 0; i <= n; i++) for (let t = 20; t < h; t += 42) { rivet(i * s - 16, t); rivet(i * s + 16, t); rivet(t, i * s - 16); rivet(t, i * s + 16); }
});
// its bump (seams in, rivets out)
export const wallBump = () => canvasTex("v46_wallbump", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  const n = 2, s = w / n;
  c.fillStyle = "#101010"; for (let i = 0; i <= n; i++) { c.fillRect(i * s - 3, 0, 6, h); c.fillRect(0, i * s - 3, w, 6); }
  const rivet = (x, y) => { const g = c.createRadialGradient(x, y, 0, x, y, 7); g.addColorStop(0, "#FFFFFF"); g.addColorStop(1, "#808080"); c.fillStyle = g; c.beginPath(); c.arc(x, y, 7, 0, 6.29); c.fill(); };
  for (let i = 0; i <= n; i++) for (let t = 20; t < h; t += 42) { rivet(i * s - 16, t); rivet(i * s + 16, t); rivet(t, i * s - 16); rivet(t, i * s + 16); }
});

// a block of safe-deposit doors: COLS × ROWS doors over BOX.w × BOX.h metres. Each door: brushed steel, a dark 3-mm gap, a brass number
// plate (its number from `first`, counting down the columns as a real wall is numbered), two keyholes (the bank's guard key and the renter's),
// a small pull. Two door heights in a real wall: 5" rows and 10" rows.
export const BOX = { w: 2.0, h: 1.0, cols: 8 };
const BOX_ROWS = [0.125, 0.125, 0.125, 0.25, 0.125, 0.25];   // metres, top to bottom (sums to 1.0)
export const boxesTex = (first) => canvasTex("v46_boxes_" + first, 2048, 1024, (c, w, h) => {
  const ppm = w / BOX.w, cw = w / BOX.cols;
  c.fillStyle = "#0A1222"; c.fillRect(0, 0, w, h);
  let y0 = 0, num = first;
  BOX_ROWS.forEach((rh, ri) => {
    const H = rh * ppm;
    for (let ci = 0; ci < BOX.cols; ci++) {
      const x = ci * cw + 3, y = y0 + 3, W = cw - 6, HH = H - 6, k = rnd(first + ri * 17 + ci * 5);
      const g = c.createLinearGradient(x, y, x + W * 0.4, y + HH);
      g.addColorStop(0, `hsl(212, 16%, ${64 + k * 6}%)`); g.addColorStop(0.55, `hsl(213, 18%, ${52 + k * 5}%)`); g.addColorStop(1, `hsl(214, 22%, ${40 + k * 5}%)`);
      c.fillStyle = g; c.fillRect(x, y, W, HH);
      // brushing (horizontal)
      for (let q = 0; q < 70; q++) { c.fillStyle = `rgba(${rnd(q + ci) < 0.5 ? "20,30,50" : "255,255,255"},${0.03 + rnd(q * 3 + ri) * 0.06})`; c.fillRect(x, y + rnd(q * 7 + ci * 3 + ri) * HH, W, 1); }
      // a bevelled edge: light top/left, dark bottom/right
      c.fillStyle = "rgba(255,255,255,0.22)"; c.fillRect(x, y, W, 2); c.fillRect(x, y, 2, HH);
      c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(x, y + HH - 3, W, 3); c.fillRect(x + W - 3, y, 3, HH);
      // the number plate (brass) at the upper left
      const pw = 58, ph = 22, px = x + 14, py = y + 12;
      const bg = c.createLinearGradient(px, py, px, py + ph); bg.addColorStop(0, "#E8CF8A"); bg.addColorStop(1, "#A9822F");
      c.fillStyle = bg; c.fillRect(px, py, pw, ph); c.fillStyle = "rgba(60,40,5,0.6)"; c.fillRect(px, py + ph - 2, pw, 2);
      c.fillStyle = "#2A1C05"; c.font = `700 16px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(num), px + pw / 2, py + ph / 2 + 1);
      // two keyholes side by side in a round escutcheon, right of centre
      const ky = y + HH / 2 + (H > 200 ? 0 : 4);
      for (const dx of [W * 0.56, W * 0.76]) {
        const kx = x + dx, eg = c.createRadialGradient(kx - 3, ky - 3, 1, kx, ky, 13);
        eg.addColorStop(0, "#F2F5FA"); eg.addColorStop(0.6, "#9AA8BC"); eg.addColorStop(1, "#46536A");
        c.fillStyle = eg; c.beginPath(); c.arc(kx, ky, 12, 0, 6.29); c.fill();
        c.fillStyle = "#05080E"; c.beginPath(); c.arc(kx, ky - 2, 3.4, 0, 6.29); c.fill(); c.fillRect(kx - 1.6, ky - 2, 3.2, 8);
      }
      // the pull: a small bar at the right edge on the tall doors
      if (H > 200) { c.fillStyle = "#C9D2DE"; c.fillRect(x + W - 24, y + HH / 2 - 30, 7, 60); c.fillStyle = "rgba(0,0,0,0.4)"; c.fillRect(x + W - 17, y + HH / 2 - 30, 3, 60); }
      num += 1;
    }
    y0 += H;
  });
  grain(c, w, h, 14000, "0,0,0", "255,255,255", 0.05, 2, first);
});
// its bump: the gaps in, the doors flat, the plates and escutcheons out
export const boxesBump = () => canvasTex("v46_boxesbump", 2048, 1024, (c, w, h) => {
  const ppm = w / BOX.w, cw = w / BOX.cols;
  c.fillStyle = "#000000"; c.fillRect(0, 0, w, h);
  let y0 = 0;
  BOX_ROWS.forEach((rh) => {
    const H = rh * ppm;
    for (let ci = 0; ci < BOX.cols; ci++) {
      const x = ci * cw + 3, y = y0 + 3, W = cw - 6, HH = H - 6;
      c.fillStyle = "#909090"; c.fillRect(x, y, W, HH);
      c.fillStyle = "#B0B0B0"; c.fillRect(x + 14, y + 12, 58, 22);
      const ky = y + HH / 2 + (H > 200 ? 0 : 4);
      for (const dx of [W * 0.56, W * 0.76]) { c.fillStyle = "#C8C8C8"; c.beginPath(); c.arc(x + dx, ky, 12, 0, 6.29); c.fill(); c.fillStyle = "#202020"; c.beginPath(); c.arc(x + dx, ky - 2, 3.4, 0, 6.29); c.fill(); }
    }
    y0 += H;
  });
});

// the vault door's machined face: fine concentric turning marks round the centre, a soft radial sheen
export const turnedTex = () => canvasTex("v46_turned", 2048, 2048, (c, w, h) => {
  const cx = w / 2, cy = h / 2;
  const g = c.createRadialGradient(cx, cy, 0, cx, cy, w / 2); g.addColorStop(0, "#9DB0C8"); g.addColorStop(0.5, "#8296B2"); g.addColorStop(1, "#6E829E");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let r = 2; r < w * 0.72; r += 1.5) {
    const k = rnd(r * 3.1);
    c.strokeStyle = `rgba(${k < 0.5 ? "20,30,50" : "240,246,255"},${0.03 + rnd(r + 7) * 0.07})`; c.lineWidth = 1;
    c.beginPath(); c.arc(cx, cy, r, 0, 6.2832); c.stroke();
  }
  // the light catches the turning in two opposite sectors (an anisotropic sheen painted in)
  for (const a0 of [-0.9, 2.24]) {
    const gr = c.createRadialGradient(cx, cy, 0, cx, cy, w * 0.7); gr.addColorStop(0, "rgba(255,255,255,0.0)"); gr.addColorStop(0.5, "rgba(255,255,255,0.10)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = gr; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, w, a0, a0 + 0.7); c.closePath(); c.fill();
  }
  grain(c, w, h, 12000, "0,0,0", "255,255,255", 0.05);
});

// the combination dial: 100 graduations, every tenth figured
export const dialTex = () => canvasTex("v46_dial", 1024, 1024, (c, w, h) => {
  const g = c.createRadialGradient(w / 2 - 120, h / 2 - 160, 30, w / 2, h / 2, w / 2); g.addColorStop(0, "#E9EEF5"); g.addColorStop(1, "#9FAEC2");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.save(); c.translate(w / 2, h / 2); c.strokeStyle = "#0B1A30"; c.fillStyle = "#0B1A30";
  for (let k = 0; k < 100; k++) {
    c.save(); c.rotate((k * 2 * Math.PI) / 100);
    c.lineWidth = k % 10 === 0 ? 9 : k % 5 === 0 ? 6 : 3; c.beginPath(); c.moveTo(0, -w * 0.47); c.lineTo(0, -w * (k % 10 === 0 ? 0.37 : k % 5 === 0 ? 0.4 : 0.43)); c.stroke();
    if (k % 10 === 0) { c.font = `700 62px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(k), 0, -w * 0.3); }
    c.restore();
  }
  c.lineWidth = 6; c.beginPath(); c.arc(0, 0, w * 0.475, 0, 6.29); c.stroke();
  c.restore();
});

// a PALLET LABEL: a heavy white label sheet, navy print — header rule, the name, NET WORTH and the figure, the source line
export const TAG = { w: 0.62, h: 0.44 };
export const tagTex = (key, name, fig, src) => canvasTex("v46_tag_" + key, 2048, 1454, (c, w, h) => {
  c.fillStyle = "#EEF0EC"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 26000, "90,90,80", "255,255,255", 0.06, 2, 3);
  for (let i = 0; i < 400; i++) { c.strokeStyle = `rgba(120,120,110,${rnd(i) * 0.08})`; c.lineWidth = 1; const x = rnd(i + 3) * w, y = rnd(i + 5) * h, a = rnd(i + 7) * 6.28; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 22, y + Math.sin(a) * 22); c.stroke(); }
  const ink = "#0C2A5C", m = 96;
  c.fillStyle = ink;
  c.fillRect(m, m, w - 2 * m, 16);                 // the header rule
  c.textAlign = "left"; c.textBaseline = "alphabetic";
  const fit = (txt, wt, face, px0, sp, maxW) => { c.font = `${wt} ${px0}px ${face}`; spacing(c, sp); const mw = c.measureText(txt).width; const px = Math.min(px0, Math.floor((px0 * maxW) / Math.max(1, mw))); c.font = `${wt} ${px}px ${face}`; return px; };
  fit(name, 800, BODY, 236, 6, w - 2 * m); c.fillText(name, m, m + 262); spacing(c, 0);
  c.fillRect(m, m + 312, w - 2 * m, 5);
  c.font = `700 58px ${BODY}`; spacing(c, 12); c.fillText("NET WORTH", m, m + 400); spacing(c, 0);
  fit(fig, 400, FIGURE, 500, 4, w - 2 * m); c.fillText(fig, m - 6, m + 892); spacing(c, 0);
  c.fillRect(m, h - m - 150, w - 2 * m, 5);
  // the source line: centred, kept clear of the corner tapes (≥ 300 px in from each edge at 2048 px)
  c.textAlign = "center"; fit(src, 700, BODY, 74, 8, w - 600); c.fillText(src, w / 2, h - m - 44); spacing(c, 0); c.textAlign = "left";
  // the printer's slight unevenness and the sheet's edge shade
  const v = c.createLinearGradient(0, 0, w, h); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.06)"); c.fillStyle = v; c.fillRect(0, 0, w, h);
});

// pallet pine (boards along u), knots, grain
export const pineTex = () => canvasTex("v46_pine", 1024, 128, (c, w, h) => {
  c.fillStyle = "#A9875A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const y0 = rnd(i * 3 + 5) * h, a = 1 + rnd(i) * 4, per = 120 + rnd(i * 7) * 300, ph = rnd(i * 11) * 6;
    c.strokeStyle = i % 4 ? "#7E5E34" : "#654722"; c.globalAlpha = 0.12 + rnd(i * 5) * 0.25; c.lineWidth = 0.6 + rnd(i * 13) * 2;
    c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = y0 + a * Math.sin((x / per) * 6.28 + ph); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  }
  c.globalAlpha = 1;
  for (let k = 0; k < 3; k++) { const x = rnd(k + 70) * w, y = rnd(k + 71) * h; const g = c.createRadialGradient(x, y, 0, x, y, 10); g.addColorStop(0, "rgba(80,50,20,0.8)"); g.addColorStop(1, "rgba(80,50,20,0)"); c.fillStyle = g; c.fillRect(x - 12, y - 12, 24, 24); }
  grain(c, w, h, 5000, "60,40,20", "255,240,210", 0.08, 2, 9);
});
// a tier sheet's edge: corrugated board seen edge-on (flutes)
export const boardTex = () => canvasTex("v46_board", 1024, 32, (c, w, h) => {
  c.fillStyle = "#8C6A42"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#B08A5A"; c.fillRect(0, 0, w, 6); c.fillRect(0, h - 6, w, 6);
  for (let x = 0; x < w; x += 7) { c.fillStyle = "rgba(60,40,20,0.55)"; c.beginPath(); c.arc(x + 3.5, h / 2, 5, 0, 6.29); c.fill(); }
});
