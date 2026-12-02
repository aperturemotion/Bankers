// @ts-nocheck
// ★ V40 builder B — WAYNE'S DESK AND THE ELECTRIC TYPEWRITER (contract). A golf-ball electric typewriter of the mid-70s (generic, its
//   only badge "ELECTRIC"): sculpted blue shell, a sloped keyboard (legends on every key), the platen with its knobs, the paper bail,
//   the paper support, the typing element on its carrier with the ribbon — and PAGE 1 OF THE SHARED CONTRACT (p_props contractTex(0,
//   false): the SAME text and layout, never forked) rising out of the platen as it is typed. The page is revealed row by row and
//   character by character by a mask in its shader; the rows and their glyph extents are READ FROM THE SHARED PAGE TEXTURE ITSELF
//   (analysePage), so the reveal follows p_props' layout exactly. The ownership rows 45% / 45% / 10% are typed to land on their words.
//   The desk: a steel desk with a woodgrain top, a dome desk lamp (the warm practical, its own shadow), a ream of paper, a mug, pencils.
//   Typewriter-local metres: origin on the desk top under the machine's centre, the keyboard toward +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, std, Glow, clamp01, smoother } from "./kit";
import { contractTex, LETTER, MONO } from "./p_props";
import { keyAtlas, KEY_ROWS, FN_KEYS, onOffTex, deskWoodTex } from "./b_tex";
import { Rod } from "./b_draft";
import { ShadeLayer } from "./b_fakeshade";
import { PAGE_BANDS } from "./b_pagebands";

// ── reading page 1's rows from the shared texture ──────────────────────────────────────────────────────────────────────────────
let PAGE = null;
/** { w, h, adv, bands: [{ y0, y1, segs: [{ x0, x1, n }] }], blank: CanvasTexture } — computed once from contractTex(0, false) */
export const analysePage = () => {
  if (PAGE) return PAGE;
  if (typeof ImageData === "undefined" || typeof window === "undefined") { PAGE = { ...PAGE_BANDS, blank: null, tex: null }; return PAGE; }   // node (camera dump): the captured table
  const tex = contractTex(0, false), cv = tex.image, w = cv.width, h = cv.height;
  const ctx = cv.getContext("2d"), img = ctx.getImageData(0, 0, w, h), d = img.data;
  const dark = (i) => d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11 < 150;
  const rowInk = new Int32Array(h);
  for (let y = 0; y < h; y++) { let n = 0; for (let x = 100, i = (y * w + 100) * 4; x < w - 100; x++, i += 4) if (dark(i)) n++; rowInk[y] = n; }
  const bands = [];
  for (let y = 0; y < h; y++) {
    if (!rowInk[y]) continue;
    let y1 = y; while (y1 + 1 < h && (rowInk[y1 + 1] || (y1 + 2 < h && rowInk[y1 + 2]) || (y1 + 3 < h && rowInk[y1 + 3]))) y1++;
    bands.push({ y0: y, y1 }); y = y1;
  }
  ctx.font = `400 44px ${MONO}`; const adv = ctx.measureText("MMMMMMMMMM").width / 10;
  bands.forEach((b) => {
    const col = new Uint8Array(w);
    for (let y = b.y0; y <= b.y1; y++) for (let x = 100, i = (y * w + 100) * 4; x < w - 100; x++, i += 4) if (dark(i)) col[x] = 1;
    const segs = []; let x = 0;
    while (x < w) { if (!col[x]) { x++; continue; } let x1 = x, gap = 0; for (let k = x; k < w; k++) { if (col[k]) { x1 = k; gap = 0; } else if (++gap > 70) break; } segs.push({ x0: x, x1, n: Math.max(1, Math.round((x1 - x) / adv) + 1) }); x = x1 + 1; }
    b.segs = segs;
  });
  // the BLANK page: every band's ink replaced by the paper just above it (the grain and the vignette stay continuous)
  const bc = document.createElement("canvas"); bc.width = w; bc.height = h; const bx = bc.getContext("2d");
  const out = new ImageData(new Uint8ClampedArray(d), w, h), o = out.data;
  let prevBot = 120;
  bands.forEach((b) => {
    const gap = Math.max(3, b.y0 - prevBot - 8);
    for (const s of b.segs) for (let y = b.y0 - 3; y <= b.y1 + 3; y++) {
      const sy = Math.max(0, b.y0 - 5 - ((y - b.y0 + 3) % gap));
      for (let x = Math.max(0, s.x0 - 8); x <= Math.min(w - 1, s.x1 + 8); x++) { const i = (y * w + x) * 4, j = (sy * w + x) * 4; o[i] = d[j]; o[i + 1] = d[j + 1]; o[i + 2] = d[j + 2]; }
    }
    prevBot = b.y1;
  });
  bx.putImageData(out, 0, 0);
  const blank = new THREE.CanvasTexture(bc); blank.colorSpace = THREE.SRGBColorSpace; blank.anisotropy = 8; blank.needsUpdate = true;
  PAGE = { w, h, adv, bands, blank, tex };
  return PAGE;
};

// ── the typing schedule: which band is at the print line, where the element is, what is revealed, frame by frame ─────────────────
// rev 1 (Timur: "the typing a lot more detailed"): one character every 1.25 frames, so each strike reads — the element turns and tilts to its
// character, then strikes the ribbon against the paper, and the character appears exactly there (the reveal follows the strikes)
const RATE = 0.8, CR = 4, TAB = 3, STRIKE = 0.55;   // chars per frame, frames for a carriage return / a tab, the phase of a char's strike
/** anchors: { pct: [f45a, f45b, f10] } — the % of each ownership row lands on these frames. Returns { events, at(f) } */
export const makeSchedule = (anchors, firstFrame) => {
  const P = analysePage();
  const isTable = (b) => b.segs.length >= 2 && b.segs[b.segs.length - 1].x0 > P.w * 0.7;
  const tbl = P.bands.map((b, i) => (isTable(b) ? i : -1)).filter((i) => i >= 0);
  const ev = [];   // { band, seg, t0, t1 } typing one segment from t0 to t1
  // the three table rows (name, tab, %)
  tbl.slice(0, 3).forEach((bi, k) => {
    const b = P.bands[bi], A = anchors.pct[k], pct = b.segs[b.segs.length - 1];
    const t0p = A - 1, t1p = A + 2;
    ev.push({ band: bi, seg: b.segs.length - 1, t0: t0p, t1: t1p });
    let t = t0p - TAB;
    for (let s = b.segs.length - 2; s >= 0; s--) { const n = b.segs[s].n; ev.push({ band: bi, seg: s, t0: t - n / RATE, t1: t }); t -= n / RATE + TAB; }
  });
  // the bands before the first table row: typed backward from it at RATE (a carriage return between lines)
  const first = tbl[0];
  let t = Math.min(...ev.filter((e) => e.band === first).map((e) => e.t0)) - CR;
  for (let bi = first - 1; bi >= 0 && t > firstFrame - 400; bi--) {
    const b = P.bands[bi];
    for (let s = b.segs.length - 1; s >= 0; s--) { const n = b.segs[s].n; ev.push({ band: bi, seg: s, t0: t - n / RATE, t1: t }); t -= n / RATE + (s ? TAB : 0); }
    t -= CR + (bi > 0 && b.y0 - P.bands[bi - 1].y1 > 40 ? 3 : 0);
  }
  // the bands after the last table row: typed forward
  t = anchors.pct[2] + 3 + CR + 2;
  for (let bi = tbl[2] + 1; bi < P.bands.length - 1; bi++) {
    const b = P.bands[bi];
    for (let s = 0; s < b.segs.length; s++) { const n = b.segs[s].n; ev.push({ band: bi, seg: s, t0: t, t1: t + n / RATE }); t += n / RATE + TAB; }
    t += CR;
  }
  ev.sort((a, b) => a.t0 - b.t0);
  /** the state at frame f: band index at the print line, the reveal (rowTop, rowBot, car in px), paper position (print line px), the char just struck */
  const at = (f) => {
    let i = -1; for (let k = 0; k < ev.length; k++) if (ev[k].t0 <= f) i = k; else break;
    if (i < 0) { const e = ev[0], b = P.bands[e.band]; return { band: e.band, car: b.segs[0].x0, line: b.y1 + 12, typing: false, ch: -1 }; }
    const e = ev[i], b = P.bands[e.band], s = b.segs[e.seg];
    if (f < e.t1) {
      const pos = (f - e.t0) / (e.t1 - e.t0) * s.n, kk = Math.min(s.n - 1, Math.floor(pos + 1e-6)), ph = pos - kk, struck = kk + (ph >= STRIKE ? 1 : 0);
      return { band: e.band, car: s.x0 + struck * P.adv, elem: s.x0 + (kk + 0.5) * P.adv, line: b.y1 + 12, typing: true, ch: kk, ph, seg: e.seg, e };
    }
    // done with this segment: waiting, tabbing or returning to the next line
    const nx = ev[i + 1];
    if (!nx) return { band: e.band, car: s.x1 + P.adv, line: b.y1 + 12, typing: false, ch: -1 };
    const nb = P.bands[nx.band];
    if (nx.band === e.band) { const k = clamp01((f - e.t1) / Math.max(1, nx.t0 - e.t1)); return { band: e.band, car: k > 0.5 ? nb.segs[nx.seg].x0 : s.x1 + P.adv, line: b.y1 + 12, typing: false, ch: -1 }; }
    const k = smoother((f - e.t1) / Math.min(CR, Math.max(1, nx.t0 - e.t1)));   // the carriage return: paper up one line, the element home
    if (k < 1) return { band: e.band, car: s.x1 + P.adv, ret: k, toCar: nb.segs[nx.seg].x0, line: (b.y1 + 12) * (1 - k) + (nb.y1 + 12) * k, typing: false, ch: -1, cr: true };
    return { band: nx.band, car: nb.segs[nx.seg].x0, line: nb.y1 + 12, typing: false, ch: -1 };
  };
  // typing runs (for the sound): merged spans of typing
  const runs = [];
  ev.forEach((e) => { const last = runs[runs.length - 1]; if (last && e.t0 - last[1] <= CR + TAB + 1) last[1] = Math.max(last[1], e.t1); else runs.push([e.t0, e.t1]); });
  const returns = []; for (let k = 1; k < ev.length; k++) if (ev[k].band !== ev[k - 1].band) returns.push(Math.round(ev[k - 1].t1));
  return { events: ev, at, runs, returns, P };
};

// ── the typewriter: an IBM Selectric II (unbadged; its only badge "ELECTRIC") ─────────────────────────────────────────────────────
// rev 2 (Timur: "an overlap … the black long thing and the buttons, and also the silver circle … make it more realistic"): rebuilt as a
// real Selectric II. Typewriter-local metres, origin on the desk under the machine's centre, the keyboard toward +z.
//   · the body = a centre tub (one extruded side profile: the front lip, the keyboard well, the top cover over the carrier, the open carrier
//     bay in front of the platen, the rear cover) between two side covers (their own profile, a little higher, closing the well and the bay);
//   · the keyboard = a dark keyboard plate in the well with FIVE stepped rows above it, nothing touching: 4 rows of sculpted keycaps (a tapered
//     cap on a stem, each row tilted a little more toward the typist) with the function keys at the sides (MAR REL / BACKSPACE, TAB / INDEX,
//     LOCK / RETURN, SHIFT / SHIFT) and ONE long space bar in front of and below the bottom row (CODE key at its left); the ON/OFF rocker
//     on the right side cover;
//   · the element (a 29 mm golf ball) rides on its post on the carrier in the bay: the ribbon cartridge in front of it, the platen behind it.
// Every gap between parallel faces ≥ 3 mm (decals 0.5 mm above their face), checked from the shots' angles at full resolution.
export const TW = { platenY: 0.175, platenZ: -0.085, platenR: 0.022, paperZ: -0.0628, lineY: 0.18, lean: 0.14 };
/** points along a quadratic arc a → b (control c), both ends included */
const qArc = (a, c, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; });
// the centre tub's side profile (z, y), front-bottom → round → rear-bottom (the 3 mm bevel adds to it)
const TUB = [[0.212, 0.012], [0.212, 0.03], [0.208, 0.04], [0.2, 0.032], [0.093, 0.066], ...qArc([0.09, 0.093], [0.083, 0.137], [0.02, 0.137], 9),
  [-0.003, 0.137], [-0.006, 0.128], [-0.006, 0.118], [-0.066, 0.118], [-0.07, 0.14], [-0.106, 0.14], [-0.116, 0.15], [-0.14, 0.163], [-0.17, 0.16],
  [-0.195, 0.14], [-0.205, 0.1], [-0.205, 0.012]];
// the side covers' profile (the 8 mm bevel adds to it): higher than the well and the bay, below the platen (≥ 5 mm under it)
const SIDE = [[0.206, 0.012], [0.206, 0.05], [0.196, 0.058], ...qArc([0.098, 0.093], [0.089, 0.136], [0.02, 0.136], 9), [-0.11, 0.136],
  [-0.14, 0.155], [-0.17, 0.152], [-0.193, 0.134], [-0.199, 0.1], [-0.199, 0.012]];
const TUB_W = 0.31, SIDE_X = [0.155, 0.222];   // the tub spans |x| ≤ .155; the side covers .155 … .222
// the keyboard plate: its top runs from (z .2, y .045) to (z .095, y .082)
const PLATE = { z0: 0.2, y0: 0.045, z1: 0.093, y1: 0.0827 };
const plateY = (z) => PLATE.y0 + (PLATE.z0 - z) * (PLATE.y1 - PLATE.y0) / (PLATE.z0 - PLATE.z1);
const PLATE_ANG = Math.atan2(PLATE.y1 - PLATE.y0, PLATE.z0 - PLATE.z1);
const U = 0.019, CAP = { w: 0.0165, h: 0.008, top: 0.76, lift: 0.0048 };   // key pitch; cap base, height, top taper; cap bottom above the plate
// the rows (back → front): z on the plate, tilt toward the typist, and [legend/fn, width in U] left → right
const ROWS = [
  { z: 0.11, tilt: 0.3, keys: [["MAR REL", 1], ..."1234567890-=".split("").map((c) => [c, 1]), ["←", 1.5]] },
  { z: 0.129, tilt: 0.22, keys: [["TAB", 1.5], ..."QWERTYUIOP½".split("").map((c) => [c, 1]), ["INDEX", 2]] },
  { z: 0.148, tilt: 0.14, keys: [["LOCK", 1.75], ..."ASDFGHJKL;'".split("").map((c) => [c, 1]), ["RETURN", 1.75]] },
  { z: 0.167, tilt: 0.07, keys: [["SHIFT", 2.25], ..."ZXCVBNM,./".split("").map((c) => [c, 1]), ["SHIFT", 2.25]] },
];
const SPACE = { z: 0.189, x: 0.012, w: 0.15, tilt: 0.0 }, CODE_KEY = { x: -0.098, w: 1.25 * U - 0.0025 };
const KEYS = (() => {
  const out = []; const all = KEY_ROWS.join("");
  ROWS.forEach((row) => {
    let x = -row.keys.reduce((s, k) => s + k[1], 0) * U / 2;
    row.keys.forEach(([ch, wu]) => {
      const fn = ch.length > 1 || ch === "←", w = wu * U - 0.0025;
      out.push({ ch, fn, w, cell: fn ? all.length + FN_KEYS.indexOf(ch) : all.indexOf(ch), p: [x + wu * U / 2, plateY(row.z), row.z], tilt: row.tilt });
      x += wu * U;
    });
  });
  out.push({ ch: "CODE", fn: true, w: CODE_KEY.w, cell: all.length + FN_KEYS.indexOf("CODE"), p: [CODE_KEY.x, plateY(SPACE.z), SPACE.z], tilt: SPACE.tilt });
  return out;
})();
const keyIndexOf = (ch) => { const c = (ch || "").toUpperCase(); if (c === "%") return KEYS.findIndex((k) => k.ch === "5"); return KEYS.findIndex((k) => k.ch === c); };
/** a key's matrix: the cap's centre `CAP.lift + h/2` above the plate at its row, tilted toward the typist, pushed down `dn` along its stem */
const keyMatrix = (o, p, tilt, dn = 0, up = 0) => {
  o.position.set(p[0], p[1], p[2]); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1);
  o.translateY(CAP.lift + CAP.h / 2 - dn); o.rotation.x = tilt; o.translateY(up);
};
/** a tapered, rounded keycap of unit width (scaled in x for the wide keys): base CAP.w, top CAP.w × CAP.top, a shallow dish */
const capGeo = (w) => {
  const g = new RoundedBoxGeometry(w, CAP.h, CAP.w, 2, 0.0022), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const y = P.getY(i), k = (y + CAP.h / 2) / CAP.h, s = 1 - (1 - CAP.top) * k;
    const x = P.getX(i), z = P.getZ(i), dx = Math.sign(x) * Math.max(0, Math.abs(x) - (w - CAP.w) / 2);   // taper the ends only (wide keys keep their length)
    P.setX(i, x - dx + dx * s); P.setZ(i, z * s);
    if (y > CAP.h / 2 - 0.0005) P.setY(i, y - 0.0004 * Math.max(0, 1 - ((z * s) ** 2) / ((CAP.w * CAP.top / 2) ** 2)));   // the dish
  }
  g.computeVertexNormals(); return g;
};

const CARRIER = new RoundedBoxGeometry(0.05, 0.024, 0.046, 3, 0.006), CART = new RoundedBoxGeometry(0.07, 0.012, 0.018, 3, 0.004);
const BALL = { r: 0.0145, y: 0.178, z: -0.044 };   // the element: 29 mm, its rear (the striking face) 4 mm in front of the paper at rest
// the typing element's surface: rows of embossed characters (a golf ball's 88 glyphs as four latitude bands)
const ballTex = () => canvasTex("b40_tw_ball2", 1024, 512, (c, w, h) => {
  c.fillStyle = "#B9C2CE"; c.fillRect(0, 0, w, h);
  const g = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,;:'%$&()-/?!";
  c.font = `700 30px "DejaVu Sans Mono", monospace`; c.textAlign = "center"; c.textBaseline = "middle";
  for (let r = 0; r < 4; r++) for (let i = 0; i < 22; i++) { const x = (i + 0.5) * w / 22, y = 150 + r * 70; c.fillStyle = "rgba(50,58,70,0.9)"; c.fillText(g.charAt((r * 22 + i) % g.length), x + 1.5, y + 1.5); c.fillStyle = "#EEF2F7"; c.fillText(g.charAt((r * 22 + i) % g.length), x, y); }
});
const holderTex = () => canvasTex("b40_tw_holder", 256, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = "rgba(220,232,245,0.35)"; c.fillRect(0, 0, w, h); c.fillStyle = "#101216"; c.fillRect(w / 2 - 1.5, 0, 3, h); c.fillRect(0, 2, w, 2); });
const scaleTex = () => canvasTex("b40_tw_scale", 2048, 64, (c, w, h) => {
  c.fillStyle = "#C9D2DE"; c.fillRect(0, 0, w, h); c.fillStyle = "#1A2230";
  for (let i = 0; i <= 90; i++) { const x = 24 + i * (w - 48) / 90; c.fillRect(x - 1, 0, 2, i % 10 ? (i % 5 ? 14 : 22) : 30); if (i % 10 === 0) { c.font = `700 24px "Liberation Sans", sans-serif`; c.textAlign = "center"; c.fillText(String(i), x, 58); } }
});
const badgeTex = () => canvasTex("b40_tw_badge", 512, 96, (c, w, h) => {
  c.fillStyle = "#C9D2DE"; c.fillRect(0, 0, w, h); c.fillStyle = "#1A2A44"; c.font = `700 62px "Liberation Sans", sans-serif`; c.textAlign = "center"; if ("letterSpacing" in c) c.letterSpacing = "16px"; c.fillText("ELECTRIC", w / 2 + 8, 70);
});
const cartLabelTex = () => canvasTex("b40_tw_cart", 256, 64, (c, w, h) => {
  c.fillStyle = "#2A2E36"; c.fillRect(0, 0, w, h); c.fillStyle = "#AEB8C6"; c.font = `700 26px "Liberation Sans", sans-serif`; c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText("CORRECTABLE FILM", w / 2, h / 2 + 1);
});
const useTwMats = () => useMemo(() => ({
  shell: new THREE.MeshPhysicalMaterial({ color: "#2D5C9E", roughness: 0.36, metalness: 0.05, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
  side: new THREE.MeshPhysicalMaterial({ color: "#2A5594", roughness: 0.4, metalness: 0.05, clearcoat: 0.4, clearcoatRoughness: 0.35 }),
  base: std("#1E2633", 0.55, 0.2), black: std("#101318", 0.6, 0.1), rubber: std("#15171B", 0.85, 0), chrome: std("#D6DDE6", 0.15, 0.95),
  plate: std("#234478", 0.55, 0.1), bay: std("#0E1014", 0.75, 0.1),
  key: std("#2A2D34", 0.38, 0.05), keyFn: std("#1F4A86", 0.36, 0.05), stem: std("#0D0F13", 0.6, 0.1),
  legend: new THREE.MeshStandardMaterial({ map: keyAtlas(), roughness: 0.4 }),
  ball: new THREE.MeshStandardMaterial({ map: ballTex(), color: "#DCE2EA", roughness: 0.32, metalness: 0.6 }), carrier: std("#5D6675", 0.45, 0.55),
  ribbonBand: std("#0D0E12", 0.5, 0.1), cart: std("#16181D", 0.45, 0.1), cartLabel: new THREE.MeshStandardMaterial({ map: cartLabelTex(), roughness: 0.5 }),
  cardHolder: new THREE.MeshStandardMaterial({ map: holderTex(), transparent: true, opacity: 0.85, roughness: 0.1, depthWrite: false }),
  scale: new THREE.MeshStandardMaterial({ map: scaleTex(), roughness: 0.25, metalness: 0.7 }), badge: new THREE.MeshStandardMaterial({ map: badgeTex(), roughness: 0.3, metalness: 0.6 }),
  onoff: new THREE.MeshStandardMaterial({ map: onOffTex(), roughness: 0.45 }),
}), []);
const profileGeo = (pts, width, bevel) => {
  const s = new THREE.Shape(); pts.forEach(([z, y], i) => (i ? s.lineTo(-z, y) : s.moveTo(-z, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: width, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 6 });
  g.rotateY(Math.PI / 2); g.translate(-width / 2, 0, 0); return toCreasedNormals(g, 0.6);
};
const Keys = ({ M, pressed }) => {
  const unit = useMemo(() => capGeo(CAP.w), []);
  const lg = useMemo(() => { const g = new THREE.PlaneGeometry(0.0098, 0.0098); g.rotateX(-Math.PI / 2); return g; }, []);
  const stemG = useMemo(() => new THREE.BoxGeometry(0.006, CAP.lift + 0.004, 0.006), []);
  const ch = KEYS.filter((k) => !k.fn), fn = KEYS.filter((k) => k.fn);
  const im = useMemo(() => new THREE.InstancedMesh(unit, M.key, ch.length), []);
  const fnMeshes = useMemo(() => fn.map((k) => ({ k, geo: capGeo(k.w) })), []);
  const stems = useMemo(() => new THREE.InstancedMesh(stemG, M.stem, KEYS.length + 2), []);
  const lm = useMemo(() => {
    const m = M.legend.clone();
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = "attribute vec2 aCell;\n" + sh.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\n#ifdef USE_MAP\n vMapUv = vec2((aCell.x + uv.x) / 8.0, 1.0 - (aCell.y + 1.0 - uv.y) / 8.0);\n#endif");
    };
    const mesh = new THREE.InstancedMesh(lg, m, KEYS.length);
    mesh.geometry = lg.clone();
    mesh.geometry.setAttribute("aCell", new THREE.InstancedBufferAttribute(new Float32Array(KEYS.flatMap((k) => [k.cell % 8, Math.floor(k.cell / 8)])), 2));
    mesh.userData.noShadow = true;
    return mesh;
  }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  let ci = 0;
  KEYS.forEach((k, i) => {
    const dn = i === pressed ? 0.0026 : 0;
    // the stem: from under the cap down into the plate
    o.position.set(k.p[0], k.p[1] + (CAP.lift + 0.004) / 2 - 0.003 - dn, k.p[2]); o.rotation.set(0, 0, 0); o.updateMatrix(); stems.setMatrixAt(i, o.matrix);
    keyMatrix(o, k.p, k.tilt, dn); o.updateMatrix();
    if (!k.fn) im.setMatrixAt(ci++, o.matrix);
    keyMatrix(o, k.p, k.tilt, dn, CAP.h / 2 + 0.0005); o.updateMatrix(); lm.setMatrixAt(i, o.matrix);
  });
  // the space bar's two stems
  [-0.05, 0.05].forEach((dx, j) => { o.position.set(SPACE.x + dx, plateY(SPACE.z) + (CAP.lift + 0.004) / 2 - 0.003, SPACE.z); o.rotation.set(0, 0, 0); o.updateMatrix(); stems.setMatrixAt(KEYS.length + j, o.matrix); });
  im.instanceMatrix.needsUpdate = true; lm.instanceMatrix.needsUpdate = true; stems.instanceMatrix.needsUpdate = true;
  const spaceG = useMemo(() => capGeo(SPACE.w), []);
  const om = useMemo(() => new THREE.Object3D(), []);
  return (
    <>
      <primitive object={stems} /><primitive object={im} /><primitive object={lm} />
      {fnMeshes.map(({ k, geo }, j) => { const i = KEYS.indexOf(k); keyMatrix(om, k.p, k.tilt, i === pressed ? 0.0026 : 0); return <mesh key={j} geometry={geo} material={M.keyFn} position={om.position.toArray()} rotation={[om.rotation.x, 0, 0]} />; })}
      {(() => { keyMatrix(om, [SPACE.x, plateY(SPACE.z), SPACE.z], SPACE.tilt); return <mesh geometry={spaceG} material={M.key} position={om.position.toArray()} rotation={[om.rotation.x, 0, 0]} />; })()}
    </>
  );
};
/** the page in the machine: its visible part rises from the print line; `st` the schedule state at this frame */
const Page = ({ st, x0 }) => {
  const P = analysePage();
  const mat = useMemo(() => {
    const map = P.tex.clone(), blank = P.blank.clone();
    const m = new THREE.MeshStandardMaterial({ map, roughness: 0.82, side: THREE.DoubleSide });
    m.userData.u = { uBlank: { value: blank }, uRowTop: { value: 0 }, uRowBot: { value: 0 }, uCar: { value: 0 } };
    m.userData.blank = blank;
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, m.userData.u);
      sh.fragmentShader = "uniform sampler2D uBlank; uniform float uRowTop, uRowBot, uCar;\n" + sh.fragmentShader.replace("#include <map_fragment>", `
        #ifdef USE_MAP
          vec4 tA = texture2D(map, vMapUv); vec4 tB = texture2D(uBlank, vMapUv);
          float pv = 1.0 - vMapUv.y;
          float typed = max(step(pv, uRowTop), step(uRowTop, pv) * step(pv, uRowBot) * step(vMapUv.x, uCar));
          diffuseColor *= mix(tB, tA, typed);
        #endif`);
    };
    return m;
  }, []);
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(LETTER.w, 1); g.translate(0, 0.5, 0); return g; }, []);
  const line = st.line / P.h;   // the print line, in page-from-top
  const b = P.bands[st.band];
  mat.userData.u.uRowTop.value = (b.y0 - 2) / P.h; mat.userData.u.uRowBot.value = (b.y1 + 3) / P.h; mat.userData.u.uCar.value = (st.cr ? b.segs[b.segs.length - 1].x1 + 60 : st.car) / P.w;
  [mat.map, mat.userData.blank].forEach((t) => { t.repeat.set(1, line); t.offset.set(0, 1 - line); });
  // the wrap round the platen below the print line (blank paper)
  const wrap = useMemo(() => {
    const pos = [], nor = [], uv = [], idx = [], n = 10, R = TW.platenR + 0.0007;
    for (let i = 0; i <= n; i++) { const a = 0.22 - (i / n) * 1.6, z = TW.platenZ + R * Math.cos(a), y = TW.platenY + R * Math.sin(a); [-LETTER.w / 2, LETTER.w / 2].forEach((x, j) => { pos.push(x, y, z); nor.push(0, Math.sin(a), Math.cos(a)); uv.push(j, i / n); }); }
    for (let i = 0; i < n; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
  }, []);
  const wm = useMemo(() => std("#F1ECDD", 0.85, 0, { side: THREE.DoubleSide }), []);
  return (
    <group position={[x0, 0, 0]}>
      <mesh geometry={geo} material={mat} position={[0, TW.lineY, TW.paperZ]} rotation-x={-TW.lean} scale={[1, line * LETTER.h, 1]} />
      <mesh geometry={wrap} material={wm} />
    </group>
  );
};
/** sheet x (typewriter-local) of a page px column */
export const PAGE_X0 = 0.0;
export const pageColX = (px) => PAGE_X0 + (px / analysePage().w - 0.5) * LETTER.w;
/** a point on the visible page: page px (x, y from the top) → typewriter-local, given the print line px */
export const pagePt = (px, py, linePx, lift = 0.001) => {
  const P = analysePage(), up = (linePx - py) / P.h * LETTER.h;
  return [pageColX(px), TW.lineY + up * Math.cos(TW.lean), TW.paperZ - up * Math.sin(TW.lean) + lift];
};
export const Typewriter = ({ st, position, ry = 0 }) => {
  const M = useTwMats();
  const P = analysePage();
  const tub = useMemo(() => profileGeo(TUB, TUB_W, 0.003), []);
  const side = useMemo(() => profileGeo(SIDE, SIDE_X[1] - SIDE_X[0], 0.008), []);
  // the element: over the character being typed (st.elem); on a carriage return it slides home. Each character: the ball TURNS and TILTS
  // to its glyph (phase 0 → STRIKE), then STRIKES back through the ribbon onto the paper (STRIKE → 1) as its key goes down.
  const carPx = st.cr ? (st.car + (st.toCar - st.car) * st.ret) : (st.typing ? st.elem : st.car + P.adv * 0.5);
  const ex = pageColX(carPx);
  const h = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const id = st.typing ? st.band * 97 + (st.seg ?? 0) * 31 + st.ch : 0;
  const turn = st.typing ? smoother(st.ph / STRIKE) : 1;
  const rotY = (h(id - 1) * (1 - turn) + h(id) * turn) * Math.PI * 2, rotX = ((h(id * 3 - 3) * (1 - turn) + h(id * 3) * turn) - 0.5) * 0.5;
  const strike = st.typing && st.ph >= STRIKE ? 0.0024 * Math.sin(Math.PI * (st.ph - STRIKE) / (1 - STRIKE)) : 0;
  const lift = st.typing ? 0.003 * Math.sin(Math.PI * Math.min(1, st.ph / 0.9)) : 0;   // the ribbon guide rises to the print line for the strike
  const pressed = st.typing && st.ph > 0.05 && st.ph < 0.8 ? keyIndexOf("ETAOINSHRDLUCMWFGYPBVKJXQZ".charAt(Math.floor(h(id * 7) * 26))) : -1;
  const plateLen = Math.hypot(PLATE.z0 - PLATE.z1, PLATE.y1 - PLATE.y0);
  const rib = (a, b, k) => {   // a strip of ribbon from a to b (7 mm tall, 0.6 mm thick)
    const o = new THREE.Object3D(); o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.lookAt(b[0], b[1], b[2]);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    return <mesh key={k} material={M.ribbonBand} position={o.position.toArray()} quaternion={o.quaternion.toArray()}><boxGeometry args={[0.0006, 0.006, L]} /></mesh>;
  };
  const guideY = TW.lineY - 0.003 + lift, guideZ = TW.paperZ + 0.0017;
  return (
    <group position={position} rotation-y={ry}>
      {/* the base pan and the four rubber feet */}
      <mesh material={M.base} position={[0, 0.015, -0.004]}><boxGeometry args={[0.47, 0.018, 0.4]} /></mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} material={M.rubber} position={[a * 0.2, 0.003, -0.004 + b * 0.17]}><cylinderGeometry args={[0.014, 0.014, 0.006, 12]} /></mesh>)}
      {/* the body: the centre tub (keyboard well, top cover, carrier bay, rear cover) and the two side covers */}
      <mesh geometry={tub} material={M.shell} />
      {[-1, 1].map((sd) => <mesh key={sd} geometry={side} material={M.side} position={[sd * (SIDE_X[0] + SIDE_X[1]) / 2, 0, 0]} />)}
      {/* the dark floor of the carrier bay (the carrier rail) — 4 mm over the tub's bay floor */}
      <mesh material={M.bay} position={[0, 0.125, -0.036]}><boxGeometry args={[TUB_W - 0.004, 0.002, 0.05]} /></mesh>
      <Rod a={[-0.15, 0.13, -0.05]} b={[0.15, 0.13, -0.05]} r={0.0025} m={M.chrome} />
      {/* the keyboard deck in the well (a solid block down into the tub: no floating edge), the keys above it */}
      <mesh material={M.plate} position={[0, (PLATE.y0 + PLATE.y1) / 2 - 0.01 * Math.cos(PLATE_ANG), (PLATE.z0 + PLATE.z1) / 2 - 0.01 * Math.sin(PLATE_ANG)]} rotation-x={PLATE_ANG}><boxGeometry args={[TUB_W - 0.002, 0.02, plateLen]} /></mesh>
      <Keys M={M} pressed={pressed} />
      {/* the ON/OFF rocker on the right side cover */}
      <group position={[0.19, 0.144, -0.01]}>
        <mesh material={M.black} position={[0, 0.002, 0]}><boxGeometry args={[0.026, 0.004, 0.02]} /></mesh>
        <mesh material={M.key} position={[0, 0.0055, 0]} rotation-x={0.22}><boxGeometry args={[0.02, 0.005, 0.014]} /></mesh>
        <mesh material={M.onoff} position={[0, 0.0005, 0.02]} rotation-x={-Math.PI / 2} userData={{ noShadow: true }}><planeGeometry args={[0.028, 0.014]} /></mesh>
      </group>
      {/* the ELECTRIC badge on the front lip */}
      <mesh material={M.badge} position={[0, 0.022, 0.2158]} userData={{ noShadow: true }}><planeGeometry args={[0.064, 0.01]} /></mesh>
      {/* the platen, its knobs (outside the side covers), the line-space lever */}
      <mesh material={M.rubber} position={[0, TW.platenY, TW.platenZ]} rotation-z={Math.PI / 2}><cylinderGeometry args={[TW.platenR, TW.platenR, 0.47, 32]} /></mesh>
      {[-1, 1].map((sd) => (
        <group key={sd} position={[sd * 0.249, TW.platenY, TW.platenZ]}>
          <mesh material={M.black} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.025, 0.025, 0.024, 36]} /></mesh>
          {Array.from({ length: 30 }, (_, k) => { const a = (k / 30) * Math.PI * 2; return <mesh key={k} material={M.black} position={[0, Math.cos(a) * 0.0252, Math.sin(a) * 0.0252]} rotation-x={a}><boxGeometry args={[0.02, 0.0016, 0.0022]} /></mesh>; })}
          <mesh material={M.black} position={[sd * 0.0125, 0, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.009, 0.012, 0.004, 20]} /></mesh>
        </group>
      ))}
      <Rod a={[-0.2, TW.platenY + 0.012, TW.platenZ + 0.024]} b={[-0.19, TW.platenY + 0.05, TW.platenZ + 0.05]} r={0.0028} m={M.chrome} />
      {/* the paper bail with its two rollers, the paper support behind */}
      <Rod a={[-0.2, TW.lineY + 0.068, TW.paperZ + 0.006]} b={[0.2, TW.lineY + 0.068, TW.paperZ + 0.006]} r={0.0022} m={M.chrome} />
      {[-0.05, 0.05].map((x, i) => <mesh key={i} material={M.rubber} position={[x, TW.lineY + 0.068, TW.paperZ + 0.006]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.0042, 0.0042, 0.012, 14]} /></mesh>)}
      {[-1, 1].map((sd) => <Rod key={sd} a={[sd * 0.2, TW.lineY + 0.068, TW.paperZ + 0.006]} b={[sd * 0.2, TW.platenY, TW.platenZ]} r={0.0026} m={M.chrome} />)}
      <mesh material={M.chrome} position={[0, 0.245, -0.135]} rotation-x={-0.42}><boxGeometry args={[0.3, 0.12, 0.002]} /></mesh>
      {/* the carrier in the bay: the ribbon cartridge on it (in front), the element on its post (behind it, in front of the platen) */}
      <group position={[ex, 0, 0]}>
        <mesh material={M.carrier} position={[0, 0.139, -0.037]} geometry={CARRIER} />
        <mesh material={M.cart} position={[0, 0.158, -0.019]} geometry={CART} />
        <mesh material={M.cartLabel} position={[0, 0.1645, -0.019]} rotation-x={-Math.PI / 2} userData={{ noShadow: true }}><planeGeometry args={[0.044, 0.011]} /></mesh>
        {/* the ribbon: out of the cartridge's rear corners, up through the guide in front of the paper at the print point */}
        {rib([-0.03, 0.157, -0.0285], [-0.02, guideY, guideZ], "l")}
        {rib([0.03, 0.157, -0.0285], [0.02, guideY, guideZ], "r")}
        <mesh material={M.ribbonBand} position={[0, guideY, guideZ]}><boxGeometry args={[0.04, 0.006, 0.0006]} /></mesh>
        {/* the post and the element (the golf ball with its embossed characters, the small clip lever on its top) */}
        <mesh material={M.chrome} position={[0, (0.151 + BALL.y - BALL.r) / 2, BALL.z]}><cylinderGeometry args={[0.0035, 0.0045, BALL.y - BALL.r - 0.151 + 0.002, 14]} /></mesh>
        <group position={[0, BALL.y, BALL.z - strike]} rotation={[rotX, rotY, 0]}>
          <mesh material={M.ball}><sphereGeometry args={[BALL.r, 40, 28]} /></mesh>
          <mesh material={M.black} position={[0, BALL.r - 0.0006, 0]}><cylinderGeometry args={[0.0055, 0.0065, 0.003, 18]} /></mesh>
          <mesh material={M.chrome} position={[0.003, BALL.r + 0.0014, 0]}><boxGeometry args={[0.009, 0.0016, 0.0028]} /></mesh>
        </group>
        {/* the clear card holder either side of the print point (a notch where the element strikes) */}
        {[-1, 1].map((sd) => <mesh key={sd} material={M.cardHolder} position={[sd * 0.021, TW.lineY - 0.007, TW.paperZ + 0.0032]} userData={{ noShadow: true }}><boxGeometry args={[0.022, 0.012, 0.0008]} /></mesh>)}
      </group>
      {/* the margin scale: a chrome strip below the print line with its ruled pica scale */}
      <mesh material={M.scale} position={[0, TW.lineY - 0.0125, TW.paperZ + 0.0045]}><boxGeometry args={[0.34, 0.006, 0.0012]} /></mesh>
      <Page st={st} x0={PAGE_X0} />
    </group>
  );
};

// ── the desk, the lamp and what is on the desk ───────────────────────────────────────────────────────────────────────────────
export const DESK = { w: 1.4, d: 0.76, h: 0.74 };
export const Desk = ({ position, lampOn = 1, children }) => {
  const M = useMemo(() => ({
    top: new THREE.MeshStandardMaterial({ map: deskWoodTex(), roughness: 0.5 }),
    edge: std("#3C2A1C", 0.5, 0), steel: std("#4E5F78", 0.42, 0.55), handle: std("#C9D1DC", 0.2, 0.95), black: std("#14171D", 0.5, 0.2),
    shade: std("#1E4C8E", 0.3, 0.4, { side: THREE.DoubleSide }), shadeIn: new THREE.MeshStandardMaterial({ color: "#FFF2DE", emissive: "#FFD6A0", emissiveIntensity: 0.7, side: THREE.DoubleSide }),
    bulb: new THREE.MeshBasicMaterial({ color: "#FFF1D6" }), paper: std("#F2EEE2", 0.85, 0), ream: std("#E8EEF6", 0.6, 0), mug: std("#E9ECEF", 0.25, 0), coffee: std("#2A1A10", 0.2, 0), pencil: std("#E8B83A", 0.5, 0),
  }), []);
  const H = DESK.h;
  const head = [-0.5, H + 0.43, -0.1], aim = [-0.02, H + 0.12, 0.02];
  const dir = new THREE.Vector3(aim[0] - head[0], aim[1] - head[1], aim[2] - head[2]).normalize();
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir), []);
  const dome = useMemo(() => new THREE.LatheGeometry([[0.02, 0.0], [0.05, -0.01], [0.08, -0.04], [0.095, -0.08], [0.1, -0.1]].map(([r, y]) => new THREE.Vector2(r, y)), 40), []);
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(...aim); return o; }, []);
  return (
    <group position={position}>
      <mesh material={[M.edge, M.edge, M.top, M.edge, M.edge, M.edge]} position={[0, H - 0.016, 0]}><boxGeometry args={[DESK.w, 0.032, DESK.d]} /></mesh>
      {/* the left pedestal (three drawers) and the right leg panel, the modesty panel */}
      <mesh material={M.steel} position={[-DESK.w / 2 + 0.22, (H - 0.032) / 2, 0]}><boxGeometry args={[0.42, H - 0.032, DESK.d - 0.04]} /></mesh>
      {[0.12, 0.34, 0.56].map((y, i) => <group key={i}><mesh material={M.black} position={[-DESK.w / 2 + 0.22, y, DESK.d / 2 - 0.018]}><boxGeometry args={[0.4, 0.004, 0.004]} /></mesh><mesh material={M.handle} position={[-DESK.w / 2 + 0.22, y + 0.1, DESK.d / 2 - 0.012]}><boxGeometry args={[0.12, 0.012, 0.012]} /></mesh></group>)}
      <mesh material={M.steel} position={[DESK.w / 2 - 0.03, (H - 0.032) / 2, 0]}><boxGeometry args={[0.04, H - 0.032, DESK.d - 0.04]} /></mesh>
      <mesh material={M.steel} position={[0.2, 0.45, -DESK.d / 2 + 0.04]}><boxGeometry args={[DESK.w - 0.5, 0.5, 0.02]} /></mesh>
      {/* the dome desk lamp (warm practical, shadow-casting) */}
      <group>
        <mesh material={M.black} position={[-0.5, H + 0.012, -0.24]}><cylinderGeometry args={[0.08, 0.09, 0.024, 28]} /></mesh>
        <Rod a={[-0.5, H + 0.02, -0.24]} b={[-0.52, H + 0.36, -0.2]} r={0.007} m={M.handle} />
        <Rod a={[-0.52, H + 0.36, -0.2]} b={head} r={0.006} m={M.handle} />
        <group position={head} quaternion={q}>
          <mesh geometry={dome} material={M.shade} castShadow />
          <mesh geometry={dome} material={M.shadeIn} scale={[0.96, 1, 0.96]} userData={{ noShadow: true }} />
          <mesh material={M.bulb} position={[0, -0.035, 0]} userData={{ noShadow: true }}><sphereGeometry args={[0.028, 16, 12]} /></mesh>
        </group>
        <primitive object={tgt} />
        <spotLight position={[head[0] + dir.x * 0.02, head[1] + dir.y * 0.02, head[2] + dir.z * 0.02]} target={tgt} angle={0.72} penumbra={0.8} intensity={4.5 * lampOn} distance={3} decay={2} color="#FFD3A0"
          castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0006} shadow-normalBias={0.004} shadow-camera-near={0.04} shadow-camera-far={2.5} />
        <Glow position={[head[0] + dir.x * 0.08, head[1] + dir.y * 0.08, head[2] + dir.z * 0.08]} size={0.3} color="#FFD9A8" opacity={0.5 * lampOn} />
      </group>
      {/* a ream of paper and a few loose sheets, a mug, pencils */}
      <group position={[0.46, H, -0.12]} rotation-y={0.12}>
        <mesh material={M.ream} position={[0, 0.026, 0]}><boxGeometry args={[LETTER.w + 0.004, 0.052, LETTER.h + 0.004]} /></mesh>
        <mesh material={M.paper} position={[0.01, 0.0525, 0.006]} rotation-y={-0.05}><boxGeometry args={[LETTER.w, 0.0006, LETTER.h]} /></mesh>
      </group>
      <group position={[-0.35, H, 0.12]}>
        <mesh material={M.mug} position={[0, 0.048, 0]}><cylinderGeometry args={[0.042, 0.04, 0.095, 24, 1, true]} /></mesh>
        <mesh material={M.mug} position={[0, 0.002, 0]}><cylinderGeometry args={[0.04, 0.04, 0.004, 24]} /></mesh>
        <mesh material={M.coffee} position={[0, 0.075, 0]} rotation-x={-Math.PI / 2}><circleGeometry args={[0.039, 24]} /></mesh>
        <mesh material={M.mug} position={[-0.05, 0.05, 0]} rotation-y={Math.PI / 2}><torusGeometry args={[0.024, 0.006, 8, 20, Math.PI]} /></mesh>
      </group>
      {[[0.3, 0.2, 0.4], [0.34, 0.24, 0.3]].map(([x, z, r], i) => <mesh key={i} material={M.pencil} position={[x, H + 0.0038, z]} rotation={[0, r, Math.PI / 2]}><cylinderGeometry args={[0.0038, 0.0038, 0.17, 6]} /></mesh>)}
      {children}
      <ShadeLayer build={(s) => {
        s.floor("rect", [0, 0.003, 0], DESK.w + 0.06, DESK.d + 0.06, 0, 0.5);
        s.floor("rect", [0.02, H + 0.001, -0.01], 0.5, 0.44, 0, 0.45);   // under the typewriter
        s.floor("rect", [0.46, H + 0.001, -0.12], 0.26, 0.32, 0.12, 0.4);
        s.floor("blob", [-0.35, H + 0.001, 0.12], 0.12, 0.12, 0, 0.45);
        s.floor("blob", [-0.5, H + 0.001, -0.24], 0.22, 0.22, 0, 0.5);
      }} />
    </group>
  );
};
