// @ts-nocheck
// ★ V39 builder A — THE JANITOR'S TRASH CAN, rebuilt (Timur, 2026-11-29: "make the trash can on the hook scene a lot more detailed, and a
//   lot more realistic … the bag that's put on it, make it more realistic looking").
//   A commercial round utility container (20 gal class, grey HDPE) in the bin's own frame (origin = the bottom centre, y up; BIN's size):
//   · binShell: ONE revolved moulding — a skid foot ring wider than the wall, a moulded hoop rib above it, the tapered wall with four
//     VENTING CHANNELS recessed down it (each flanked by two raised moulded ribs, rounded ends), a reinforcing band under the rim, and a
//     thick ROLLED rim lip with its underside; inside, the plain wall and the floor. Real angular detail = a per-vertex displacement of
//     the revolved grid (160 segments), so the channels and ribs ARE the moulding (no boxes stuck on). Its UVs run u = angle, v = height,
//     for the wear map (a_tex shellTex).
//   · binHandles: the two moulded handles under the rim (θ = ±90°: the one at +90° faces the hook's camera), each a revolved C-section —
//     the outer grip skin, a bottom lip and a real GRIP RECESS behind it (the cavity ceiling under the rim) — whose offset from the wall
//     rounds off to nothing at both ends, so it grows out of the wall with no cap. Vertex colours darken the recess.
//   · binLiner: the black polyethylene BAG as one deformed sheet (built once): it lines the wall, comes up over the rolled rim (5 mm
//     clear of it) and hangs down the outside 8–12 cm with an UNEVEN hem; a few big soft drapes where the slack gathers (bulging out,
//     the hem sagging under them), taut over the rim between them, lifted clear over the two handles; one corner beside the camera-side
//     handle is GATHERED (its sheet pinches toward a point, creases radiating from it) and tied off in a knot with two ears (binKnot).
//     No stripes, no regular sine: the folds are a handful of seeded Gaussian ridges plus a fine value-noise crumple.
import * as THREE from "three";
import { rnd } from "./kit";

const TAU = Math.PI * 2;
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const wrapA = (a) => { let d = a % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
// smooth 2-D value noise (seeded hash), fbm of 3 octaves, in [-1, 1]
const hash2 = (i, j, s) => rnd(i * 157 + j * 311 + s * 71) * 2 - 1;
const vnoise = (x, y, s = 0) => {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(i, j, s), b = hash2(i + 1, j, s), c = hash2(i, j + 1, s), d = hash2(i + 1, j + 1, s);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
};
const fbm = (x, y, s = 0) => vnoise(x, y, s) * 0.55 + vnoise(x * 2.1, y * 2.1, s + 7) * 0.3 + vnoise(x * 4.3, y * 4.3, s + 13) * 0.15;

/** a revolved grid with the Lathe winding (x = sin φ · r, z = cos φ · r); pts = [{r, y, k}], disp(phi, p, j) → radial offset (m);
 *  phi0/phiLen for a partial revolve; colour(phi, p, j) → [r,g,b] optional. Normals averaged across the seam of a full revolve. */
export const revolve = (pts, seg, disp = null, phi0 = 0, phiLen = TAU, colour = null, uvFn = null) => {
  const n = pts.length, P = [], U = [], C = [], I = [];
  for (let i = 0; i <= seg; i++) {
    const phi = phi0 + (i / seg) * phiLen, s = Math.sin(phi), c = Math.cos(phi);
    for (let j = 0; j < n; j++) {
      const p = pts[j], r = Math.max(1e-4, p.r + (disp ? disp(phi, p, j, i / seg) : 0));
      P.push(s * r, p.y, c * r);
      U.push(...(uvFn ? uvFn(phi, p, j) : [i / seg, j / (n - 1)]));
      if (colour) C.push(...colour(phi, p, j, i / seg));
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < n - 1; j++) {
    const a = i * n + j, b = (i + 1) * n + j, c = (i + 1) * n + j + 1, d = i * n + j + 1;
    I.push(a, b, d, c, d, b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
  if (colour) g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  g.setIndex(I); g.computeVertexNormals();
  if (phiLen >= TAU - 1e-6) {   // weld the seam's normals
    const N = g.attributes.normal;
    for (let j = 0; j < n; j++) { const a = j, b = seg * n + j; const x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); }
  }
  return g;
};

// ── the container ─────────────────────────────────────────────────────────────────────────────────────────────────────
export const binDims = (BIN) => {
  const { h, rTop, rBot } = BIN;
  const Rw = (y) => rBot + (rTop - rBot) * Math.max(0, Math.min(1, y / h));   // the outer wall's radius at height y
  return { h, rTop, rBot, Rw, RIM_OUT: rTop + 0.03, RIM_TOP: h + 0.004, RIM_UNDER: h - 0.042 };
};
export const CHANNELS = [0, 1, 2, 3].map((k) => Math.PI / 4 + (k * Math.PI) / 2);   // between the handles, 45° off the camera's side
export const HANDLES = [Math.PI / 2, (3 * Math.PI) / 2];

export const binShellGeo = (BIN) => {
  const D = binDims(BIN), { h, rTop, rBot, Rw } = D;
  const pts = [];
  const add = (r, y, k = "x") => pts.push({ r, y, k });
  // underside → skid foot ring (a little wider than the wall) → step in
  add(0.0001, 0.004); add(rBot - 0.05, 0.004); add(rBot - 0.02, 0.0); add(rBot + 0.004, 0.0); add(rBot + 0.011, 0.004);
  add(rBot + 0.013, 0.014); add(rBot + 0.013, 0.026); add(rBot + 0.009, 0.032); add(Rw(0.036), 0.036);
  // the wall (outer), with a moulded hoop rib at 0.062–0.082 and the reinforcing band under the rim
  for (let y = 0.044; y <= h - 0.05; y += 0.012) {
    let r = Rw(y);
    r += 0.006 * sstep(0.056, 0.064, y) * (1 - sstep(0.08, 0.088, y));
    r += 0.0045 * sstep(h - 0.095, h - 0.088, y) * (1 - sstep(h - 0.062, h - 0.055, y));
    add(r, y, "w");
  }
  add(Rw(h - 0.046), h - 0.046);
  // the rolled rim: out along its underside, round the roll, over the top, the inner lip
  add(rTop + 0.006, h - 0.043); add(rTop + 0.019, h - 0.042); add(rTop + 0.027, h - 0.035); add(rTop + 0.0305, h - 0.022);
  add(rTop + 0.029, h - 0.009); add(rTop + 0.021, h + 0.002); add(rTop + 0.008, h + 0.0045); add(rTop - 0.004, h + 0.002);
  add(rTop - 0.009, h - 0.008); add(rTop - 0.01, h - 0.022);
  // the inner wall down, the floor
  for (let y = h - 0.04; y >= 0.04; y -= 0.02) add(Rw(y) - 0.009, y, "n");
  add(rBot - 0.009, 0.026); add(rBot - 0.022, 0.014); add(0.0001, 0.012);
  // the venting channels (recessed 11 mm, rounded ends) and the two raised ribs flanking each; a low pad behind each handle
  const disp = (phi, p) => {
    if (p.k !== "w" && p.k !== "n") return 0;
    const y = p.y, R = Rw(y);
    let d = 0;
    const yk = sstep(0.1, 0.135, y) * (1 - sstep(h - 0.13, h - 0.1, y));       // the channel's length, rounded at both ends
    for (const c of CHANNELS) {
      const s = Math.abs(wrapA(phi - c)) * R;                                  // arc distance from the channel's centre line
      if (s < 0.03) d -= 0.014 * Math.pow(0.5 + 0.5 * Math.cos((Math.PI * s) / 0.03), 0.6) * yk;   // (the moulding: the inner wall follows)
      if (p.k === "n") continue;
      const rb = Math.max(0, 1 - Math.abs(s - 0.042) / 0.011);                 // the flanking ribs (run the full wall)
      d += 0.008 * rb * rb * (3 - 2 * rb) * sstep(0.06, 0.09, y) * (1 - sstep(h - 0.1, h - 0.088, y));
    }
    if (p.k === "n") return d;
    for (const c of HANDLES) { const s = Math.abs(wrapA(phi - c)) * R; d += 0.003 * (1 - sstep(0.05, 0.08, s)) * sstep(h - 0.16, h - 0.13, y); }
    return d;
  };
  return revolve(pts, 160, disp, 0, TAU, null, (phi, p) => [phi / TAU, Math.max(0, Math.min(1, p.y / (h + 0.01)))]);
};

/** the two moulded handles: a C-section revolved over 0.62 rad; its offset from the wall rounds to zero at both ends */
export const binHandlesGeo = (BIN) => {
  const D = binDims(BIN), { h, rTop, Rw } = D;
  const W = 0.62;
  // (offset from the wall, y, recess?) — out under the rim, down the grip skin, the bottom lip, up the recess, the recess ceiling
  const prof = [[0.0, h - 0.044, 0], [0.024, h - 0.044, 0], [0.036, h - 0.052, 0], [0.04, h - 0.068, 0], [0.04, h - 0.097, 0], [0.036, h - 0.108, 0],
    [0.028, h - 0.112, 0], [0.022, h - 0.106, 1], [0.021, h - 0.09, 1], [0.019, h - 0.074, 1], [0.012, h - 0.071, 1], [0.0035, h - 0.071, 1], [0.0, h - 0.074, 1]];
  const pts = prof.map(([o, y, k]) => ({ r: Rw(y), y, o, k }));
  const parts = HANDLES.map((c) => revolve(pts, 28, (phi, p, j, t) => p.o * Math.pow(Math.sin(Math.PI * t), 0.35) + 0.0012, c - W / 2, W,
    (phi, p, j, t) => { const v = p.k ? 0.42 : 1; return [v, v, v]; }));
  return mergeGeos(parts);
};
export const mergeGeos = (geos) => {
  const P = [], N = [], U = [], C = [], I = []; let base = 0;
  for (const g of geos) {
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, c = g.attributes.color;
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); U.push(u.getX(i), u.getY(i)); C.push(...(c ? [c.getX(i), c.getY(i), c.getZ(i)] : [1, 1, 1])); }
    for (let i = 0; i < g.index.count; i++) I.push(base + g.index.getX(i)); base += p.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
};

// ── the bag ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const KNOT = { phi: Math.PI / 2 + 0.5 };   // the gathered corner, just beside the camera-side handle
const DRAPES = [[0.25, 0.3, 1.0], [1.25, 0.26, 0.8], [2.25, 0.34, 1.15], [3.05, 0.22, 0.7], [3.95, 0.3, 0.95], [5.4, 0.28, 0.9]];   // [phi, width, strength]
const hangAt = (phi) => {
  // 8–12 cm, uneven; deeper under each drape, short where it is lifted over a handle, long at the gathered corner
  let hg = 0.108 + 0.014 * fbm(phi * 1.3, 0.5, 3) + 0.008 * fbm(phi * 3.7, 2.5, 5);
  for (const [c, w, a] of DRAPES) hg += 0.022 * a * Math.exp(-Math.pow(wrapA(phi - c) / w, 2));
  for (const c of HANDLES) hg -= 0.04 * Math.exp(-Math.pow(wrapA(phi - c) / 0.2, 2));
  hg += 0.012 * Math.exp(-Math.pow(wrapA(phi - KNOT.phi) / 0.26, 2));
  return Math.max(0.03, hg);
};
export const binLinerGeo = (BIN) => {
  const D = binDims(BIN), { h, rTop, rBot, Rw } = D;
  const pts = [];
  const add = (r, y, k, t = 0) => pts.push({ r, y, k, t });
  // inside: the bottom, up the inner wall (a little loose), over the rolled rim (≥ 5 mm clear), then the outside hang (t 0 → 1 to the hem)
  add(0.0001, 0.026, "b"); add(rBot - 0.03, 0.027, "b"); add(rBot - 0.016, 0.034, "i");
  for (let y = 0.06; y <= h - 0.05; y += 0.04) add(Rw(y) - 0.0135, y, "i");
  // ★ rev (coordinator 2026-11-29: the top read as a fat glossy tyre): the film over the lip is THIN and CONFORMS to the rolled rim
  //   (2.5 mm off the moulding's own section: the inner lip, the flat top, the roll, its underside), with a fold where it turns in
  add(rTop - 0.0135, h - 0.034, "f"); add(rTop - 0.0125, h - 0.022, "f"); add(rTop - 0.0118, h - 0.009, "r");
  add(rTop - 0.0085, h - 0.0005, "r"); add(rTop - 0.004, h + 0.0045, "r"); add(rTop + 0.002, h + 0.0068, "r"); add(rTop + 0.008, h + 0.007, "r");
  add(rTop + 0.0145, h + 0.0062, "r"); add(rTop + 0.021, h + 0.0045, "r"); add(rTop + 0.0265, h + 0.0005, "r"); add(rTop + 0.0305, h - 0.0065, "r");
  add(rTop + 0.0325, h - 0.0145, "r"); add(rTop + 0.033, h - 0.022, "r"); add(rTop + 0.0315, h - 0.0295, "r"); add(rTop + 0.0285, h - 0.0365, "r");
  add(rTop + 0.0245, h - 0.0425, "r");
  for (let k = 0; k <= 14; k++) add(0, 0, "o", k / 14);   // the hang: placed per angle below
  const n = pts.length, seg = 520;
  // the section's outward normal at each point on the lip (to lift creases and air pockets OFF the moulding, never into it)
  const RC = [rTop + 0.01, h - 0.02];
  const nrm = pts.map((p, j) => {
    const a = pts[Math.max(0, j - 1)], b = pts[Math.min(n - 1, j + 1)];
    let nr = b.y - a.y, ny = -(b.r - a.r); const l = Math.hypot(nr, ny) || 1; nr /= l; ny /= l;
    if (nr * (p.r - RC[0]) + ny * (p.y - RC[1]) < 0) { nr = -nr; ny = -ny; }
    return [nr, ny];
  });
  // the lip's creases: short ridges running ACROSS the lip (each a few mm wide, its own angle, a slight skew), seeded
  const LIP = Array.from({ length: 150 }, (_, m) => ({ c: rnd(m * 23 + 501) * TAU, w: 0.004 + rnd(m * 23 + 503) * 0.01, a: (0.0006 + rnd(m * 23 + 507) * 0.0016) * (rnd(m * 23 + 509) < 0.7 ? 1 : -0.5),
    j0: Math.floor(rnd(m * 23 + 511) * 8), len: 4 + Math.floor(rnd(m * 23 + 513) * 9), sk: (rnd(m * 23 + 517) - 0.5) * 0.02 }));
  // the loose stretches between the handles: small air pockets where the film stands off the lip
  const POCKETS = [[0.05, 0.12, 1], [0.55, 0.08, 0.7], [2.7, 0.14, 1.1], [3.4, 0.09, 0.8], [4.35, 0.1, 0.9], [5.75, 0.12, 1]];
  const rIdx = pts.map((p, j) => j).filter((j) => pts[j].k === "r"), r0j = rIdx[0];
  const P = [], U = [], I = [];
  for (let i = 0; i <= seg; i++) {
    const phi0 = (i / seg) * TAU;
    const hg = hangAt(phi0);
    for (let j = 0; j < n; j++) {
      const p = pts[j];
      let r = p.r, y = p.y, phi = phi0;
      if (p.k === "o") {
        const t = p.t;
        y = h - 0.047 - t * (hg - 0.047);
        // pulled in tight under the roll, then falling and flaring a little toward the hem
        r = rTop + 0.0225 + 0.006 * Math.sin(Math.min(1, t * 2) * Math.PI / 2) + 0.006 * t * t;
        // lifted clear over each handle (its skin reaches the wall + 4 cm)
        for (const c of HANDLES) { const G = Math.exp(-Math.pow(wrapA(phi0 - c) / 0.42, 2)); r += 0.021 * G + 0.012 * G * Math.min(1, t * 3); }
        // the big soft drapes: the slack bulges out (and a shallow valley beside each)
        for (const [c, w, a] of DRAPES) {
          const u = wrapA(phi0 - c) / w;
          r += a * (0.009 * Math.exp(-u * u) - 0.004 * Math.exp(-Math.pow((Math.abs(u) - 1.4) / 0.5, 2))) * Math.pow(t, 0.8);
        }
        // the gathered corner: the sheet pinches toward the knot as it falls (angles pulled in), creases radiating from it
        const dk = wrapA(phi0 - KNOT.phi), g = Math.exp(-Math.pow(dk / 0.55, 2)) * Math.pow(t, 1.4);
        phi = phi0 - dk * 0.5 * g;
        r += 0.012 * g;
        for (let m = 0; m < 9; m++) {
          const cm = KNOT.phi + (rnd(m * 13 + 2) - 0.5) * 1.1, wm = 0.025 + rnd(m * 13 + 5) * 0.03, am = (rnd(m * 13 + 7) < 0.5 ? -1 : 1) * (0.003 + rnd(m * 13 + 9) * 0.004);
          r += am * Math.exp(-Math.pow(wrapA(phi0 - cm) / wm, 2)) * Math.min(1, t * 2.5) * Math.exp(-Math.pow(dk / 0.7, 2));
        }
        // creases all round: the sheet pulled over the roll breaks into narrow folds running down from the rim (seeded ridges, sharper
        // and deeper toward the hem, bunched inside each drape), and the fine crumple of thin polyethylene
        for (let m = 0; m < 34; m++) {
          const cm = rnd(m * 17 + 101) * TAU, wm = 0.012 + rnd(m * 17 + 103) * 0.03, am = (rnd(m * 17 + 107) < 0.5 ? -1 : 1) * (0.002 + rnd(m * 17 + 109) * 0.0045);
          const t0 = rnd(m * 17 + 113) * 0.35;   // where the crease starts below the roll
          r += am * Math.exp(-Math.pow(wrapA(phi0 - cm - 0.06 * t) / wm, 2)) * sstep(t0, t0 + 0.25, t);
        }
        r += 0.003 * fbm(phi0 * 22, t * 9, 11) * Math.min(1, t * 4) + 0.0015 * fbm(phi0 * 55, t * 20, 37) * t;
        y += 0.004 * fbm(phi0 * 6, t * 3, 17) * t;
      } else if (p.k === "i") {
        // inside: a few soft vertical folds where the loose bag stands off the wall, fading toward the bottom
        let d = 0;
        for (const [c, w, a] of DRAPES) d -= 0.006 * a * Math.exp(-Math.pow(wrapA(phi0 - c - 0.2) / (w * 0.6), 2));
        d += 0.0015 * fbm(phi0 * 8, p.y * 12, 23);
        r += d * Math.min(1, p.y / 0.25);
      } else if (p.k === "r" || p.k === "f") {
        // over the lip: stretch creases across it, a fine crinkle, air pockets in the loose stretches; all along the section's normal
        const q = j - r0j;
        let d = 0.0004 + 0.0006 * (0.5 + 0.5 * fbm(phi0 * 70, q * 0.6, 29)) + 0.00045 * fbm(phi0 * 160, q * 1.7, 31);
        for (const L of LIP) {
          if (q < L.j0 || q > L.j0 + L.len) continue;
          const e = Math.sin(Math.PI * (q - L.j0) / L.len);
          d += L.a * e * Math.exp(-Math.pow(wrapA(phi0 - L.c - L.sk * (q - L.j0)) / L.w, 2));
        }
        for (const [c, w, a] of POCKETS) d += 0.0045 * a * Math.exp(-Math.pow(wrapA(phi0 - c) / w, 2)) * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, (q - 2) / 12))), 1.5) * (0.75 + 0.25 * fbm(phi0 * 30, q, 41));
        if (p.k === "f") {   // where the film turns in over the inner lip: a loose fold, bunched and uneven
          d = 0.002 + 0.0025 * (0.5 + 0.5 * fbm(phi0 * 14, 3, 43)) + 0.0012 * fbm(phi0 * 60, 5, 47);
          y -= 0.004 * (0.5 + 0.5 * fbm(phi0 * 9, 1, 53));
        }
        const [nr, ny] = nrm[j];
        r += nr * d; y += ny * d;
      }
      P.push(Math.sin(phi) * r, y, Math.cos(phi) * r);
      U.push(phi0 / TAU, j / (n - 1));
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, b = (i + 1) * n + j, c = (i + 1) * n + j + 1, d = i * n + j + 1; I.push(a, b, d, c, d, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I); g.computeVertexNormals();
  return g;
};
/** the knot at the gathered corner: a lumpy twisted ball of bag with two ears and the twisted neck up into the gather */
export const binKnotGeo = (BIN) => {
  const { h, rTop } = binDims(BIN);
  const y0 = h - hangAt(KNOT.phi), r0 = rTop + 0.05;   // the gathered point at the hem
  const at = (dr, dy, dphi = 0) => { const phi = KNOT.phi + dphi, r = r0 + dr; return [Math.sin(phi) * r, y0 + dy, Math.cos(phi) * r]; };
  const lump = (c, sx, sy, sz, seed, rot = 0) => {
    const g = new THREE.SphereGeometry(1, 20, 14), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.18 * fbm(x * 2.2 + seed, y * 2.2 + z, seed) + 0.06 * Math.sin(Math.atan2(z, x) * 5 + y * 3 + seed);
      p.setXYZ(i, x * sx * k, y * sy * k, z * sz * k);
    }
    g.rotateZ(rot); g.rotateY(KNOT.phi); g.translate(...c); g.computeVertexNormals(); return g;   // local z = the radial direction
  };
  const neck = (() => {   // a twisted, tapering neck from the gather down into the knot
    const pts = [], N = 8;
    for (let k = 0; k <= N; k++) { const t = k / N; pts.push(new THREE.Vector3(...at(0.004 * t, 0.014 - 0.036 * t))); }
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.014, 10, false), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const a = Math.atan2(z, x); p.setXYZ(i, x + 0.0012 * Math.sin(a * 4 + y * 160), y, z + 0.0012 * Math.cos(a * 4 + y * 160)); }
    g.computeVertexNormals(); return g;
  })();
  const parts = [
    neck,
    lump(at(0.006, -0.03), 0.028, 0.024, 0.026, 3.1),
    lump(at(0.01, -0.036, 0.07), 0.018, 0.015, 0.016, 5.7),
    // the two ears (the bag's tied corners), flattened and drooping
    lump(at(0.014, -0.006, -0.075), 0.013, 0.04, 0.006, 8.3, 0.75),
    lump(at(0.014, -0.01, 0.085), 0.012, 0.034, 0.0055, 11.9, -0.8)
  ];
  return mergeGeos(parts);
};
