// @ts-nocheck
// ★ V41 builder D (rev 1) — MOULDING HELPERS for the hourglass's brass ornament and the hall's panelled wall.
//   rframe(W, H, profile, {cap})   a mitred rectangular moulding (a "rectangular lathe"): each profile point [d, h] is a rectangle inset d from the
//                                  outer W × H edge, standing h proud (+z). Consecutive rings are joined; the four sides meet in true mitres.
//                                  cap: close the last ring with a flat face (a raised/fielded panel). Planar UVs over W × H.
//   runX(profile, len)             a straight moulding along x (a cornice, a rail, a skirting): profile points [z, y] (z out of the wall, y up),
//                                  extruded over len, ends capped. Planar-ish UVs (u along x, v along the profile).
//   perim(a, r, n)                 n evenly spaced points round a rounded square (half-size a, corner radius r): [x, z, nx, nz].
//   lobes(geo, list)               merge one unit geometry placed by a list of THREE.Matrix4 (static ornament: one draw call).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const rframe = (W, H, prof, { cap = false } = {}) => {
  const pos = [], uv = [], idx = [];
  const corner = (d) => [[-W / 2 + d, -H / 2 + d], [W / 2 - d, -H / 2 + d], [W / 2 - d, H / 2 - d], [-W / 2 + d, H / 2 - d]];
  const put = (x, y, z) => { pos.push(x, y, z); uv.push(x / W + 0.5, y / H + 0.5); return pos.length / 3 - 1; };
  for (let s = 0; s < 4; s++) {
    const base = pos.length / 3;
    for (const [d, h] of prof) { const c = corner(d), A = c[s], B = c[(s + 1) % 4]; put(A[0], A[1], h); put(B[0], B[1], h); }
    for (let i = 0; i < prof.length - 1; i++) { const a0 = base + i * 2, b0 = a0 + 1, a1 = a0 + 2, b1 = a0 + 3; idx.push(a0, b0, b1, a0, b1, a1); }
  }
  // the sides are smoothed along the profile; split into its own geometry so the mitres stay sharp
  let g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  if (cap) {
    const [d, h] = prof[prof.length - 1], c = corner(d);
    const cg = new THREE.BufferGeometry(), p = [], u = [];
    for (const [x, y] of c) { p.push(x, y, h); u.push(x / W + 0.5, y / H + 0.5); }
    cg.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); cg.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); cg.setIndex([0, 1, 2, 0, 2, 3]);
    cg.computeVertexNormals();
    g = mergeGeometries([g.toNonIndexed(), cg.toNonIndexed()]);
    // keep the smooth normals of the sides (toNonIndexed carries them over)
  }
  return g;
};

export const runX = (prof, len) => {
  // prof: [[z, y], …] going round the section from the wall at the bottom, out and up, back to the wall at the top
  const pos = [], uv = [], idx = [];
  let acc = 0; const vs = [0]; for (let i = 1; i < prof.length; i++) { acc += Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]); vs.push(acc); }
  for (let i = 0; i < prof.length; i++) { const [z, y] = prof[i]; pos.push(-len / 2, y, z, len / 2, y, z); uv.push(0, vs[i] / acc, len, vs[i] / acc); }
  for (let i = 0; i < prof.length - 1; i++) { const a = i * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, c, d, a, d, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};

export const perim = (a, r, n, phase = 0) => {
  const L = 4 * (2 * a - 2 * r) + 2 * Math.PI * r, s = 2 * a - 2 * r, q = (Math.PI / 2) * r, out = [];
  for (let i = 0; i < n; i++) {
    let t = (((i + phase) / n) * L) % L;
    // start at the front side's middle (z = +a), run toward +x
    let x = 0, z = 0, nx = 0, nz = 1;
    // side k: k = 0 front (+z), 1 right (+x), 2 back, 3 left; we start halfway along the front
    t = (t + s / 2) % L;
    for (let k = 0; k < 4; k++) {
      const ang = -k * Math.PI / 2;   // rotate the front side's frame
      const rot = (px, pz) => [px * Math.cos(ang) - pz * Math.sin(ang), px * Math.sin(ang) + pz * Math.cos(ang)];
      if (t <= s) { const [px, pz] = rot(-a + r + t, a); const [qx, qz] = rot(0, 1); x = px; z = pz; nx = qx; nz = qz; break; }
      t -= s;
      if (t <= q) { const th = t / r; const cx = a - r, cz = a - r; const [px, pz] = rot(cx + Math.sin(th) * r, cz + Math.cos(th) * r); const [qx, qz] = rot(Math.sin(th), Math.cos(th)); x = px; z = pz; nx = qx; nz = qz; break; }
      t -= q;
    }
    out.push([x, z, nx, nz]);
  }
  return out;
};

export const lobes = (geo, mats) => mergeGeometries(mats.map((m) => { const g = geo.clone(); g.applyMatrix4(m); return g; }));
/** a placement matrix: at (x, y, z), its local +z turned to the outward normal (nx, nz), then a roll about that normal, then a scale */
export const place = (x, y, z, nx, nz, sx, sy, sz, roll = 0) => {
  const m = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.atan2(nx, nz), 0));
  const qr = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), roll);
  q.multiply(qr);
  return m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
};
