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
import { canvasTex, std, Glow, clamp01, smoother } from "./kit";
import { contractTex, LETTER, MONO } from "./p_props";
import { keyAtlas, KEY_ROWS, deskWoodTex } from "./b_tex";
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

// ── the typewriter ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const TW = { platenY: 0.175, platenZ: -0.085, platenR: 0.022, paperZ: -0.0628, lineY: 0.18, lean: 0.14 };
// the shell's side profile (z, y) — the bevel (12 mm) and the 20 mm base lift sit on top of it: outer surface ≈ profile + 32 mm
const SHELL = [[0.2, 0.0], [0.2, 0.018], [0.185, 0.03], [0.07, 0.074], [0.058, 0.108], [-0.03, 0.108], [-0.038, 0.116], [-0.13, 0.116], [-0.15, 0.138], [-0.19, 0.11], [-0.2, 0.0]];
const KEY = { w: 0.0152, pitch: 0.0192 };
// the keyboard deck: a plane rising from (z .182, y .047) to (z .072, y .09); keys in four staggered rows
const DECK_A = [0.176, 0.05], DECK_B = [0.078, 0.089];
const deckPt = (t, x) => [x, DECK_A[1] + (DECK_B[1] - DECK_A[1]) * t, DECK_A[0] + (DECK_B[0] - DECK_A[0]) * t];
const DECK_ANG = Math.atan2(DECK_B[1] - DECK_A[1], DECK_A[0] - DECK_B[0]);
const KEYS = (() => {
  const out = []; const all = KEY_ROWS.join("");
  KEY_ROWS.forEach((row, r) => {
    const t = 1 - (r + 0.55) / 5.0, x0 = -((row.length - 1) * KEY.pitch) / 2 + (r - 1.5) * 0.004;
    row.split("").forEach((ch, i) => out.push({ ch, cell: all.indexOf(ch), p: deckPt(t, x0 + i * KEY.pitch) }));
  });
  return out;
})();
const keyIndexOf = (ch) => { const c = (ch || "").toUpperCase(); if (c === "%") return KEYS.findIndex((k) => k.ch === "5"); return KEYS.findIndex((k) => k.ch === c); };

const CARRIER = new RoundedBoxGeometry(0.046, 0.026, 0.044, 3, 0.008), CART = new RoundedBoxGeometry(0.072, 0.016, 0.03, 3, 0.006);
// the typing element's surface: rows of embossed characters (a golf ball's 88 glyphs as four latitude bands)
const ballTex = () => canvasTex("b40_tw_ball", 1024, 512, (c, w, h) => {
  c.fillStyle = "#C9D1DB"; c.fillRect(0, 0, w, h);
  const g = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,;:'%$&()-/?!";
  c.font = `700 40px "DejaVu Sans Mono", monospace`; c.textAlign = "center"; c.textBaseline = "middle";
  for (let r = 0; r < 4; r++) for (let i = 0; i < 22; i++) { const x = (i + 0.5) * w / 22, y = 120 + r * 92; c.fillStyle = "rgba(60,70,84,0.85)"; c.fillText(g.charAt((r * 22 + i) % g.length), x + 1.5, y + 1.5); c.fillStyle = "#F2F5F9"; c.fillText(g.charAt((r * 22 + i) % g.length), x, y); }
});
const holderTex = () => canvasTex("b40_tw_holder", 256, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = "rgba(220,232,245,0.35)"; c.fillRect(0, 0, w, h); c.fillStyle = "#101216"; c.fillRect(w / 2 - 1.5, 0, 3, h); c.fillRect(0, 2, w, 2); });
const scaleTex = () => canvasTex("b40_tw_scale", 2048, 64, (c, w, h) => {
  c.fillStyle = "#C9D2DE"; c.fillRect(0, 0, w, h); c.fillStyle = "#1A2230";
  for (let i = 0; i <= 90; i++) { const x = 24 + i * (w - 48) / 90; c.fillRect(x - 1, 0, 2, i % 10 ? (i % 5 ? 14 : 22) : 30); if (i % 10 === 0) { c.font = `700 24px "Liberation Sans", sans-serif`; c.textAlign = "center"; c.fillText(String(i), x, 58); } }
});
const badgeTex = () => canvasTex("b40_tw_badge", 512, 96, (c, w, h) => {
  c.fillStyle = "#C9D2DE"; c.fillRect(0, 0, w, h); c.fillStyle = "#1A2A44"; c.font = `700 62px "Liberation Sans", sans-serif`; c.textAlign = "center"; if ("letterSpacing" in c) c.letterSpacing = "16px"; c.fillText("ELECTRIC", w / 2 + 8, 70);
});
const useTwMats = () => useMemo(() => ({
  shell: new THREE.MeshPhysicalMaterial({ color: "#2D5C9E", roughness: 0.32, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
  base: std("#263142", 0.5, 0.2), black: std("#101318", 0.6, 0.1), rubber: std("#15171B", 0.85, 0), chrome: std("#D6DDE6", 0.15, 0.95),
  key: std("#24272E", 0.32, 0.05), keyDark: std("#1B3F72", 0.32, 0.05), legend: new THREE.MeshStandardMaterial({ map: keyAtlas(), roughness: 0.38 }),
  ball: new THREE.MeshStandardMaterial({ map: ballTex(), color: "#E6EBF2", roughness: 0.22, metalness: 0.85 }), carrier: std("#7F8A99", 0.4, 0.6),
  spool: std("#15171C", 0.6, 0.1), window: new THREE.MeshPhysicalMaterial({ color: "#C9D6E6", transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false }),
  ribbonBand: std("#0D0E12", 0.5, 0.1), cardHolder: new THREE.MeshStandardMaterial({ map: holderTex(), transparent: true, opacity: 0.85, roughness: 0.1, depthWrite: false }),
  scale: new THREE.MeshStandardMaterial({ map: scaleTex(), roughness: 0.25, metalness: 0.7 }), ribbon: std("#1B1D22", 0.5, 0.2), badge: new THREE.MeshStandardMaterial({ map: badgeTex(), roughness: 0.3, metalness: 0.6 }),
  paperBack: std("#EDE7D6", 0.85, 0),
}), []);
const Keys = ({ M, pressed }) => {
  const kg = useMemo(() => new RoundedBoxGeometry(KEY.w, 0.009, KEY.w, 2, 0.003), []);
  const lg = useMemo(() => { const g = new THREE.PlaneGeometry(0.0098, 0.0098); g.rotateX(-Math.PI / 2); return g; }, []);
  const im = useMemo(() => new THREE.InstancedMesh(kg, M.key, KEYS.length), []);
  const lm = useMemo(() => {
    const m = M.legend.clone();
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = "attribute vec2 aCell;\n" + sh.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\n#ifdef USE_MAP\n vMapUv = vec2((aCell.x + uv.x) / 8.0, 1.0 - (aCell.y + 1.0 - uv.y) / 8.0);\n#endif");
    };
    const mesh = new THREE.InstancedMesh(lg, m, KEYS.length);
    mesh.geometry = lg.clone();
    mesh.geometry.setAttribute("aCell", new THREE.InstancedBufferAttribute(new Float32Array(KEYS.flatMap((k) => [k.cell % 8, Math.floor(k.cell / 8)])), 2));
    return mesh;
  }, []);
  const o = useMemo(() => new THREE.Object3D(), []);
  KEYS.forEach((k, i) => {
    const dn = i === pressed ? 0.0028 : 0;
    o.position.set(k.p[0], k.p[1] + 0.0065 - dn * Math.cos(DECK_ANG), k.p[2] - dn * Math.sin(DECK_ANG)); o.rotation.set(-DECK_ANG * 0.6, 0, 0); o.updateMatrix();
    im.setMatrixAt(i, o.matrix);
    o.position.y += 0.0047; o.updateMatrix(); lm.setMatrixAt(i, o.matrix);
  });
  im.instanceMatrix.needsUpdate = true; lm.instanceMatrix.needsUpdate = true;
  return <><primitive object={im} /><primitive object={lm} /></>;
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
  const shell = useMemo(() => {
    const s = new THREE.Shape(); SHELL.forEach(([z, y], i) => (i ? s.lineTo(-z, y) : s.moveTo(-z, y)));
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 4, curveSegments: 6 });
    g.rotateY(Math.PI / 2); g.translate(-0.21, 0, 0); g.computeVertexNormals(); return g;
  }, []);
  // the element: over the character being typed (st.elem); on a carriage return it slides home. Each character: the ball TURNS and TILTS
  // to its glyph (phase 0 → STRIKE), then STRIKES forward through the ribbon onto the paper (STRIKE → 1) as its key goes down.
  const carPx = st.cr ? (st.car + (st.toCar - st.car) * st.ret) : (st.typing ? st.elem : st.car + P.adv * 0.5);
  const ex = pageColX(carPx);
  const h = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const id = st.typing ? st.band * 97 + (st.seg ?? 0) * 31 + st.ch : 0;
  const turn = st.typing ? smoother(st.ph / STRIKE) : 1;
  const rotY = (h(id - 1) * (1 - turn) + h(id) * turn) * Math.PI * 2, rotX = ((h(id * 3 - 3) * (1 - turn) + h(id * 3) * turn) - 0.5) * 0.9;
  const strike = st.typing && st.ph >= STRIKE ? 0.0026 * Math.sin(Math.PI * (st.ph - STRIKE) / (1 - STRIKE)) : 0;
  const lift = st.typing ? 0.003 * Math.sin(Math.PI * Math.min(1, st.ph / 0.9)) : 0;   // the ribbon guide rises to the print line for the strike
  const pressed = st.typing && st.ph > 0.05 && st.ph < 0.8 ? keyIndexOf("ETAOINSHRDLUCMWFGYPBVKJXQZ".charAt(Math.floor(h(id * 7) * 26))) : -1;
  return (
    <group position={position} rotation-y={ry}>
      <mesh material={M.base} position={[0, 0.012, -0.01]}><boxGeometry args={[0.47, 0.024, 0.41]} /></mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} material={M.rubber} position={[a * 0.2, 0.003, -0.01 + b * 0.17]}><cylinderGeometry args={[0.014, 0.014, 0.006, 12]} /></mesh>)}
      <mesh geometry={shell} material={M.shell} position={[0, 0.02, 0]} />
      {/* the seam of the lift-up cover and the dark slot the carrier runs in */}
      <mesh material={M.black} position={[0, 0.1425, 0.004]}><boxGeometry args={[0.4, 0.001, 0.07]} /></mesh>
      <mesh material={M.black} position={[0, 0.1428, -0.031]}><boxGeometry args={[0.36, 0.001, 0.012]} /></mesh>
      {/* the keyboard well (dark) and the keys */}
      <mesh material={M.black} position={[0, (DECK_A[1] + DECK_B[1]) / 2 + 0.02 + 0.001, (DECK_A[0] + DECK_B[0]) / 2]} rotation-x={-DECK_ANG}><boxGeometry args={[0.33, 0.004, 0.115]} /></mesh>
      <group position={[0, 0.02, 0]}>
        <Keys M={M} pressed={pressed} />
        {/* space bar, shift keys, return, tab, the power switch */}
        <mesh material={M.key} position={deckPt(0.02, 0).map((v, i) => v + (i === 1 ? 0.0065 : 0))} rotation-x={-DECK_ANG * 0.6}><boxGeometry args={[0.13, 0.008, 0.014]} /></mesh>
        {[-0.125, 0.125].map((x, i) => <mesh key={i} material={M.keyDark} position={deckPt(0.17, x).map((v, j) => v + (j === 1 ? 0.0065 : 0))} rotation-x={-DECK_ANG * 0.6}><boxGeometry args={[0.03, 0.008, 0.0152]} /></mesh>)}
        <mesh material={M.keyDark} position={deckPt(0.55, 0.135).map((v, j) => v + (j === 1 ? 0.0065 : 0))} rotation-x={-DECK_ANG * 0.6}><boxGeometry args={[0.026, 0.008, 0.0152]} /></mesh>
        <mesh material={M.keyDark} position={deckPt(0.75, -0.14).map((v, j) => v + (j === 1 ? 0.0065 : 0))} rotation-x={-DECK_ANG * 0.6}><boxGeometry args={[0.022, 0.008, 0.0152]} /></mesh>
        <mesh material={M.chrome} position={[0.17, 0.112, 0.06]}><boxGeometry args={[0.03, 0.006, 0.012]} /></mesh>
      </group>
      {/* the ELECTRIC badge on the front lip */}
      <mesh material={M.badge} position={[0, 0.035, 0.2128]}><planeGeometry args={[0.09, 0.014]} /></mesh>
      {/* the platen, its knobs, the line-space lever */}
      <mesh material={M.rubber} position={[0, TW.platenY, TW.platenZ]} rotation-z={Math.PI / 2}><cylinderGeometry args={[TW.platenR, TW.platenR, 0.4, 32]} /></mesh>
      {[-1, 1].map((sd) => (
        <group key={sd} position={[sd * 0.222, TW.platenY, TW.platenZ]}>
          <mesh material={M.black} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.027, 0.027, 0.026, 36]} /></mesh>
          {Array.from({ length: 30 }, (_, k) => { const a = (k / 30) * Math.PI * 2; return <mesh key={k} material={M.black} position={[0, Math.cos(a) * 0.0272, Math.sin(a) * 0.0272]} rotation-x={a}><boxGeometry args={[0.022, 0.0016, 0.0022]} /></mesh>; })}
          <mesh material={M.chrome} position={[sd * 0.0135, 0, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.012, 0.012, 0.002, 20]} /></mesh>
        </group>
      ))}
      <Rod a={[-0.2, TW.platenY + 0.01, TW.platenZ + 0.02]} b={[-0.19, TW.platenY + 0.05, TW.platenZ + 0.045]} r={0.0028} m={M.chrome} />
      {/* the paper bail with its two rollers, the paper support behind */}
      <Rod a={[-0.2, TW.lineY + 0.068, TW.paperZ + 0.006]} b={[0.2, TW.lineY + 0.068, TW.paperZ + 0.006]} r={0.0022} m={M.chrome} />
      {[-0.05, 0.05].map((x, i) => <mesh key={i} material={M.rubber} position={[x, TW.lineY + 0.068, TW.paperZ + 0.006]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.0042, 0.0042, 0.012, 14]} /></mesh>)}
      {[-1, 1].map((sd) => <Rod key={sd} a={[sd * 0.2, TW.lineY + 0.068, TW.paperZ + 0.006]} b={[sd * 0.2, TW.platenY, TW.platenZ]} r={0.0026} m={M.chrome} />)}
      <mesh material={M.chrome} position={[0, 0.245, -0.135]} rotation-x={-0.42}><boxGeometry args={[0.3, 0.12, 0.002]} /></mesh>
      {/* the typing element on its carrier, the ribbon cartridge, the ribbon at the print point */}
      <group position={[ex, 0, 0]}>
        <mesh material={M.carrier} position={[0, 0.146, -0.03]} geometry={CARRIER} />
        {/* the ribbon cartridge: its shell, a clear window over the two ribbon spools, the ribbon running out to the print point */}
        <mesh material={M.ribbon} position={[0, 0.161, -0.012]} geometry={CART} />
        {[-0.018, 0.018].map((x, i) => <mesh key={i} material={M.spool} position={[x, 0.1695, -0.012]}><cylinderGeometry args={[0.011 - i * 0.003, 0.011 - i * 0.003, 0.002, 20]} /></mesh>)}
        <mesh material={M.window} position={[0, 0.1702, -0.012]} rotation-x={-Math.PI / 2} userData={{ noShadow: true }}><planeGeometry args={[0.06, 0.024]} /></mesh>
        <mesh material={M.ribbonBand} position={[0, TW.lineY - 0.003 + lift, TW.paperZ + 0.0017]}><boxGeometry args={[0.04, 0.007, 0.0006]} /></mesh>
        {[-1, 1].map((sd) => <mesh key={sd} material={M.ribbonBand} position={[sd * 0.026, 0.168 + lift * 0.5, -0.04]} rotation-y={sd * 0.9}><boxGeometry args={[0.03, 0.007, 0.0006]} /></mesh>)}
        {/* the tilt/rotate arm and the element (the golf ball with its embossed characters) */}
        <mesh material={M.chrome} position={[0, 0.157, -0.043]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.004, 0.004, 0.012, 12]} /></mesh>
        <group position={[0, 0.172, -0.043 - strike]} rotation={[rotX, rotY, 0]}>
          <mesh material={M.ball}><sphereGeometry args={[0.0155, 40, 28]} /></mesh>
          <mesh material={M.chrome} position={[0, 0.0158, 0]}><cylinderGeometry args={[0.007, 0.009, 0.004, 20]} /></mesh>
        </group>
        {/* the card holder either side of the print point (clear plastic with a black index line) */}
        <mesh material={M.cardHolder} position={[0, TW.lineY - 0.007, TW.paperZ + 0.0032]} userData={{ noShadow: true }}><boxGeometry args={[0.05, 0.012, 0.0008]} /></mesh>
      </group>
      {/* the margin scale: a chrome strip below the print line with its ruled pica scale */}
      <mesh material={M.scale} position={[0, TW.lineY - 0.012, TW.paperZ + 0.0045]}><boxGeometry args={[0.34, 0.006, 0.0012]} /></mesh>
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
