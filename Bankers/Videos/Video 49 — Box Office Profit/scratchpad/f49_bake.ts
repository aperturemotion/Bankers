// @ts-nocheck
// V49 builder F: poses one hand of four approved cast members with the fingertips on a counter (drawing a slip of paper away), sweeps them with
// handcheck, cuts the hand + wrist out of the body mesh, smooths it (Loop, 2 levels) and writes public/f49_hands/hands.{bin,json}.
// Local frame of a baked hand: y 0 = the paper's surface, origin under the middle fingertip, the fingers point to +z.
import * as THREE from "three";
import fs from "fs";
import { loadHuman, rotateWorld, aimBone, wpos } from "../src/people/human.js";
import { makeCast } from "../src/people/cast.js";
import { initHands, applyHandPose, solveArm, handQuat, handFrame, shapeOf, closeOnto, digitDistance, tipWorld, setFinger, setThumb, skinned, fitThumb } from "../src/people/hands.js";
import { checkHands } from "../src/people/handcheck.js";
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// key, cast member, side, pitch of the hand ray (deg down), desk height, tex names
export const HANDS = [
  ["clerk", "banker", "R", 9, 1.075, "m014_body_color_navy", "m014_body_normal", "m014_body_specular", "banker"],
  ["left", "secretary", "L", 12, 1.0, "f011_body_color_bluegrey", "f011_body_normal", "f011_body_specular", "secretary"],
  ["right", "elder", "R", 12, 1.02, "m009_body_color", "m009_body_normal", "m009_body_specular", "elder"],
  ["near", "student", "R", 14, 1.02, "m003_body_color_grey", "m003_body_normal", "m003_body_specular", "student"],
];
const FI = { index: 1, middle: 2, ring: 3, pinky: 4 };
function pose(man, H, s, pitch, deskY) {
  const b = man.userData.bones; man.updateMatrixWorld(true);
  const LX = Math.sign(wpos(b.L_UpperArm).x), o = s === "L" ? LX : -LX, other = s === "L" ? "R" : "L", sh = wpos(b[`${s}_UpperArm`]);
  // the other arm hangs relaxed
  { const so = wpos(b[`${other}_UpperArm`]), oo = -o; applyHandPose(H, other, "relaxed"); solveArm(H, other, so.clone().add(V(oo * 0.115, -0.485, 0.03)), handQuat(H, other, V(oo * 0.04, -1, 0.1).normalize(), V(-oo, 0, 0.15).normalize()), so.clone().add(V(oo * 0.3, -0.3, -0.5))); }
  const desk = new THREE.Mesh(new THREE.BoxGeometry(2, 0.04, 2), new THREE.MeshBasicMaterial()); desk.position.set(0, deskY - 0.02, 1.26); desk.updateMatrixWorld(true); const D = shapeOf(desk, { name: "counter" });
  applyHandPose(H, s, "restDesk");
  const p = pitch * Math.PI / 180, ray = V(0, -Math.sin(p), Math.cos(p)), pal = V(-o * 0.10, -Math.cos(p), -Math.sin(p)).normalize();
  const hq = handQuat(H, s, ray, pal), pole = sh.clone().add(V(o * 0.12, -1, -0.12));
  const want = V(sh.x - o * 0.02, deskY, sh.z + 0.45);
  // finger curl: index + middle + ring pads on the paper, the palm held ~40 mm above it
  const P = H.side[s].pose; P.f.index = [16, 26, 17, 1]; P.f.middle = [13, 27, 18, 0]; P.f.ring = [18, 28, 19, 1]; P.f.pinky = [24, 30, 20, 3];
  for (const f of ["index", "middle", "ring", "pinky"]) setFinger(H, s, FI[f], P.f[f], 6);
  P.t = { abd: 24, ang: 34, roll: 16, mcp: 12, ip: 14 }; setThumb(H, s, P.t, 6);
  const w = want.clone().add(V(0, 0.07, -0.16));
  for (let i = 0; i < 14; i++) { solveArm(H, s, w, hq, pole); const t = tipWorld(H, s, 2); w.x += want.x - t.x; w.z += want.z - t.z; w.y -= digitDistance(H, s, "middle", D, "tip") - 0.0008; }
  solveArm(H, s, w, hq, pole);
  // the other fingers: only the knuckle bends until the pad is 0.8 mm over the paper
  const c = {}; for (const f of ["index", "ring", "pinky"]) { const base = P.f[f].slice(); let lo = 0, hi = 58, best = 99; for (let k = 0; k < 16; k++) { const m = (lo + hi) / 2; setFinger(H, s, FI[f], [m, base[1], base[2], base[3]], 6); const d = digitDistance(H, s, f, D, "tip"); best = d; if (d > 0.0008) lo = m; else hi = m; P.f[f] = [m, base[1], base[2], base[3]]; } c[f] = +(best * 1000).toFixed(1) + "@" + P.f[f][0].toFixed(0); }
  const th = fitThumb(H, s, D, { abd: [0, 40], ang: [25, 55], close: false });
  man.updateMatrixWorld(true);
  return { D, c, th, o };
}
// ── Loop subdivision on welded positions, UVs per corner ────────────────────────────────────────────────────────────────────
function loop(P, F, U) {   // P: [Vector3], F: [[a,b,c]], U: [[uv,uv,uv]]
  const ek = (a, b) => (a < b ? a + "_" + b : b + "_" + a), E = new Map(), nb = P.map(() => new Set());
  F.forEach((f, fi) => { for (let k = 0; k < 3; k++) { const a = f[k], b = f[(k + 1) % 3], c = f[(k + 2) % 3], q = ek(a, b); if (!E.has(q)) E.set(q, { a: Math.min(a, b), b: Math.max(a, b), o: [] }); E.get(q).o.push(c); nb[a].add(b); nb[b].add(a); } });
  const bnd = P.map(() => []); for (const e of E.values()) if (e.o.length === 1) { bnd[e.a].push(e.b); bnd[e.b].push(e.a); }
  const Q = P.map((p, i) => { if (bnd[i].length === 2) return p.clone().multiplyScalar(0.75).addScaledVector(P[bnd[i][0]], 0.125).addScaledVector(P[bnd[i][1]], 0.125); if (bnd[i].length) return p.clone(); const n = nb[i].size; if (n < 3) return p.clone(); const be = n === 3 ? 3 / 16 : 3 / (8 * n), r = p.clone().multiplyScalar(1 - n * be); for (const j of nb[i]) r.addScaledVector(P[j], be); return r; });
  for (const e of E.values()) { e.i = Q.length; const m = P[e.a].clone().add(P[e.b]); Q.push(e.o.length === 2 ? m.multiplyScalar(3 / 8).addScaledVector(P[e.o[0]], 1 / 8).addScaledVector(P[e.o[1]], 1 / 8) : m.multiplyScalar(0.5)); }
  const F2 = [], U2 = [], mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  F.forEach((f, fi) => { const [a, b, c] = f, u = U[fi], x = E.get(ek(a, b)).i, y = E.get(ek(b, c)).i, z = E.get(ek(c, a)).i, ux = mid(u[0], u[1]), uy = mid(u[1], u[2]), uz = mid(u[2], u[0]); F2.push([a, x, z], [x, b, y], [z, y, c], [x, y, z]); U2.push([u[0], ux, uz], [ux, u[1], uy], [uz, uy, u[2]], [ux, uy, uz]); });
  return [Q, F2, U2];
}
export const run = async (root, dst) => {
  const C = makeCast(root), J = {}, chunks = []; let off = 0;
  const put = (arr) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), at = off, pad = (4 - (b.length % 4)) % 4; chunks.push(b, Buffer.alloc(pad)); off += b.length + pad; return at; };
  for (const [key, m, s, pitch, deskY, col, nor, spec, dir] of HANDS) {
    const man = await loadHuman(C[m]); man.updateMatrixWorld(true); const H = initHands(man), R = pose(man, H, s, pitch, deskY);
    const r = checkHands(man, { label: key, support: [{ shape: R.D, side: s, digits: [], tips: 3 }], colliders: [R.D] });
    console.log("HANDS", key, r.verdict, r.violations.join(" | "), "contacts", r.contacts.map((q) => q.digit + " " + q.mm).join(", "));
    console.log("   angles", JSON.stringify(r.angles[s].arm), JSON.stringify(r.angles[s].thumb), "fit", JSON.stringify(R.th), JSON.stringify(R.c));
    const b = man.userData.bones, org = tipWorld(H, s, 2); org.y = deskY;
    const W = wpos(b[`${s}_Hand`]).sub(org), El = wpos(b[`${s}_Forearm`]).sub(org), ax = El.clone().sub(W).normalize();
    // the hand's skin: hand and finger triangles + the first 75 mm of the forearm
    const mesh = man.userData.mesh, g = mesh.geometry, n = g.attributes.position.count, hb = new Set([`${s}_Hand`, ...[0, 1, 2, 3, 4].flatMap((f) => ["", "1", "2"].map((q) => `${s}_Finger${f}${q}`))].map((q) => H.idx.get(b[q]))), fa = H.idx.get(b[`${s}_Forearm`]);
    const pos = []; for (let i = 0; i < n; i++) pos.push(skinned(H, i, V(0, 0, 0)).sub(org));
    const ok = (i) => hb.has(H.dom[i]) || (H.dom[i] === fa && pos[i].clone().sub(W).dot(ax) < 0.075);
    const key3 = (p) => [p.x, p.y, p.z].map((x) => Math.round(x * 20000)).join(), weld = new Map(), P = [], F = [], U = [], uvA = g.attributes.uv, ix = g.index, cnt = ix ? ix.count : n;
    for (let e = 0; e < cnt; e += 3) { const t = [0, 1, 2].map((k) => (ix ? ix.getX(e + k) : e + k)); if (!t.every(ok)) continue; const f = t.map((i) => { const q = key3(pos[i]); if (!weld.has(q)) { weld.set(q, P.length); P.push(pos[i].clone()); } return weld.get(q); }); if (new Set(f).size < 3) continue; F.push(f); U.push(t.map((i) => [uvA.getX(i), uvA.getY(i)])); }
    let G = [P, F, U]; const t0 = F.length; G = loop(...G); G = loop(...G);
    // smooth normals on the welded net
    const N = G[0].map(() => V(0, 0, 0)), a1 = V(0, 0, 0), a2 = V(0, 0, 0); for (const f of G[1]) { a1.subVectors(G[0][f[1]], G[0][f[0]]); a2.subVectors(G[0][f[2]], G[0][f[0]]); a1.cross(a2); for (const i of f) N[i].add(a1); } N.forEach((q) => q.normalize());
    let u0 = 9, v0 = 9, u1 = -9, v1 = -9; for (const q of G[2]) for (const [u, v] of q) { u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const pad = 0.004; u0 -= pad; v0 -= pad; u1 += pad; v1 += pad;
    const mp = new Map(), po = [], no = [], uv = [], id = [];
    G[1].forEach((f, fi) => f.forEach((i, k) => { const [u, v] = G[2][fi][k], q = i + "|" + Math.round(u * 1e5) + "|" + Math.round(v * 1e5); let t = mp.get(q); if (t === undefined) { t = po.length / 3; mp.set(q, t); po.push(G[0][i].x, G[0][i].y, G[0][i].z); no.push(N[i].x, N[i].y, N[i].z); uv.push((u - u0) / (u1 - u0), (v - v0) / (v1 - v0)); } id.push(t); }));
    const lo = Math.min(...po.filter((_, i) => i % 3 === 1));
    J[key] = { side: s, wrist: W.toArray(), elbow: El.toArray(), palmar: handFrame(H, s).palmar.toArray(), n: po.length / 3, ni: id.length, pos: put(Float32Array.from(po)), nor: put(Float32Array.from(no)), uv: put(Float32Array.from(uv)), idx: put(Uint32Array.from(id)), crop: [u0, v0, u1, v1], src: [dir, col, nor, spec] };
    console.log("   tris", t0, "→", id.length / 3, "lowest y mm", (lo * 1000).toFixed(2), "wrist", W.toArray().map((x) => x.toFixed(3)).join(), "elbow", El.toArray().map((x) => x.toFixed(3)).join(), "crop", [u0, v0, u1, v1].map((x) => x.toFixed(3)).join());
  }
  fs.writeFileSync(dst + "/hands.bin", Buffer.concat(chunks)); fs.writeFileSync(dst + "/hands.json", JSON.stringify(J)); console.log("bytes", off);
};
