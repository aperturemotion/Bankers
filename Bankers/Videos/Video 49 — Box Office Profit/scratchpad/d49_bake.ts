// @ts-nocheck
// V49 builder D, offline: poses the approved cast for the effects stage (performer on wires, crew) and the rooftop (two workers), sweeps
// the hands (handcheck.js) and bakes static / multi-key figures into public/d49_people/figures.{bin,json}. Run: node scratchpad/d49_bake_run.mjs
import * as THREE from "three";
import fs from "fs";
import { loadHuman, rotateWorld, aimBone, wpos } from "../src/people/human.js";
import { makeCast } from "../src/people/cast.js";
import { initHands, applyHandPose, solveArm, handQuat, socket, closeOnto, fitThumb, shapeOf, digitDistance } from "../src/people/hands.js";
import { checkHands } from "../src/people/handcheck.js";
const V = (x, y, z) => new THREE.Vector3(x, y, z), X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
const sm = (t) => t * t * (3 - 2 * t), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const reset = (man, H) => { const b = man.userData.bones; for (const [bn, q] of H.bindLocal) bn.quaternion.copy(q); man.position.set(0, 0, 0); man.rotation.set(0, 0, 0); man.updateMatrixWorld(true); return b; };

// ── the performer: launch (t = 0) → flight (t = 1); arms and legs are aimed, o = the side's sign ───────────────────────────────
//   [out, up, forward] per limb
const PERF = {
  spine: [[9, 6, 4], [-5, -7, -6]], twist: [[0, 0], [9, 12]], lean: [[0], [-7]], head: [[-22, 0], [-24, -16]],
  L_thigh: [[0.16, -0.80, 0.52], [0.52, -0.52, 0.62]], L_calf: [[0.05, -0.80, -0.55], [0.10, -0.94, -0.36]], L_foot: [[0.15, -0.55, 0.8], [0.16, -0.92, 0.42]],
  R_thigh: [[0.12, -0.92, 0.30], [0.16, -0.97, -0.20]], R_calf: [[0.04, -0.86, -0.46], [0.10, -0.93, -0.40]], R_foot: [[0.12, -0.60, 0.75], [0.10, -0.99, 0.10]],
  // wrist from the shoulder [out, up, forward], hand ray, palm, elbow pole
  L_w: [[0.30, -0.40, -0.10], [0.47, -0.22, -0.13]], L_ray: [[0.30, -0.90, 0.05], [0.86, -0.46, -0.10]], L_palm: [[-0.55, -0.10, -0.75], [-0.20, -0.60, -0.70]], L_pole: [[0.35, -0.2, -0.6], [0.2, 0.1, -0.7]],
  R_w: [[0.26, -0.42, -0.06], [0.24, 0.475, 0.10]], R_ray: [[0.25, -0.92, 0.10], [0.24, 0.95, 0.16]], R_palm: [[-0.6, -0.1, -0.7], [-0.62, 0.05, 0.72]], R_pole: [[0.35, -0.2, -0.6], [0.7, -0.1, -0.35]],
};
const perfPose = (man, H, t) => {
  const b = reset(man, H), LX = Math.sign(wpos(b.L_UpperArm).x), o = (s) => (s === "L" ? LX : -LX), g = (k) => mix(PERF[k][0], PERF[k][1], sm(t)), at = (k, s) => { const a = g(k); return V(o(s) * a[0], a[1], a[2]); };
  // the arms leave their sides early and arrive late, so the limbs do not all move together
  const sp = g("spine"), tw = g("twist"), hd = g("head");
  rotateWorld(b.Spine, X, sp[0]); rotateWorld(b.Spine1, X, sp[1]); rotateWorld(b.Spine2, X, sp[2]); rotateWorld(b.Spine1, Y, LX * tw[0]); rotateWorld(b.Spine2, Y, LX * tw[1]); rotateWorld(b.Spine, Z, LX * g("lean")[0]);
  rotateWorld(b.Neck, X, hd[0] * 0.45); rotateWorld(b.Head, X, hd[0] * 0.55); rotateWorld(b.Head, Y, LX * hd[1]); man.updateMatrixWorld(true);
  for (const s of ["L", "R"]) { aimBone(b[`${s}_Thigh`], b[`${s}_Calf`], at(`${s}_thigh`, s)); aimBone(b[`${s}_Calf`], b[`${s}_Foot`], at(`${s}_calf`, s)); aimBone(b[`${s}_Foot`], b[`${s}_Toe0`], at(`${s}_foot`, s)); }
  // the shoulder girdle lifts with the reaching arm
  rotateWorld(b.R_Clavicle, Z, -LX * -14 * sm(t)); man.updateMatrixWorld(true);
  for (const s of ["L", "R"]) { applyHandPose(H, s, "relaxed"); const S = wpos(b[`${s}_UpperArm`]), ray = at(`${s}_ray`, s).normalize(), p = at(`${s}_palm`, s); p.addScaledVector(ray, -p.dot(ray)).normalize();
    solveArm(H, s, S.clone().add(at(`${s}_w`, s)), handQuat(H, s, ray, p), S.clone().add(at(`${s}_pole`, s))); }
  // origin = the pelvis
  man.updateMatrixWorld(true); const pv = wpos(b.Pelvis); man.position.sub(pv); man.updateMatrixWorld(true); return null;
};
const stand = (man, H, seed, { up = 0, turn = 0, lean = 1 } = {}) => {
  const b = reset(man, H), LX = Math.sign(wpos(b.L_UpperArm).x), o = (s) => (s === "L" ? LX : -LX);
  for (const s of ["L", "R"]) { const free = (s === "L") === (seed % 2 === 0); aimBone(b[`${s}_Thigh`], b[`${s}_Calf`], V(o(s) * (free ? 0.10 : 0.05), -1, free ? 0.07 : 0)); aimBone(b[`${s}_Calf`], b[`${s}_Foot`], V(o(s) * 0.03, -1, free ? -0.08 : -0.03)); aimBone(b[`${s}_Foot`], b[`${s}_Toe0`], V(o(s) * 0.25, -0.3, 1)); }
  rotateWorld(b.Spine1, X, -lean); rotateWorld(b.Spine2, X, -lean * 2); rotateWorld(b.Neck, X, -up * 0.45); rotateWorld(b.Head, X, -up * 0.55); rotateWorld(b.Head, Y, turn); man.updateMatrixWorld(true);
  const ank = Math.min(wpos(b.L_Foot).y, wpos(b.R_Foot).y), hx = (wpos(b.L_Thigh).x + wpos(b.R_Thigh).x) / 2, hz = (wpos(b.L_Thigh).z + wpos(b.R_Thigh).z) / 2; man.position.set(-hx, 0.085 - ank, -hz); man.updateMatrixWorld(true);
  return { b, o };
};
const hang = (man, H, s, o) => { const b = man.userData.bones, S = wpos(b[`${s}_UpperArm`]); applyHandPose(H, s, "relaxed"); solveArm(H, s, S.clone().add(V(o(s) * 0.12, -0.485, 0.03)), handQuat(H, s, V(o(s) * 0.04, -1, 0.1).normalize(), V(-o(s), 0, 0.15).normalize()), S.clone().add(V(o(s) * 0.3, -0.3, -0.5))); };
// a worker hauling on a hanging rope: both fists round the same vertical rope (22 mm), one above the other; ROPE in the figure's frame
const rope = (man, H, seed, R) => {
  const { b, o } = stand(man, H, seed, { up: 26, turn: R.turn, lean: 2 });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 3, 24), new THREE.MeshBasicMaterial()); m.position.set(R.x, 1.7, R.z); m.updateMatrixWorld(true); const bar = shapeOf(m, { name: "rope" });
  for (const [s, y] of [[R.top, R.y1], [R.top === "L" ? "R" : "L", R.y0]]) {
    applyHandPose(H, s, "cupGrip"); const S = wpos(b[`${s}_UpperArm`]), f = V(R.x - S.x, 0, R.z - S.z).normalize(), ray = f.clone().add(V(0, 0.25, 0)).normalize(), side = V(0, 1, 0).cross(f).normalize().multiplyScalar(o(s) > 0 ? -1 : 1);
    if (side.x * -o(s) < 0) side.multiplyScalar(-1);
    const hq = handQuat(H, s, ray, side), pole = S.clone().add(V(o(s) * 0.6, -0.25, -0.25)), at = V(R.x, y, R.z).addScaledVector(side, -0.0125 - 0.002), w = at.clone().addScaledVector(ray, -0.08);
    for (let i = 0; i < 16; i++) { solveArm(H, s, w, hq, pole); w.add(at.clone().sub(socket(H, s, "palm"))); } solveArm(H, s, w, hq, pole);
    for (let i = 0; i < 6; i++) { const d = digitDistance(H, s, "palm", bar, "any"); if (Math.abs(d - 0.001) < 0.0004) break; w.addScaledVector(side, d - 0.001); solveArm(H, s, w, hq, pole); }
    closeOnto(H, s, bar, ["index", "middle", "ring", "pinky"], { seg: "any", gapMM: 1, wrap: true }); fitThumb(H, s, bar, { abd: [0, 70], ang: [0, 60], close: true, gapMM: 1 });
  }
  man.updateMatrixWorld(true); return bar;
};

// ── bake ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const CLS = (n) => (/Finger|Hand/.test(n) ? 6 : /Foot|Toe/.test(n) ? 7 : /Head|Eye|Jaw|Brow|Lip|Cheek|Nose|Tongue|Mouth/i.test(n) ? 8 : /Neck/.test(n) ? 9 : /Forearm/.test(n) ? 2 : /UpperArm/.test(n) ? 1 : /Thigh/.test(n) ? 3 : /Calf/.test(n) ? 4 : 5);
const skinAll = (man) => [...new Set([man.userData.mesh, man.userData.headMesh])].map((o) => {
  const g = o.geometry, P = g.attributes.position, N = g.attributes.normal, c = P.count, p = new Float32Array(c * 3), nn = new Float32Array(c * 3), v = V(0, 0, 0), n = V(0, 0, 0);
  for (let i = 0; i < c; i++) { v.fromBufferAttribute(P, i); n.fromBufferAttribute(N, i).multiplyScalar(0.1).add(v); o.applyBoneTransform(i, v); o.applyBoneTransform(i, n); v.applyMatrix4(o.matrixWorld); n.applyMatrix4(o.matrixWorld).sub(v).normalize(); p.set([v.x, v.y, v.z], i * 3); nn.set([n.x, n.y, n.z], i * 3); }
  return { o, p, nn };
});
const ray3 = (O, D, tris, P) => { let best = 0; const e1 = V(0, 0, 0), e2 = V(0, 0, 0), h = V(0, 0, 0), s = V(0, 0, 0), q = V(0, 0, 0), A = V(0, 0, 0);
  for (const [a, b, c] of tris) { A.fromArray(P, a * 3); e1.fromArray(P, b * 3).sub(A); e2.fromArray(P, c * 3).sub(A); h.crossVectors(D, e2); const d = e1.dot(h); if (Math.abs(d) < 1e-12) continue; const f = 1 / d; s.copy(O).sub(A); const u = f * s.dot(h); if (u < 0 || u > 1) continue; q.crossVectors(s, e1); const w = f * D.dot(q); if (w < 0 || u + w > 1) continue; const t = f * e2.dot(q); if (t > best) best = t; } return best; };
export const run = async (root, dst) => {
  const C = makeCast(root), J = {}, chunks = []; let off = 0;
  const put = (arr) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), at = off, pad = (4 - (b.length % 4)) % 4; chunks.push(b, Buffer.alloc(pad)); off += b.length + pad; return at; };
  const NK = 9, FIG = {
    perf: { m: "student", keys: NK, pose: (man, H, k) => perfPose(man, H, k / (NK - 1)), suit: true },
    crewA: { m: "elder", pose: (man, H) => { const { o } = stand(man, H, 1, { up: 24, turn: 6 }); hang(man, H, "L", o); hang(man, H, "R", o); } },
    crewB: { m: "student", pose: (man, H) => { const { o } = stand(man, H, 2, { up: 22, turn: -10 }); hang(man, H, "L", o); hang(man, H, "R", o); } },
    crewC: { m: "banker", pose: (man, H) => { const { o } = stand(man, H, 4, { up: 28, turn: 4 }); hang(man, H, "L", o); hang(man, H, "R", o); } },
    workL: { m: "banker", pose: (man, H) => rope(man, H, 1, { x: 0.10, z: 0.38, y1: 1.60, y0: 1.24, top: "R", turn: 4 }), rope: true },
    workR: { m: "elder", pose: (man, H) => rope(man, H, 2, { x: -0.10, z: 0.38, y1: 1.62, y0: 1.26, top: "L", turn: -5 }), rope: true },
  };
  for (const [key, F] of Object.entries(FIG)) {
    const man = await loadHuman(C[F.m]); man.updateMatrixWorld(true); const H = initHands(man), b = man.userData.bones;
    const rest = skinAll(man), restQ = {}, restP = {}; for (const [n, bn] of Object.entries(b)) { restQ[n] = bn.getWorldQuaternion(new THREE.Quaternion()); restP[n] = wpos(bn); }
    // dedupe on the rest pose, one part per material kind
    const parts = []; rest.forEach(({ o, p, nn }, mi) => {
      const g = o.geometry, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, nm = o.skeleton.bones.map((q) => CLS(q.name.replace(/^.*Bip01_?/, ""))), nmN = o.skeleton.bones.map((q) => q.name);
      const kindOf = (k) => { const m = o.material[k], c = m.customProgramCacheKey?.() ?? ""; return c.startsWith("skin") ? "head" : c.startsWith("cloth") ? "body" : c === "hairEdge" ? null : "hair"; };
      for (const r of g.groups) { const kind = kindOf(r.materialIndex); if (!kind || (F.suit && kind === "hair")) continue; let q = parts.find((e) => e.kind === kind); if (!q) parts.push(q = { kind, map: new Map(), src: [], uv: [], cls: [], rest: [], idx: [] });
        const c = g.index ? g.index.count : g.attributes.position.count;
        for (let e = r.start; e < Math.min(r.start + r.count, c); e++) { const i = g.index ? g.index.getX(e) : e, U = g.attributes.uv, id = mi + "|" + [p[i * 3], p[i * 3 + 1], p[i * 3 + 2], nn[i * 3], nn[i * 3 + 1], nn[i * 3 + 2]].map((x) => Math.round(x * 1000)).join() + "," + Math.round(U.getX(i) * 8192) + "," + Math.round(U.getY(i) * 8192);
          let t = q.map.get(id); if (t === undefined) { t = q.src.length; q.map.set(id, t); q.src.push([mi, i]); q.uv.push(U.getX(i), U.getY(i)); q.rest.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); const w = {}; for (let j = 0; j < 4; j++) { const kk = nm[SI.getComponent(i, j)]; w[kk] = (w[kk] || 0) + SW.getComponent(i, j); } const cl = Object.entries(w).sort((a, z) => z[1] - a[1])[0]; q.cls.push(+cl[0]); q.lr ??= []; q.lr.push(p[i * 3] > 0 ? 1 : -1); } q.idx.push(t); } }
    });
    // suit: the hood covers the head and neck but the face; a mask per vertex (1 = cloth)
    const hd = restP.Head, hb = new THREE.Box3(); for (const q of parts) if (q.kind === "head") for (let i = 0; i < q.cls.length; i++) if (q.cls[i] === 8) hb.expandByPoint(V(...q.rest.slice(i * 3, i * 3 + 3)));
    const LX = Math.sign(restP.L_UpperArm.x), nK = F.keys || 1, POS = parts.map(() => []), NOR = parts.map(() => []), BANDS = [], MARK = [], META = [];
    for (const q of parts) q.mask = q.cls.map((c, i) => { if (!F.suit) return 0; if (q.kind !== "head") return 1; const [x, y, z] = q.rest.slice(i * 3, i * 3 + 3), cx = (hb.min.x + hb.max.x) / 2, cz = (hb.min.z + hb.max.z) / 2, H0 = hb.max.y - hb.min.y; const face = z > cz + 0.035 && y > hb.min.y + 0.02 && y < hb.min.y + H0 * 0.72 && Math.abs(x - cx) < 0.062; return face ? 0 : 1; });
    for (let k = 0; k < nK; k++) {
      const bar = F.pose(man, H, k); man.updateMatrixWorld(true);
      const rep = checkHands(man, { label: key + k, ...(bar ? { held: [{ shape: bar, side: "L" }, { shape: bar, side: "R" }] } : {}), colliders: [] }); console.log("HANDS", key, k, rep.verdict, rep.violations.slice(0, 6).join(" | "));
      const S = skinAll(man);
      parts.forEach((q, pi) => { const P = POS[pi], N = NOR[pi]; q.src.forEach(([mi, i], j) => { const e = F.suit && q.kind === "head" ? 0.009 * q.mask[j] : 0; for (let a = 0; a < 3; a++) { P.push(S[mi].p[i * 3 + a] + S[mi].nn[i * 3 + a] * e); N.push(S[mi].nn[i * 3 + a]); } }); q.P = P.slice(-q.src.length * 3); });
      const B = (n) => wpos(b[n]), dq = (n) => b[n].getWorldQuaternion(new THREE.Quaternion()).multiply(restQ[n].clone().invert());
      META.push({ neck: B("Neck").toArray(), head: B("Head").toArray(), pelvis: B("Pelvis").toArray(), sp2: B("Spine2").toArray(), LH: B("L_Hand").toArray(), RH: B("R_Hand").toArray(), hq: dq("Head").toArray(), pq: dq("Pelvis").toArray(), sq: dq("Spine2").toArray() });
      if (!F.suit) continue;
      const body = parts.find((q) => q.kind === "body"), head = parts.find((q) => q.kind === "head");
      const tri = (q, ok) => { const T = []; for (let i = 0; i < q.idx.length; i += 3) { const a = q.idx[i], c = q.idx[i + 1], d = q.idx[i + 2]; if (ok(a) || ok(c) || ok(d)) T.push([a, c, d]); } return T; };
      const TS = (cls, side) => tri(body, (a) => cls.includes(body.cls[a]) && (!side || body.lr[a] === side));
      // loops round a limb: [name, bone, child, t, classes, side, half width, outset]
      const loop = (bn, A, Bp, t, cls, side, tilt = 0, n = 24) => { const q = dq(bn), ax = Bp.clone().sub(A).normalize(), O = A.clone().lerp(Bp, t); let e = Z.clone().applyQuaternion(q); e.addScaledVector(ax, -e.dot(ax)).normalize(); const f = new THREE.Vector3().crossVectors(ax, e), T = TS(cls, side), out = [];
        for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, D = e.clone().multiplyScalar(Math.cos(a)).addScaledVector(f, Math.sin(a)).addScaledVector(ax, tilt * Math.sin(a)).normalize(); const r = ray3(O, D, T, body.P) || out.length && out[out.length - 1].r || 0.08; out.push({ r, p: O.clone().addScaledVector(D, r), D }); }
        return { ax: ax.toArray(), pts: out.map((q) => q.p.toArray()), nrm: out.map((q) => q.D.toArray()) }; };
      const bands = [], mk = [], M = (l, i) => mk.push([l.pts[i], l.nrm[i]]);
      for (const s of ["L", "R"]) { const sd = s === "L" ? LX : -LX, U = B(`${s}_UpperArm`), E = B(`${s}_Forearm`), W = B(`${s}_Hand`), T = B(`${s}_Thigh`), K = B(`${s}_Calf`), A = B(`${s}_Foot`);
        for (const [n, bn, p, q, t, cl, w, tl] of [["arm", `${s}_UpperArm`, U, E, 0.52, [1], 0.02], ["fore", `${s}_Forearm`, E, W, 0.42, [2], 0.018], ["wrist", `${s}_Forearm`, E, W, 0.9, [2, 6], 0.016], ["thigh", `${s}_Thigh`, T, K, 0.58, [3], 0.024], ["knee", `${s}_Calf`, K, A, 0.12, [4, 3], 0.02], ["calf", `${s}_Calf`, K, A, 0.52, [4], 0.02], ["leg", `${s}_Thigh`, T, K, 0.2, [3, 5], 0.026, 0.25 * sd]]) { const l = loop(bn, p, q, t, cl, sd, tl || 0); bands.push({ n: n + s, w, ...l }); if (n !== "leg" && n !== "knee") { M(l, 2); M(l, n === "wrist" ? 14 : 10); if (n !== "wrist") M(l, 18); } }
        const l1 = loop(`${s}_UpperArm`, U, E, 0.12, [1, 5], sd); M(l1, 6); M(l1, 12); M(l1, 18); const l2 = loop(`${s}_Calf`, K, A, 0.86, [4, 7], sd); M(l2, 12); M(l2, 4); }
      const PV = B("Pelvis"), S2 = B("Spine2"), S1 = B("Spine1"), NK_ = B("Neck");
      for (const [n, A, Bq, t, w, tl] of [["hip", PV, S1, 0.12, 0.034, 0], ["waist", S1, S2, 0.35, 0.02, 0], ["chest", S2, NK_, 0.30, 0.02, 0]]) { const l = loop(n === "hip" ? "Pelvis" : n === "waist" ? "Spine1" : "Spine2", A, Bq, t, [5, 3], 0, 0, 36); bands.push({ n, w, ...l }); if (n !== "hip") for (const i of [1, 9, 15, 21, 27]) M(l, i); else for (const i of [14, 22]) M(l, i); }
      // hood markers: from the head's centre along body-fixed directions
      { const q = dq("Head"), O = B("Head").clone().add(V(0, 0.085, 0.012).applyQuaternion(q)), T = tri(head, () => true); for (const d of [[0, 1, 0.1], [0.75, 0.55, -0.1], [-0.75, 0.55, -0.1], [0, 0.35, -1], [0.6, -0.1, -0.85], [-0.6, -0.1, -0.85]]) { const D = V(...d).normalize().applyQuaternion(q), r = ray3(O, D, T, head.P); mk.push([O.clone().addScaledVector(D, r).toArray(), D.toArray()]); } }
      BANDS.push(bands); MARK.push(mk);
    }
    let tri = 0; J[key] = { model: F.m, keys: nK, meta: META, LX, parts: parts.map((q, pi) => { tri += q.idx.length / 3; return { kind: q.kind, n: q.src.length, ni: q.idx.length, pos: put(Int16Array.from(POS[pi], (x) => Math.round(x * 10000))), nor: put(Int16Array.from(NOR[pi], (x) => Math.round(Math.max(-1, Math.min(1, x)) * 32767))), uv: put(Float32Array.from(q.uv)), cls: put(Float32Array.from(q.cls)), mask: put(Float32Array.from(q.mask)), rest: put(Float32Array.from(q.rest)), idx: put(Uint32Array.from(q.idx)) }; }) };
    if (F.suit) { const r4 = (a) => a.map((x) => Math.round(x * 1e4) / 1e4); J[key].bands = BANDS[0].map((l, i) => ({ n: l.n, w: l.w, k: BANDS.map((B) => ({ ax: r4(B[i].ax), p: r4(B[i].pts.flat()), d: r4(B[i].nrm.flat()) })) })); J[key].marks = MARK.map((M) => r4(M.flatMap((m) => [...m[0], ...m[1]]))); }
    console.log("  tris", tri, "verts", parts.map((q) => q.kind + q.src.length).join(" "));
  }
  fs.writeFileSync(dst + "/figures.bin", Buffer.concat(chunks)); fs.writeFileSync(dst + "/figures.json", JSON.stringify(J)); console.log("bytes", off, fs.statSync(dst + "/figures.json").size);
};
