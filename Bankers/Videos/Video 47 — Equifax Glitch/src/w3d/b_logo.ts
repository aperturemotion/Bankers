// @ts-nocheck
// ★ V40 rev 3 builder B — THE 1976 APPLE COMPUTER CO. LOGO as Ronald Wayne drew it (mark). Timur: "make [the drawing] a lot more closer to
//   the actual Apple Computer logo … make sure that it fits the white page. Make it more detailed and add Newton to there as it is in the
//   real Apple logo." Our own pen-and-ink recreation (canvas, 1616 × 2048): Isaac Newton seated under an apple tree reading a book, a single
//   apple hanging (glowing) above his head; engraved sky, far hills, grass, hatched bark, foliage masses; the vertical frame whose border
//   carries Wordsworth's line running round it — NEWTON … A MIND FOREVER / VOYAGING THROUGH STRANGE / SEAS OF THOUGHT … ALONE. — and the
//   ribbon banner across its foot reading APPLE COMPUTER CO. The whole drawing sits INSIDE the board with an even margin (≈ 8–10 %).
//   The apple itself is drawn by the pen on "drew Apple's first logo" (its own overlay, appleTex, revealed by a clockwise wipe in b_draft).
import { canvasTex, rnd, clamp01 } from "./kit";
import { grain, SERIF } from "./print_type";

export const ART = { w: 0.30, h: 0.38 };
export const APX = { w: 1616, h: 2048 };
const INK = "#15171C", PAPER = "#F7F6F1";
// the frame (outer rule), its lettered band, the picture inside it, the ribbon across its foot
const FR = { x0: 196, x1: 1420, y0: 196, y1: 1788 }, BAND = [16, 86], PIC = { x0: 196 + 100, x1: 1420 - 100, y0: 196 + 100, y1: 1788 - 96 };
const RIB = { cy: 1752, half: 590, bh: 112 };
// Newton (seated on the ground, his back to the trunk, facing left, reading) — hip at H, figure scale S
const G0 = 1600, S = 1.15;
// the APPLE (the last strokes: the pen draws it on its own overlay) — hanging above Newton's head
export const APPLE = { x: 800, y: 1100, r: 34 };
const H = { x: 742, y: 0 }, HIP_UP = 6, TX = 60;   // Newton's hip; the trunk's shift right (the apple hangs over the back of his head, the pen's shaft lies over the trunk, not over him)
const GROUND = (x) => G0 + 2 - 34 * Math.sin(clamp01((x - PIC.x0) / (PIC.x1 - PIC.x0)) * Math.PI) + 10 * Math.sin(x / 140);
// the canopy: leaf masses [x, y, r]
const CAN = [[880, 600, 250], [640, 690, 200], [1120, 680, 210], [760, 460, 190], [1020, 450, 200], [470, 820, 140], [1230, 840, 140], [880, 410, 150], [600, 900, 140], [1160, 920, 150], [900, 820, 180], [380, 640, 110], [1300, 640, 100]];

// ── helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const poly = (c, pts, X = 0, Y = 0, s = 1) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(X + x * s, Y + y * s) : c.moveTo(X + x * s, Y + y * s))); c.closePath(); };
/** parallel hatch lines across the current clip: angle a (rad), spacing d, width lw, with a hand tremor */
const hatchClip = (c, x0, y0, x1, y1, a, d, lw, seed = 0) => {
  const L = Math.hypot(x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, ca = Math.cos(a), sa = Math.sin(a);
  c.lineWidth = lw;
  for (let k = -L / 2, i = 0; k <= L / 2; k += d, i++) {
    c.beginPath();
    for (let t = -L / 2, j = 0; t <= L / 2; t += 24, j++) { const w = (rnd(seed + i * 31 + j) - 0.5) * 1.2; const x = cx + ca * t - sa * (k + w), y = cy + sa * t + ca * (k + w); j ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
  }
};
/** fill a path with paper, hatch it (clip) and ink its outline */
const region = (c, path, hatch, outline = 2.6) => {
  c.save(); path(); c.fillStyle = PAPER; c.fill();
  if (hatch) { c.clip(); hatch(); }
  c.restore(); c.save(); path(); c.lineWidth = outline; c.stroke(); c.restore();
};

// ── the picture ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const sky = (c) => {
  const clouds = [[PIC.x0 + 110, 1190, 96, 24], [PIC.x1 - 110, 1230, 90, 22], [PIC.x0 + 60, 330, 70, 20], [PIC.x1 - 60, 340, 70, 20]];
  for (let y = PIC.y0 + 6; y < 1460; y += 7) {
    const t = (y - PIC.y0) / (1460 - PIC.y0), lw = 1.5 - t * 1.0; if (lw < 0.35) continue;
    c.lineWidth = lw; c.beginPath(); let pen = false;
    for (let x = PIC.x0; x <= PIC.x1; x += 6) {
      const inCloud = clouds.some(([X, Y, a, b]) => ((x - X) / a) ** 2 + ((y - Y) / b) ** 2 < 1);
      if (inCloud || rnd(Math.floor(x / 6) * 7 + Math.floor(y)) < 0.035) { pen = false; continue; }
      const yy = y + Math.sin(x / 90 + y * 0.01) * 1.1;
      if (!pen) { c.moveTo(x, yy); pen = true; } else c.lineTo(x, yy);
    }
    c.stroke();
  }
  clouds.forEach(([X, Y, a, b]) => { c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i <= 40; i++) { const an = Math.PI + (i / 40) * Math.PI, r = 1 + 0.12 * Math.abs(Math.sin(an * 4)); const x = X + Math.cos(an) * a * r, y = Y + Math.sin(an) * b * r; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); });
  // the far hills (two ranges), a soft line with short shading strokes under it
  [[1400, 60, 0.4], [1470, 36, 2.1]].forEach(([base, amp, ph], k) => {
    const hy = (x) => base - amp * Math.sin((x - PIC.x0) / 230 + ph) - amp * 0.4 * Math.sin((x - PIC.x0) / 75 + ph * 2);
    c.fillStyle = PAPER; c.beginPath(); c.moveTo(PIC.x0, PIC.y1); for (let x = PIC.x0; x <= PIC.x1; x += 8) c.lineTo(x, hy(x)); c.lineTo(PIC.x1, PIC.y1); c.closePath(); c.fill();
    c.lineWidth = 1.8; c.beginPath(); for (let x = PIC.x0; x <= PIC.x1; x += 8) (x === PIC.x0 ? c.moveTo(x, hy(x)) : c.lineTo(x, hy(x))); c.stroke();
    c.lineWidth = 0.9; for (let x = PIC.x0; x <= PIC.x1; x += 8 + k * 3) { const L = 8 + rnd(x + k * 99) * 18; c.beginPath(); c.moveTo(x, hy(x) + 5); c.lineTo(x + 3, hy(x) + 5 + L); c.stroke(); }
  });
  // a few distant trees on the far range (small rounded crowns)
  [[PIC.x0 + 90, 1420, 26], [PIC.x0 + 150, 1430, 20], [PIC.x1 - 120, 1440, 24], [PIC.x1 - 60, 1446, 18]].forEach(([x, y, r]) => {
    c.fillStyle = PAPER; c.beginPath(); c.arc(x, y - r, r, 0, Math.PI * 2); c.fill(); c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2, rr = r + 3 * Math.abs(Math.sin(a * 5)); i ? c.lineTo(x + Math.cos(a) * rr, y - r + Math.sin(a) * rr) : c.moveTo(x + rr, y - r); } c.stroke();
    c.lineWidth = 0.9; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(x + k * 3, y - r + 4 + k * 3); c.lineTo(x + r * 0.8, y - r + k * 3); c.stroke(); }
    c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 12); c.stroke();
  });
};
const ground = (c) => {
  c.fillStyle = PAPER; c.beginPath(); c.moveTo(PIC.x0, PIC.y1); for (let x = PIC.x0; x <= PIC.x1; x += 6) c.lineTo(x, GROUND(x)); c.lineTo(PIC.x1, PIC.y1); c.closePath(); c.fill();
  c.lineWidth = 2.6; c.beginPath(); for (let x = PIC.x0; x <= PIC.x1; x += 6) (x === PIC.x0 ? c.moveTo(x, GROUND(x)) : c.lineTo(x, GROUND(x))); c.stroke();
  // grass: blades along the line and in rows below it, shade strokes toward the foot
  c.lineWidth = 1.3;
  for (let i = 0; i < 900; i++) {
    const x = PIC.x0 + 6 + rnd(i * 3 + 1) * (PIC.x1 - PIC.x0 - 12), row = rnd(i * 5 + 2), y = GROUND(x) + 4 + row * (PIC.y1 - GROUND(x) - 10), L = 10 + rnd(i) * 22 * (1 - row * 0.4);
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (rnd(i + 1) - 0.5) * 12, y - L * 0.6, x + (rnd(i + 2) - 0.5) * 16, y - L); c.stroke();
  }
  c.lineWidth = 0.9;
  for (let k = 0; k < 160; k++) { const x0 = PIC.x0 + k * 6.5; const y0 = GROUND(x0) + 30 + rnd(k) * 20; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + 14, y0 + 18 + rnd(k + 2) * 20); c.stroke(); }
  // small flowers in the grass (four-petal stars)
  for (let i = 0; i < 26; i++) { const x = PIC.x0 + 30 + rnd(i * 13 + 7) * (PIC.x1 - PIC.x0 - 60); if (Math.abs(x - H.x + 60) < 200) continue; const y = GROUND(x) + 14 + rnd(i * 17) * 50; c.lineWidth = 1.2; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; c.beginPath(); c.ellipse(x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4.5, 2.2, a, 0, Math.PI * 2); c.stroke(); } c.beginPath(); c.arc(x, y, 1.6, 0, Math.PI * 2); c.fillStyle = INK; c.fill(); }
};
const trunkPath = (c) => {
  const g = GROUND(860 + TX);
  c.beginPath();
  c.moveTo(726, g + 6); c.bezierCurveTo(770, g - 10, 784, g - 60, 786, g - 160);
  c.bezierCurveTo(790, g - 300, 800, g - 420, 790, g - 560); c.bezierCurveTo(780, g - 640, 720, g - 700, 640, g - 760);
  c.lineTo(660, g - 790); c.bezierCurveTo(740, g - 740, 820, g - 700, 846, g - 640);
  c.bezierCurveTo(860, g - 760, 850, g - 840, 840, g - 920); c.lineTo(880, g - 925);
  c.bezierCurveTo(890, g - 840, 900, g - 760, 900, g - 660); c.bezierCurveTo(940, g - 720, 1020, g - 780, 1110, g - 820);
  c.lineTo(1120, g - 792); c.bezierCurveTo(1030, g - 740, 960, g - 680, 940, g - 560);
  c.bezierCurveTo(930, g - 420, 940, g - 300, 948, g - 170); c.bezierCurveTo(952, g - 70, 980, g - 10, 1040, g + 8);
  c.closePath();
};
const trunk = (c) => {
  c.save(); c.translate(TX, 0);
  const g = GROUND(860 + TX);
  region(c, () => trunkPath(c), () => {
    // bark: long wavy vertical strokes, denser and crossed on the shaded right side
    c.lineWidth = 1.5;
    for (let k = 0; k < 46; k++) {
      const x = 740 + k * 6.4, sh = clamp01((x - 830) / 120);
      if (rnd(k + 5) > 0.45 + sh * 0.55) continue;
      c.beginPath(); c.moveTo(x, g + 10); let y = g + 10;
      while (y > g - 980) { const ny = y - 30 - rnd(k * 7 + y) * 40; c.quadraticCurveTo(x + (rnd(k + ny) - 0.5) * 10, (y + ny) / 2, x + (rnd(k * 3 + ny) - 0.5) * 6, ny); y = ny; }
      c.stroke();
    }
    c.lineWidth = 1.1;
    for (let y = g - 20; y > g - 900; y -= 9) { c.beginPath(); c.moveTo(880 + rnd(y) * 20, y); c.lineTo(960, y - 10); c.stroke(); }
    // knots
    [[820, g - 300, 16, 26], [870, g - 470, 12, 20], [835, g - 160, 10, 16]].forEach(([x, y, a, b]) => { c.lineWidth = 1.6; for (let r = 0; r < 3; r++) { c.beginPath(); c.ellipse(x, y, a - r * 4, b - r * 6, 0.1, 0, Math.PI * 2); c.stroke(); } });
  }, 3.4);
  // roots
  c.lineWidth = 2.4;
  [[726, g + 6, 680, g + 18], [1040, g + 8, 1100, g + 22], [960, g + 2, 990, g + 30]].forEach(([x0, y0, x1, y1]) => { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, y0 + 4, x1, y1); c.stroke(); });
  c.restore();
};
const canopy = (c) => {
  const inside = (x, y, skip = -1, k = 0.97) => CAN.some(([X, Yc, r], j) => j !== skip && Math.hypot(x - X, y - Yc) < r * k);
  c.fillStyle = PAPER; CAN.forEach(([X, Y, r]) => { c.beginPath(); c.arc(X, Y, r + 16, 0, Math.PI * 2); c.fill(); });
  c.strokeStyle = INK; c.lineWidth = 2.8;
  CAN.forEach(([X, Yc, r], j) => {
    let pen = false; c.beginPath();
    for (let i = 0; i <= 260; i++) {
      const a = (i / 260) * Math.PI * 2, rr = r + 14 * Math.abs(Math.sin(a * Math.round(r / 16))), x = X + Math.cos(a) * rr, y = Yc + Math.sin(a) * rr;
      if (inside(x, y, j)) { pen = false; continue; }
      if (!pen) { c.moveTo(x, y); pen = true; } else c.lineTo(x, y);
    }
    c.stroke();
  });
  c.lineWidth = 1.8;
  CAN.forEach(([X, Yc, r], j) => {
    c.beginPath(); let pen = false;
    for (let i = 0; i <= 80; i++) { const a = 0.1 + (i / 80) * 1.9, rr = r * 0.9 + 10 * Math.abs(Math.sin(a * Math.round(r / 16))), x = X + Math.cos(a) * rr, y = Yc + Math.sin(a) * rr; if (!inside(x, y, j, 0.9)) { pen = false; continue; } if (!pen) { c.moveTo(x, y); pen = true; } else c.lineTo(x, y); }
    c.stroke();
  });
  // leaf flecks and shade (light from the upper left): arcs in the light, hatching crossing toward the lower right
  for (let i = 0; i < 5200; i++) {
    const x = 240 + rnd(i * 7 + 1) * 1140, y = 230 + rnd(i * 11 + 3) * 860;
    if (!inside(x, y, -1, 0.93) || Math.hypot(x - APPLE.x, y - APPLE.y) < APPLE.r * 2.6) continue;
    const sh = clamp01(((x - 880) / 460 + (y - 640) / 380) * 0.6 + 0.35);
    if (rnd(i + 99) > 0.22 + sh * 0.75) continue;
    c.lineWidth = 1.2; c.beginPath();
    if (sh < 0.55) c.arc(x, y, 5 + rnd(i) * 5, Math.PI * 0.1, Math.PI * 0.9);
    else { c.moveTo(x - 8, y + 5); c.lineTo(x + 8, y - 5); if (sh > 0.75) { c.moveTo(x - 7, y - 5); c.lineTo(x + 7, y + 5); } }
    c.stroke();
  }
  // pointed leaves round the rim
  CAN.forEach(([X, Yc, r], j) => { for (let i = 0; i < 80; i++) { const a = rnd(i * 5 + j * 71) * Math.PI * 2, rr = r + 6 + rnd(i + j) * 12, x = X + Math.cos(a) * rr, y = Yc + Math.sin(a) * rr; if (inside(x, y, j, 1.0)) continue; c.save(); c.translate(x, y); c.rotate(a + Math.PI / 2 + (rnd(i) - 0.5)); c.lineWidth = 1.3; c.beginPath(); c.moveTo(-9, 0); c.quadraticCurveTo(0, -6, 9, 0); c.quadraticCurveTo(0, 6, -9, 0); c.stroke(); c.beginPath(); c.moveTo(-7, 0); c.lineTo(7, 0); c.stroke(); c.restore(); } });
  // the twig the apple hangs from (the pen draws the apple and its stem later)
  c.lineWidth = 2.4; c.beginPath(); c.moveTo(APPLE.x + 60, APPLE.y - 150); c.quadraticCurveTo(APPLE.x + 20, APPLE.y - 110, APPLE.x + 8, APPLE.y - APPLE.r * 2.2); c.stroke();
  c.lineWidth = 1.4; [[APPLE.x + 40, APPLE.y - 128, -0.6], [APPLE.x + 22, APPLE.y - 100, 0.9]].forEach(([x, y, a]) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(12, -9, 26, 0); c.quadraticCurveTo(12, 9, 0, 0); c.stroke(); c.beginPath(); c.moveTo(2, 0); c.lineTo(23, 0); c.stroke(); c.restore(); });
};

// ── NEWTON (figure-local units: hip at 0,0, y down, facing left; scaled by S about H) ─────────────────────────────────────────────
const LEG = [[0, -58], [-108, -122], [-126, -112], [-176, -26], [-212, -10], [-214, 2], [-160, 4], [-150, -26], [-100, -82], [-12, 0]];
const COAT = [[46, 6], [78, 10], [64, -60], [52, -130], [46, -186], [24, -204], [-8, -202], [-28, -176], [-36, -130], [-38, -86], [-66, -52], [-58, -8], [-90, 8], [-30, 10]];
const SLEEVE = [[38, -182], [12, -192], [-20, -160], [-48, -122], [-92, -134], [-96, -112], [-46, -98], [-10, -120], [30, -146]];
const HEAD = [[-22, -286], [-30, -262], [-31, -256], [-45, -242], [-33, -237], [-35, -231], [-32, -225], [-30, -214], [-12, -205], [2, -200], [18, -206], [40, -226], [44, -258], [28, -288], [4, -298]];
const HAIR = [[-24, -284], [-12, -300], [12, -306], [40, -296], [58, -268], [62, -236], [66, -204], [62, -172], [50, -156], [30, -162], [18, -178], [10, -200], [4, -226], [-2, -254], [-14, -272]];
const BOOK_L = [[-190, -150], [-134, -140], [-132, -116], [-188, -126]], BOOK_R = [[-134, -140], [-84, -162], [-80, -140], [-132, -116]];
const newton = (c) => {
  const X = H.x, Y = GROUND(H.x) + HIP_UP;
  c.save(); c.translate(X, Y); c.scale(S, S); c.strokeStyle = INK;
  const shape = (pts) => () => poly(c, pts);
  const lw = (w) => w / S;
  // the far leg (a little behind and darker), the near leg; the stockings below the knee, the shoes with their buckles
  [[24, -6, 1], [0, 0, 0]].forEach(([dx, dy, far]) => {
    const pts = LEG.map(([x, y]) => [x + dx, y + dy]);
    region(c, shape(pts), () => { hatchClip(c, -240, -140, 40, 20, -0.6, far ? 6 : 8, lw(1.1), 300 + far); if (far) hatchClip(c, -240, -140, 40, 20, 0.5, 9, lw(1), 320); }, lw(2.4));
    c.lineWidth = lw(1.8); c.beginPath(); c.moveTo(-118 + dx, -116 + dy); c.lineTo(-104 + dx, -86 + dy); c.stroke();   // the garter at the knee
    c.save(); poly(c, [[-180 + dx, -22 + dy], [-214 + dx, -8 + dy], [-214 + dx, 2 + dy], [-160 + dx, 4 + dy], [-152 + dx, -16 + dy]]); c.fillStyle = INK; c.globalAlpha = 0.85; c.fill(); c.restore();
    c.fillStyle = PAPER; c.fillRect(-176 + dx, -16 + dy, 12, 8); c.lineWidth = lw(1.2); c.strokeRect(-176 + dx, -16 + dy, 12, 8);
  });
  // the coat: hatched, cross-hatched on its shaded back; buttons down the front; the skirts spread on the grass
  region(c, shape(COAT), () => { hatchClip(c, -100, -220, 90, 20, 1.05, 7, lw(1.2), 400); c.save(); c.beginPath(); c.rect(10, -230, 90, 250); c.clip(); hatchClip(c, -100, -220, 90, 20, -0.5, 7, lw(1.1), 410); c.restore(); }, lw(2.6));
  for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(-32 + k * 0.3, -168 + k * 15, 3, 0, Math.PI * 2); c.fillStyle = PAPER; c.fill(); c.lineWidth = lw(1.3); c.stroke(); }
  c.lineWidth = lw(1.6); c.beginPath(); c.moveTo(-58, -8); c.quadraticCurveTo(-20, -2, 46, 6); c.stroke();   // the coat's hem on the grass
  // the jabot (a lace cravat) at the throat
  c.lineWidth = lw(1.3); c.fillStyle = PAPER; c.beginPath(); c.moveTo(-10, -202); for (let k = 0; k <= 6; k++) c.lineTo(-14 - (k % 2) * 8, -200 + k * 6); c.lineTo(-4, -166); c.closePath(); c.fill(); c.stroke();
  // the open book on his knee: two pages with their lines of text, the cover's edge beneath
  region(c, shape([[-194, -146], [-134, -134], [-78, -158], [-76, -134], [-132, -110], [-192, -120]]), () => hatchClip(c, -200, -170, -70, -100, 0.2, 4, lw(0.9), 600), lw(2));
  [BOOK_L, BOOK_R].forEach((pg, k) => {
    region(c, shape(pg), null, lw(1.8));
    c.lineWidth = lw(0.9);
    for (let i = 0; i < 6; i++) { const t = 0.18 + i * 0.12; const a = [pg[0][0] + (pg[3][0] - pg[0][0]) * t, pg[0][1] + (pg[3][1] - pg[0][1]) * t], b = [pg[1][0] + (pg[2][0] - pg[1][0]) * t, pg[1][1] + (pg[2][1] - pg[1][1]) * t]; c.beginPath(); c.moveTo(a[0] + (b[0] - a[0]) * 0.12, a[1] + (b[1] - a[1]) * 0.12); c.lineTo(a[0] + (b[0] - a[0]) * 0.88, a[1] + (b[1] - a[1]) * 0.88); c.stroke(); }
  });
  // the arm: the sleeve with its wide turned-back cuff, the lace at the wrist, the hand on the book
  region(c, shape(SLEEVE), () => hatchClip(c, -100, -200, 40, -90, 0.9, 6.5, lw(1.1), 500), lw(2.4));
  region(c, shape([[-62, -128], [-92, -134], [-96, -112], [-60, -104]]), () => hatchClip(c, -100, -140, -55, -100, -0.4, 5, lw(1), 520), lw(2));
  c.lineWidth = lw(1.2); c.beginPath(); for (let k = 0; k <= 5; k++) c.lineTo(-96 - (k % 2) * 6, -134 + k * 4.5); c.stroke();
  region(c, shape([[-100, -132], [-118, -136], [-124, -126], [-114, -116], [-100, -114]]), null, lw(1.8));
  // the head in profile: the face, the eye, the brow, the mouth; shade on the jaw and the neck
  region(c, shape(HEAD), () => { c.save(); c.beginPath(); c.rect(-10, -260, 60, 70); c.clip(); hatchClip(c, -10, -260, 50, -190, 0.9, 5, lw(0.8), 700); c.restore(); }, lw(2.2));
  c.lineWidth = lw(1.6); c.beginPath(); c.moveTo(-24, -258); c.quadraticCurveTo(-19, -261, -14, -257); c.stroke();
  c.beginPath(); c.arc(-19, -253, 2, 0, Math.PI * 2); c.fillStyle = INK; c.fill();
  c.lineWidth = lw(1.3); c.beginPath(); c.moveTo(-33, -229); c.lineTo(-25, -230); c.stroke(); c.beginPath(); c.moveTo(-30, -244); c.quadraticCurveTo(-26, -240, -24, -244); c.stroke();
  // the long wig: a curling mass over the shoulders, drawn in flowing strands, darker behind
  region(c, shape(HAIR), () => {
    // wavy strands from the crown down over the shoulders (the long curled wig), denser on the shaded back
    c.lineWidth = lw(1.0);
    for (let k = 0; k < 40; k++) {
      const x0 = -20 + k * 2.1, y0 = -302 + Math.abs(k - 12) * 0.8; c.beginPath(); c.moveTo(x0, y0);
      for (let t = 1; t <= 30; t++) { const y = y0 + t * 5.2, x = x0 + t * (0.15 + k * 0.05) + Math.sin(t * 0.9 + k * 0.7) * 3.2; c.lineTo(x, y); }
      c.stroke();
    }
    // the curls at the ends: rows of small spirals along the shoulders and down the back
    c.lineWidth = lw(1.2);
    [[22, -170, 7], [34, -162, 7], [48, -160, 7], [58, -174, 6], [60, -194, 6], [58, -214, 6], [44, -180, 6], [28, -186, 6], [12, -196, 5], [50, -234, 5], [56, -252, 5]].forEach(([x, y, r]) => {
      c.beginPath(); for (let i = 0; i <= 28; i++) { const a = i * 0.42, rr = r * (1 - i / 34); i ? c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : c.moveTo(x + rr, y); } c.stroke();
    });
    // a soft wave across the brow
    c.beginPath(); c.moveTo(-22, -282); c.quadraticCurveTo(-6, -292, 10, -286); c.quadraticCurveTo(24, -280, 36, -288); c.stroke();
  }, lw(2.2));
  c.restore();
};

// ── the frame, its lettered border and the ribbon ───────────────────────────────────────────────────────────────────────────────
const textAlong = (c, s, x, y, ang, px, spacing, fam = SERIF, weight = 700) => {
  c.save(); c.translate(x, y); c.rotate(ang); c.font = `${weight} ${px}px ${fam}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = INK;
  if ("letterSpacing" in c) c.letterSpacing = `${spacing}px`; c.fillText(s, spacing / 2, 0); if ("letterSpacing" in c) c.letterSpacing = "0px"; c.restore();
};
const rosette = (c, x, y, r) => {
  c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.ellipse(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, r * 0.42, r * 0.17, a, 0, Math.PI * 2); c.stroke(); }
  c.beginPath(); c.arc(x, y, r * 0.16, 0, Math.PI * 2); c.fillStyle = INK; c.fill();
};
const frame = (c) => {
  const { x0, x1, y0, y1 } = FR;
  c.strokeStyle = INK;
  c.lineWidth = 7; c.strokeRect(x0, y0, x1 - x0, y1 - y0);
  c.lineWidth = 2.2; c.strokeRect(x0 + BAND[0], y0 + BAND[0], x1 - x0 - 2 * BAND[0], y1 - y0 - 2 * BAND[0]);
  c.lineWidth = 2.2; c.strokeRect(x0 + BAND[1], y0 + BAND[1], x1 - x0 - 2 * BAND[1], y1 - y0 - 2 * BAND[1]);
  c.lineWidth = 5; c.strokeRect(PIC.x0, PIC.y0, PIC.x1 - PIC.x0, PIC.y1 - PIC.y0);
  // the corner blocks with their rosettes
  const m = (BAND[0] + BAND[1]) / 2, cb = BAND[1] - BAND[0];
  [[x0 + m, y0 + m], [x1 - m, y0 + m], [x0 + m, y1 - m], [x1 - m, y1 - m]].forEach(([x, y]) => { c.fillStyle = PAPER; c.fillRect(x - cb / 2, y - cb / 2, cb, cb); c.lineWidth = 2.2; c.strokeRect(x - cb / 2, y - cb / 2, cb, cb); rosette(c, x, y, cb * 0.36); });
  // Wordsworth's line round the border, clockwise from the foot of the left side: up the left, across the top, down the right
  const px = 44, sp = 7;
  const midL = (y0 + m + cb / 2 + (RIB.cy - RIB.bh / 2)) / 2;
  textAlong(c, "NEWTON  . . .  A MIND FOREVER", x0 + m, midL, -Math.PI / 2, px, sp);
  textAlong(c, "VOYAGING  THROUGH  STRANGE", (x0 + x1) / 2, y0 + m + 2, 0, px, sp);
  textAlong(c, "SEAS OF THOUGHT  . . .  ALONE.", x1 - m, midL, Math.PI / 2, px, sp);
};
const ribbon = (c) => {
  const { cy, half, bh } = RIB, cx = (FR.x0 + FR.x1) / 2;
  const yc = (x) => cy - 34 * Math.cos(((x - cx) / half) * Math.PI * 0.5);
  c.strokeStyle = INK; c.lineJoin = "round";
  [-1, 1].forEach((sd) => {   // the tails behind the band: folded back, swallowtail cut — they end inside the board's margin
    const xa = cx + sd * (half - 60), xb = cx + sd * (half + 92), y = yc(cx + sd * half) + 44;
    c.fillStyle = PAPER; c.lineWidth = 3.2; c.beginPath(); c.moveTo(xa, y - bh / 2 + 8); c.lineTo(xb, y - bh / 2 + 22); c.lineTo(xb - sd * 44, y + 6); c.lineTo(xb, y + bh / 2 - 6); c.lineTo(xa, y + bh / 2 - 10); c.closePath(); c.fill(); c.stroke();
    c.lineWidth = 1.1; for (let k = 0; k < 16; k++) { const x = xa + sd * (8 + k * 8); c.beginPath(); c.moveTo(x, y - bh / 2 + 14 + k); c.lineTo(x, y + bh / 2 - 14); c.stroke(); }
    // the fold where the band turns back
    c.fillStyle = PAPER; c.lineWidth = 2.6; c.beginPath(); c.moveTo(cx + sd * half, yc(cx + sd * half) - bh / 2); c.lineTo(cx + sd * (half - 60), y - bh / 2 + 8); c.lineTo(cx + sd * (half - 60), y + bh / 2 - 10); c.lineTo(cx + sd * half, yc(cx + sd * half) + bh / 2); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); hatchClip(c, cx + sd * half - 70, y - 90, cx + sd * half + 70, y + 90, 1.4, 5, 1.1, 800 + sd); c.restore();
  });
  c.fillStyle = PAPER; c.lineWidth = 3.4; c.beginPath();
  for (let x = cx - half; x <= cx + half; x += 6) c.lineTo(x, yc(x) - bh / 2);
  for (let x = cx + half; x >= cx - half; x -= 6) c.lineTo(x, yc(x) + bh / 2);
  c.closePath(); c.fill(); c.stroke();
  c.lineWidth = 1.5;
  [-1, 1].forEach((k) => { c.beginPath(); for (let x = cx - half + 24; x <= cx + half - 24; x += 6) (x === cx - half + 24 ? c.moveTo(x, yc(x) + k * (bh / 2 - 12)) : c.lineTo(x, yc(x) + k * (bh / 2 - 12))); c.stroke(); });
  // APPLE COMPUTER CO. — letter by letter along the band's curve
  const s = "APPLE COMPUTER CO.", px = 66, sp = 10;
  c.font = `700 ${px}px ${SERIF}`; c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "middle";
  const ws = s.split("").map((ch) => c.measureText(ch).width + sp), tot = ws.reduce((a, b) => a + b, 0) - sp;
  let x = cx - tot / 2;
  s.split("").forEach((ch, i) => { const xm = x + (ws[i] - sp) / 2, slope = (yc(xm + 1) - yc(xm - 1)) / 2; c.save(); c.translate(xm, yc(xm) + 3); c.rotate(Math.atan(slope)); c.fillText(ch, 0, 0); c.restore(); x += ws[i]; });
};

export const artTex = () => canvasTex("b40_art_newton", APX.w, APX.h, (c, w, h) => {
  c.fillStyle = PAPER; c.fillRect(0, 0, w, h);
  grain(c, w, h, 12000, (i) => rnd(i + 911), "120,115,100", 0.02, 0.04, 1.4);
  // faint pencil construction lines under the ink (a drafted drawing): the centre line and the frame's set-out
  c.strokeStyle = "rgba(90,95,110,0.16)"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(w / 2, FR.y0 - 50); c.lineTo(w / 2, FR.y1 + 60); c.moveTo(FR.x0 - 40, FR.y0 - 12); c.lineTo(FR.x1 + 40, FR.y0 - 12); c.stroke();
  c.strokeStyle = INK; c.lineCap = "round";
  c.save(); c.beginPath(); c.rect(PIC.x0, PIC.y0, PIC.x1 - PIC.x0, PIC.y1 - PIC.y0); c.clip();
  sky(c); ground(c); trunk(c); canopy(c); newton(c);
  c.restore();
  frame(c); ribbon(c);
});

/** the apple, ink only on transparent (the pen draws it on "drew Apple's first logo"): outline, shade, highlight, stem, leaf, its glow */
export const APPLE_PX = 256;
export const appleTex = () => canvasTex("b40_art_apple3", 512, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.strokeStyle = INK; c.fillStyle = INK;
  const s = w / (APPLE.r * 5.2), X = w / 2, Y = h / 2, r = APPLE.r * s;
  // the glow round it (fine radiating strokes, as in the original)
  c.lineWidth = 1.1 * s; for (let k = 0; k < 40; k++) { const a = (k / 40) * Math.PI * 2; if (Math.abs(a - Math.PI * 1.5) < 0.35) continue; const r0 = r * 1.35, r1 = r * (1.85 + 0.25 * (k % 2)); c.beginPath(); c.moveTo(X + Math.cos(a) * r0, Y + Math.sin(a) * r0); c.lineTo(X + Math.cos(a) * r1, Y + Math.sin(a) * r1); c.stroke(); }
  c.lineWidth = 3.2 * s; c.beginPath();
  for (let i = 0; i <= 64; i++) { const a = -Math.PI / 2 + (i / 64) * Math.PI * 2; const dip = 1 - 0.14 * Math.exp(-Math.pow(((a + Math.PI / 2 + Math.PI) % (2 * Math.PI) - Math.PI) / 0.35, 2)); const x = X + Math.cos(a) * r * 1.04 * dip, y = Y + Math.sin(a) * r * dip; i ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.stroke();
  c.lineWidth = 1.4 * s; for (let k = 0; k < 8; k++) { const a = 0.2 + k * 0.17; c.beginPath(); c.arc(X, Y, r * (0.55 + k * 0.05), a, a + 0.9); c.stroke(); }
  c.lineWidth = 2 * s; c.beginPath(); c.arc(X - r * 0.35, Y - r * 0.3, r * 0.22, Math.PI, Math.PI * 1.6); c.stroke();
  c.lineWidth = 2.6 * s; c.beginPath(); c.moveTo(X, Y - r * 0.85); c.quadraticCurveTo(X + 3 * s, Y - r * 1.4, X + 8 * s, Y - r * 2.2); c.stroke();   // the stem up to the twig
  c.lineWidth = 2 * s; c.beginPath(); c.moveTo(X + 3 * s, Y - r * 1.25); c.quadraticCurveTo(X + r * 0.6, Y - r * 1.65, X + r * 0.95, Y - r * 1.25); c.quadraticCurveTo(X + r * 0.5, Y - r * 1.05, X + 3 * s, Y - r * 1.25); c.stroke();
  c.lineWidth = 1.1 * s; c.beginPath(); c.moveTo(X + 7 * s, Y - r * 1.25); c.lineTo(X + r * 0.8, Y - r * 1.27); c.stroke();
});
export const APPLE_UV = { u: APPLE.x / APX.w, v: APPLE.y / APX.h, s: (APPLE.r * 5.2) / APX.w, sv: (APPLE.r * 5.2) / APX.h };
