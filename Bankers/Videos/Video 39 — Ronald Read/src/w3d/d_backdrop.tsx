// @ts-nocheck
// ★ V39 builder D — BRATTLEBORO BEHIND THE PAVILION (Timur 2026-11-29, 1:05: "make the background behind the building of the Ronald Read
//   hospital building more detailed … a background of some like a city or something else"). Brattleboro is a small New England town on
//   hills over the Connecticut River, not a city, so the view behind the new wing is, in depth:
//   · the REST OF THE HOSPITAL CAMPUS right behind it (12–30 m): two older brick wings (5 and 6 storeys: window grids, stone belt courses,
//     cornices, rooftop plant, snow on the roofs), a two-level parking structure with its lamp posts;
//   · the TOWN CLIMBING THE HILLSIDE (40–110 m): a rising snowy slope with streets of clapboard and brick buildings (gable roofs under
//     snow, chimneys), two white church steeples (tower, belfry, spire), streetlights, bare maples and dark conifers;
//   · the WOODED RIDGE above it (110–170 m): a dark line of conifers and bare crowns against the sky.
//   It is a MATTE IN 3-D: every surface is pre-lit (key from the upper left, as the street's) and pre-fogged toward the film's fog blue
//   by its distance from the pavilion's final camera, with its own gentle curve, so the layers separate in depth and the far ones sink
//   into the Bankers-blue haze (rules 3/4: no world edge, no flat empty horizon). Lit windows are small warm practicals that carry further
//   through the haze than the walls (rule 4: warm only in small lights). Cheap: two merged meshes (walls/roofs/trees; window lights),
//   MeshBasic, fog off (the fog is baked), no shadows (it is far beyond the key's shadow box), built once, nothing per frame.
//   Local metres of the street set (d_bratt): the wing's back wall is at z ≈ −23; everything here sits at z ≤ −27.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd, FOG } from "./kit";

// the reference point the haze is measured from (the pavilion's final square-on camera, station-local)
const REF = new THREE.Vector3(-35.4, 17.6, 14.7);
const FOGC = new THREE.Color(FOG.color);
// the haze the matte sinks into: near the street it is the fog's navy, far up the hill it is the sky's low blue behind it (aerial perspective:
// each layer lighter and bluer than the one in front, never a flat dark cut-out against the sky)
const HAZE_NEAR = FOGC.clone(), HAZE_FAR = new THREE.Color("#244F8A");
const hazeCol = (d) => HAZE_NEAR.clone().lerp(HAZE_FAR, Math.max(0, Math.min(1, (d - 40) / 110)));
const hazeWall = (d) => 1 - Math.exp(-Math.pow(d * 0.0145, 2));   // ≈ 0.29 at 40 m, 0.65 at 70 m, 0.85 at 95 m, 0.99 at 150 m
const hazeLight = (d) => 1 - Math.exp(-Math.pow(d * 0.0105, 2));  // lights carry further: ≈ 0.16 at 40 m, 0.59 at 90 m
const KEY = new THREE.Vector3(-0.5, 0.75, 0.45).normalize();
const AMB = new THREE.Color("#8FA6CC");   // the blue-hour sky light: everything leans blue

class Matte {
  constructor() { this.p = []; this.c = []; this.lp = []; this.lc = []; }
  // a quad (4 corners, counter-clockwise seen from its front), base colour, lit by the key + the blue sky, hazed by distance
  quad(a, b, c, d, col, light = false) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), C = new THREE.Vector3(...c), D = new THREE.Vector3(...d);
    const n = new THREE.Vector3().subVectors(B, A).cross(new THREE.Vector3().subVectors(D, A)).normalize();
    const mid = A.clone().add(B).add(C).add(D).multiplyScalar(0.25);
    const dist = mid.distanceTo(REF);
    const base = new THREE.Color(col);
    let out;
    if (light) out = base.clone().multiplyScalar(0.82).lerp(hazeCol(dist), hazeLight(dist));
    else {
      const k = Math.max(0, n.dot(KEY)), up = Math.max(0, n.y);
      const shade = 0.32 + 0.55 * k + 0.18 * up;
      out = new THREE.Color(base.r * AMB.r * shade * 1.25, base.g * AMB.g * shade * 1.25, base.b * AMB.b * shade * 1.25).lerp(hazeCol(dist), hazeWall(dist));
    }
    const P = light ? this.lp : this.p, Cc = light ? this.lc : this.c;
    for (const v of [A, B, C, A, C, D]) { P.push(v.x, v.y, v.z); Cc.push(out.r, out.g, out.b); }
  }
  // an axis-aligned box (ry rotates it about its centre), all six faces (bottom skipped)
  box(cx, cy, cz, w, h, d, col, ry = 0, top = null) {
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const T = (x, y, z) => [cx + x * cs + z * sn, cy + y, cz - x * sn + z * cs];
    const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2, z0 = -d / 2, z1 = d / 2;
    this.quad(T(x0, y0, z1), T(x1, y0, z1), T(x1, y1, z1), T(x0, y1, z1), col);   // front (+z)
    this.quad(T(x1, y0, z0), T(x0, y0, z0), T(x0, y1, z0), T(x1, y1, z0), col);   // back
    this.quad(T(x0, y0, z0), T(x0, y0, z1), T(x0, y1, z1), T(x0, y1, z0), col);   // left (-x)
    this.quad(T(x1, y0, z1), T(x1, y0, z0), T(x1, y1, z0), T(x1, y1, z1), col);   // right
    this.quad(T(x0, y1, z1), T(x1, y1, z1), T(x1, y1, z0), T(x0, y1, z0), top ?? col);   // top
  }
  // a gable roof along x over a box footprint (ridge height rh), snow on both slopes, gable ends in the wall colour
  gable(cx, yb, cz, w, d, rh, wall, roof, ry = 0) {
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const T = (x, y, z) => [cx + x * cs + z * sn, yb + y, cz - x * sn + z * cs];
    const x0 = -w / 2 - 0.25, x1 = w / 2 + 0.25, z0 = -d / 2 - 0.3, z1 = d / 2 + 0.3;
    this.quad(T(x0, 0, z1), T(x1, 0, z1), T(x1, rh, 0), T(x0, rh, 0), roof);   // front slope
    this.quad(T(x1, 0, z0), T(x0, 0, z0), T(x0, rh, 0), T(x1, rh, 0), roof);   // back slope
    const g0 = [T(-w / 2, 0, d / 2), T(-w / 2, 0, -d / 2), T(-w / 2, rh, 0)], g1 = [T(w / 2, 0, -d / 2), T(w / 2, 0, d / 2), T(w / 2, rh, 0)];
    for (const g of [g0, g1]) this.quad(g[0], g[1], g[2], g[2], wall);
  }
  // a window light (a small warm or cool rectangle on a +z facing wall, a hair proud of it)
  win(x, y, z, w, h, col) { this.quad([x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z], col, true); }
  cone(cx, yb, cz, r, h, col, seg = 7) {
    for (let k = 0; k < seg; k++) {
      const a0 = (k / seg) * Math.PI * 2, a1 = ((k + 1) / seg) * Math.PI * 2;
      this.quad([cx + Math.cos(a0) * r, yb, cz + Math.sin(a0) * r], [cx, yb + h, cz], [cx, yb + h, cz], [cx + Math.cos(a1) * r, yb, cz + Math.sin(a1) * r], col);
    }
  }
  build() {
    const mk = (p, c) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); g.computeBoundingSphere(); return g; };
    const grp = new THREE.Group();
    const m1 = new THREE.Mesh(mk(this.p, this.c), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }));
    const m2 = new THREE.Mesh(mk(this.lp, this.lc), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, toneMapped: false }));
    for (const m of [m1, m2]) { m.userData.noShadow = true; m.castShadow = false; m.receiveShadow = false; }
    m2.renderOrder = 1;
    grp.add(m1, m2);
    return grp;
  }
}

// the hillside: ground height behind the campus (rises from the river terrace at z −40 to the ridge at z −150)
export const hill = (x, z) => {
  const u = Math.max(0, Math.min(1, (-z - 44) / 72));
  return 3 + 60 * Math.pow(u, 1.1) + 4 * Math.sin(x * 0.045 + 1.3) * u + 2.5 * Math.sin(x * 0.11) * u;
};
const WARM = ["#E8B884", "#E0A870", "#F0CFA4"], COOL = "#9FB9DE", DARKWIN = "#1A2C48";
const pick = (a, r) => a[Math.floor(r * a.length) % a.length];

// an older brick hospital wing: a box with stone belt courses, a cornice, rows of windows (some lit), a rooftop plant box under snow
const brickWing = (M, cx, cz, w, d, floors, seed, col = "#7A4434") => {
  const fh = 3.4, H = floors * fh + 0.8;
  M.box(cx, H / 2, cz, w, H, d, col, 0, "#DCE6F2");
  for (let f = 1; f <= floors; f++) M.box(cx, f * fh + 0.4, cz + d / 2 + 0.06, w + 0.2, 0.22, 0.12, "#B9B3A6");   // stone belt courses
  M.box(cx, H + 0.2, cz, w + 0.6, 0.4, d + 0.6, "#C9C3B6", 0, "#E6EDF6");                                         // the cornice, snow on top
  M.box(cx + w * 0.18, H + 1.4, cz - d * 0.15, w * 0.3, 2.0, d * 0.35, "#5E6672", 0, "#E2EAF4");                  // rooftop plant
  const nx = Math.floor(w / 2.4);
  for (let f = 0; f < floors; f++) for (let k = 0; k < nx; k++) {
    const x = cx - w / 2 + (k + 0.5) * (w / nx), y = f * fh + 2.0, r = rnd(seed * 31 + f * 13 + k);
    M.box(x, y, cz + d / 2 + 0.02, 1.25, 1.75, 0.06, "#C9C3B6");   // the stone surround
    M.win(x, y, cz + d / 2 + 0.07, 0.95, 1.45, r < 0.18 ? pick(WARM, r * 9) : r < 0.55 ? COOL : DARKWIN);
  }
};
// a town house on the slope: clapboard or brick, gable roof under snow, a chimney, 2–6 windows, often lit
const house = (M, x, z, seed) => {
  const y0 = hill(x, z), front = rnd(seed + 9) < 0.6;   // New England: mostly gable-front houses, some side-gabled
  const w = front ? 5.5 + rnd(seed) * 2.5 : 8 + rnd(seed) * 4, d = front ? 8 + rnd(seed + 1) * 3 : 6 + rnd(seed + 1) * 2;
  const floors = 2 + (rnd(seed + 2) < 0.25 ? 1 : 0), H = floors * 2.9;
  const clap = rnd(seed + 3) < 0.7, wall = clap ? pick(["#C9D1DA", "#B8C4D0", "#D6D2C6", "#A8B8CA", "#C4B9A8"], rnd(seed + 4)) : pick(["#7A4434", "#6C3C30"], rnd(seed + 4));
  const ry = (rnd(seed + 5) - 0.5) * 0.2;
  M.box(x, y0 + H / 2 - 1, z, w, H + 2, d, wall, ry);
  const rh = front ? w * 0.42 : 2.4 + rnd(seed + 6);
  if (front) M.gable(x, y0 + H - 1, z, d, w, rh, wall, "#E4ECF6", ry + Math.PI / 2);   // ridge running back: the gable faces the street
  else M.gable(x, y0 + H - 1, z, w, d, rh, wall, "#E4ECF6", ry);
  M.box(x + w * 0.2, y0 + H + rh * 0.6, z - d * 0.2, 0.55, rh * 0.9 + 1, 0.55, "#5A3A30", ry, "#E8EEF6");
  const nk = front ? 2 : 3;
  for (let f = 0; f < floors; f++) for (let k = 0; k < nk; k++) {
    const r = rnd(seed * 7 + f * 3 + k);
    if (r < 0.35) continue;
    M.win(x - w / 2 + (k + 0.5) * (w / nk), y0 + f * 2.9 + 0.5, z + d / 2 + 0.06, 0.75, 1.15, r < 0.62 ? pick(WARM, r * 7) : DARKWIN);
  }
  if (front) M.win(x, y0 + floors * 2.9 + rh * 0.35 - 1, z + d / 2 + 0.06, 0.55, 0.8, rnd(seed + 12) < 0.4 ? WARM[0] : DARKWIN);   // the attic window in the gable
};
// a white New England church: nave with its gable, a square tower, a belfry with louvres, an octagonal spire
const church = (M, x, z, s, seed) => {
  const y0 = hill(x, z), W = "#E6EAF0";
  M.box(x, y0 + 4.5 * s, z - 6 * s, 10 * s, 9 * s, 16 * s, W);
  M.gable(x, y0 + 9 * s, z - 6 * s, 10 * s, 16 * s, 4.5 * s, W, "#DCE4EE", Math.PI / 2);
  M.box(x, y0 + 8 * s, z + 3 * s, 4.4 * s, 16 * s, 4.4 * s, W);                     // the tower
  M.box(x, y0 + 18 * s, z + 3 * s, 3.6 * s, 4 * s, 3.6 * s, W);                     // the belfry
  for (const dx of [-0.9, 0.9]) M.win(x + dx * s, y0 + 18 * s, z + 3 * s + 1.82 * s, 0.9 * s, 2.4 * s, "#3A5478");   // its louvred openings
  M.box(x, y0 + 20.3 * s, z + 3 * s, 4.0 * s, 0.6 * s, 4.0 * s, "#D2D8E0");
  M.cone(x, y0 + 20.6 * s, z + 3 * s, 2.0 * s, 11 * s, "#EEF2F6", 8);              // the spire
  M.win(x, y0 + 12 * s, z + 3 * s + 2.22 * s, 1.6 * s, 1.6 * s, "#FFE6BE");        // the clock face, lit
  for (let k = 0; k < 4; k++) M.win(x - 5.06 * s, y0 + 4.5 * s, z - 12 * s + k * 3.6 * s, 0.1, 3 * s, "#FFD49A");
};
const conifer = (M, x, z, h, seed) => {
  const y0 = hill(x, z), r = h * 0.26;
  M.box(x, y0 + h * 0.08, z, 0.3, h * 0.16, 0.3, "#2A2420");
  const tiers = 7;
  for (let k = 0; k < tiers; k++) {
    const u = k / tiers, rr = r * (1 - u * 0.78) * (0.85 + rnd(seed * 7 + k) * 0.3);
    const yb = y0 + h * (0.1 + u * 0.8), th = h * 0.2;
    // a drooping skirt with a ragged rim: 9 boughs whose tips hang lower than the gaps between them
    const seg = 9;
    for (let q = 0; q < seg; q++) {
      const a0 = (q / seg) * 6.283 + rnd(seed + k * 9 + q) * 0.3, a1 = ((q + 1) / seg) * 6.283 + rnd(seed + k * 9 + q + 1) * 0.3;
      const am = (a0 + a1) / 2, tip = rr * (1.05 + rnd(seed + q * 3 + k) * 0.25);
      const top = [x, yb + th, z];
      const p0 = [x + Math.cos(a0) * rr * 0.8, yb + th * 0.12, z + Math.sin(a0) * rr * 0.8], pm = [x + Math.cos(am) * tip, yb - th * 0.08, z + Math.sin(am) * tip], p1 = [x + Math.cos(a1) * rr * 0.8, yb + th * 0.12, z + Math.sin(a1) * rr * 0.8];
      const col = pick(["#22403A", "#1E3A34", "#27463E", "#2B4A40"], rnd(seed + k * 5 + q));
      M.quad(p0, pm, top, top, col); M.quad(pm, p1, top, top, col);
      if (rnd(seed + k * 11 + q) < 0.6) M.quad([p0[0], p0[1] + th * 0.35, p0[2]], [pm[0], pm[1] + th * 0.3, pm[2]], [(pm[0] + x) / 2, yb + th * 0.62, (pm[2] + z) / 2], [(p0[0] + x) / 2, yb + th * 0.66, (p0[2] + z) / 2], "#DDE6F0");   // snow on the bough
    }
  }
};
const bareTree = (M, x, z, h, seed) => {
  const y0 = hill(x, z);
  M.box(x, y0 + h * 0.25, z, 0.35, h * 0.5, 0.35, "#3E3832");
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * 6.28 + rnd(seed + k), len = h * (0.35 + rnd(seed + k + 9) * 0.15), b = [x + Math.cos(a) * len * 0.6, y0 + h * 0.45 + len * 0.8, z + Math.sin(a) * len * 0.6];
    const s = [x, y0 + h * 0.45, z], dx = b[0] - s[0], dz = b[2] - s[2], L = Math.hypot(dx, dz) || 1, px = -dz / L * 0.12, pz = dx / L * 0.12;
    M.quad([s[0] - px, s[1], s[2] - pz], [s[0] + px, s[1], s[2] + pz], [b[0] + px * 0.3, b[1], b[2] + pz * 0.3], [b[0] - px * 0.3, b[1], b[2] - pz * 0.3], "#4A433C");
  }
};

const build = () => {
  const M = new Matte();
  // ── 1. the hospital campus behind the wing ──
  brickWing(M, -44, -33, 26, 12, 7, 11);
  brickWing(M, -22, -36, 20, 14, 5, 23, "#6E3E30");
  brickWing(M, -64, -38, 16, 12, 4, 37, "#80503E");
  // the parking structure: two decks on columns, its edge rails, lamp posts with warm heads
  for (const yy of [3.2, 6.4]) M.box(-6, yy, -34, 22, 0.45, 16, "#8E98A6", 0, "#DCE6F0");
  for (let k = 0; k < 6; k++) M.box(-16 + k * 4, 3.2, -26.5, 0.5, 6.4, 0.5, "#7E8896");
  M.box(-6, 7.2, -26.2, 22, 1.0, 0.25, "#9AA4B2");
  for (let k = 0; k < 4; k++) { M.box(-14 + k * 5.5, 8.8, -30, 0.18, 4.2, 0.18, "#3A4250"); M.win(-14 + k * 5.5, 11.0, -29.88, 0.9, 0.35, "#FFE0B0"); }
  for (let k = 0; k < 9; k++) M.win(-16 + k * 2.5, 2.0, -25.9, 1.4, 0.25, k % 3 ? "#CFE0F8" : "#FFD9A6");   // the lit underside of the deck
  // ── 2. the town climbing the hillside ──
  // the slope itself: a terrain sheet of snow, darker where the woods are, x −150 … 110, z −30 … −170
  const NX = 26, NZ = 16, X0 = -150, X1 = 110, Z0 = -30, Z1 = -175;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
    const xa = X0 + (X1 - X0) * (i / NX), xb = X0 + (X1 - X0) * ((i + 1) / NX), za = Z0 + (Z1 - Z0) * (j / NZ), zb = Z0 + (Z1 - Z0) * ((j + 1) / NZ);
    const woods = j > 11 || rnd(i * 7 + j * 13) < 0.18;
    M.quad([xa, hill(xa, za), za], [xb, hill(xb, za), za], [xb, hill(xb, zb), zb], [xa, hill(xa, zb), zb], woods ? "#4E6070" : "#D6E0EC");
  }
  // streets of houses up the slope (terraces), denser low down
  let sd = 100;
  for (let row = 0; row < 8; row++) {
    const z = -50 - row * 8.5 + (row % 2) * 3, n = 13 - Math.floor(row / 2);
    for (let k = 0; k < n; k++) {
      const x = -125 + k * (230 / n) + (rnd(sd) - 0.5) * 6;
      if (z > -60 && x > -75 && x < 12) { sd++; continue; }   // the campus sits there (low rows only)
      house(M, x, z, sd++);
    }
  }
  // the streets' lamps (warm points along each terrace)
  for (let row = 0; row < 8; row++) for (let k = 0; k < 14; k++) {
    const x = -120 + k * 17 + (row % 2) * 8, z = -50 - row * 8.5 + 4;
    if (z > -60 && x > -75 && x < 12) continue;
    M.win(x, hill(x, z) + 4.2, z, 0.7, 0.7, "#FFCE8A");
  }
  // two white steeples (Brattleboro's skyline is its churches)
  church(M, -47, -62, 0.95, 5);
  church(M, -21, -92, 1.05, 9);
  // trees through the town and the wooded ridge above it
  for (let k = 0; k < 90; k++) {
    const x = -150 + rnd(k * 3) * 260, z = -52 - rnd(k * 3 + 1) * 62;
    if (z > -60 && x > -75 && x < 12) continue;
    (rnd(k * 3 + 2) < 0.55 ? conifer : bareTree)(M, x, z, 7 + rnd(k) * 6, k);
  }
  for (let k = 0; k < 160; k++) {   // the ridge: a dense line of tall conifers and bare crowns
    const x = -160 + (k / 160) * 290 + (rnd(k + 500) - 0.5) * 3, z = -118 - rnd(k + 600) * 30;
    (rnd(k + 700) < 0.7 ? conifer : bareTree)(M, x, z, 12 + rnd(k + 800) * 8, k + 900);
  }
  return M.build();
};
/** the view behind the Ronald Read Pavilion (mount it in the pavilion's Scene, station-local) */
export const Backdrop = () => {
  const grp = useMemo(build, []);
  return <primitive object={grp} />;
};
