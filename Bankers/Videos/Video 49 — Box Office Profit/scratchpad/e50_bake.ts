// @ts-nocheck
// Offline (builder E, from A's a49_bake.ts): seats the approved cast (Rocketbox, MIT) for the stadium film night: watching, with a tub of popcorn, pointing, turned to a friend, cheering; sweeps their hands; writes
// public/e50_people/figures.{bin,json}. The maps are A's (public/a49_people). Run: node scratchpad/e50_bake_run.mjs
import * as THREE from "three";
import fs from "fs";
import { loadHuman, rotateWorld, aimBone, wpos } from "../src/people/human.js";
import { makeCast } from "../src/people/cast.js";
import { initHands, applyHandPose, solveArm, handQuat, socket, shapeOf } from "../src/people/hands.js";
import { checkHands } from "../src/people/handcheck.js";
import { TUB, BAKES } from "../src/w3d/e50_who";
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z), X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
const COAT = /Spine|Clavicle|UpperArm|Forearm|Pelvis/;
const pose = (man, H, variant, seed) => {
  const b = man.userData.bones; for (const [bn, q] of H.bindLocal) bn.quaternion.copy(q);
  man.position.set(0, 0, 0); man.rotation.set(0, 0, 0); man.updateMatrixWorld(true);
  const LX = Math.sign(wpos(b.L_UpperArm).x), o = (s) => (s === "L" ? LX : -LX), sh = (s) => wpos(b[`${s}_UpperArm`]), jt = (k) => rnd(seed * 7.7 + k) - 0.5;
  // seated: thighs forward, shins down, the back a little into the seat, the head up to the screen
  for (const s of ["L", "R"]) { aimBone(b[`${s}_Thigh`], b[`${s}_Calf`], V(o(s) * (0.13 + 0.1 * rnd(seed + 2)), -0.10, 1)); aimBone(b[`${s}_Calf`], b[`${s}_Foot`], V(o(s) * 0.03, -1, 0.10 + 0.2 * jt(s === "L" ? 1 : 2))); aimBone(b[`${s}_Foot`], b[`${s}_Toe0`], V(o(s) * 0.15, -0.3, 1)); }
  rotateWorld(b.Spine1, X, -4); rotateWorld(b.Neck, X, -2); rotateWorld(b.Head, X, -5); rotateWorld(b.Head, Y, jt(3) * 16);
  if (variant === "turn") { rotateWorld(b.Spine2, Y, 12); rotateWorld(b.Neck, Y, 18); rotateWorld(b.Head, Y, 34); rotateWorld(b.Head, Z, -5); }
  man.updateMatrixWorld(true);
  { const a = Math.min(wpos(b.L_Foot).y, wpos(b.R_Foot).y), hx = (wpos(b.L_Thigh).x + wpos(b.R_Thigh).x) / 2, hz = (wpos(b.L_Thigh).z + wpos(b.R_Thigh).z) / 2; man.position.set(-hx, 0.085 - a, -hz); man.updateMatrixWorld(true); }
  const hipY = (wpos(b.L_Thigh).y + wpos(b.R_Thigh).y) / 2;
  const knee = (s) => wpos(b[`${s}_Calf`]), hip = (s) => wpos(b[`${s}_Thigh`]);
  const rest = (s) => { applyHandPose(H, s, "restThigh"); const w = hip(s).lerp(knee(s), 0.50).add(V(o(s) * 0.01, 0.149, 0)); solveArm(H, s, w, handQuat(H, s, V(-o(s) * 0.2, -0.16, 1).normalize(), V(0, -1, -0.16).normalize()), sh(s).add(V(o(s) * 0.55, -0.4, -0.35))); };
  const lift = (s, d) => { rotateWorld(b[`${s}_Clavicle`], Z, o(s) * d); man.updateMatrixWorld(true); };
  const raise = (s, d, k, ps) => { lift(s, 12); applyHandPose(H, s, ps); const L = H.side[s].lengths, r = (L.ua + L.fa) * k; d.normalize(); solveArm(H, s, sh(s).addScaledVector(d, r), handQuat(H, s, d.clone(), ps === "point" ? V(-o(s) * 0.3, -1, 0.3).normalize() : V(-o(s) * 0.45, 0, 1).normalize()), sh(s).add(V(o(s) * 0.6, -0.3, -0.12))); };
  let tub = null;
  if (variant === "sit" || variant === "turn") { rest("L"); rest("R"); }
  if (variant === "point") { rest("L"); raise("R", V(o("R") * 0.18, 0.42, 1), 0.95, "point"); }
  if (variant === "cheer") { raise("L", V(o("L") * 0.4, 1, 0.25), 0.95, "relaxed"); raise("R", V(o("R") * 0.3, 1, 0.15), 0.96, "relaxed"); }
  if (variant === "tub") {   // the tub stands on the right thigh, the left hand lies on the other, the right hand is over the rim
    const c = hip("R").lerp(knee("R"), 0.74); c.y = hipY + 0.075 + TUB.h / 2; c.x *= 0.55; const m = new THREE.Mesh(new THREE.CylinderGeometry(TUB.r1, TUB.r0, TUB.h, 24), new THREE.MeshBasicMaterial()); m.position.copy(c); m.updateMatrixWorld(true); tub = { m, shape: shapeOf(m, { name: "tub" }) };
    rest("L"); applyHandPose(H, "R", "relaxed"); solveArm(H, "R", c.clone().add(V(o("R") * 0.11, 0.25, -0.05)), handQuat(H, "R", V(-o("R") * 0.45, -0.30, 0.7).normalize(), V(-o("R") * 0.3, -1, -0.3).normalize()), sh("R").add(V(o("R") * 0.55, -0.35, -0.2)));
  }
  man.updateMatrixWorld(true); return { tub, hipY };
};
const bake = (man) => {
  const meshes = [...new Set([man.userData.mesh, man.userData.headMesh])], parts = [], head = new THREE.Box3(), v = V(0, 0, 0), n = V(0, 0, 0), b = man.userData.bones; let back = 9;
  const neck = wpos(b.Neck), sp = wpos(b.Spine2), hd = wpos(b.Head);
  for (const o of meshes) {
    const g = o.geometry, P = g.attributes.position, N = g.attributes.normal, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, c = P.count, p = new Float32Array(c * 3), nn = new Float32Array(c * 3), k = new Float32Array(c), nm = o.skeleton.bones.map((q) => q.name);
    const isC = nm.map((q) => (COAT.test(q) ? 1 : 0)), isH = nm.map((q) => (/Head|Eye|Jaw|Brow|Lip|Cheek|Nose/i.test(q) ? 1 : 0));
    for (let i = 0; i < c; i++) {
      let w = 0, h = 0; for (let j = 0; j < 4; j++) { const q = SI.getComponent(i, j), x = SW.getComponent(i, j); w += isC[q] * x; h += isH[q] * x; }
      v.fromBufferAttribute(P, i); n.fromBufferAttribute(N, i).multiplyScalar(0.1).add(v); o.applyBoneTransform(i, v); o.applyBoneTransform(i, n); v.applyMatrix4(o.matrixWorld); n.applyMatrix4(o.matrixWorld).sub(v).normalize();
      if (w > 0.5 && Math.abs(v.x) < 0.1 && Math.abs(v.y - sp.y) < 0.12) back = Math.min(back, v.z);
      if (h > 0.6 && v.y > hd.y + 0.02) head.expandByPoint(v); const e = Math.min(1, Math.max(0, (w - 0.3) / 0.5)); k[i] = w; v.addScaledVector(n, 0.014 * e);
      p.set([v.x, v.y, v.z], i * 3); nn.set([n.x, n.y, n.z], i * 3);
    }
    const kindOf = (mi) => { const m = o.material[mi], key = m.customProgramCacheKey?.() ?? ""; return key.startsWith("skin") ? "head" : key.startsWith("cloth") ? "body" : key === "hairEdge" ? null : "hair"; };
    for (const r of g.groups) { const kind = kindOf(r.materialIndex); if (!kind) continue; let q = parts.find((e) => e.kind === kind); if (!q) parts.push(q = { kind, map: new Map(), pos: [], nor: [], uv: [], coat: [], idx: [] });
      for (let e = r.start; e < Math.min(r.start + r.count, g.index ? g.index.count : c); e++) { const i = g.index ? g.index.getX(e) : e, U = g.attributes.uv, id = [p[i * 3], p[i * 3 + 1], p[i * 3 + 2], nn[i * 3], nn[i * 3 + 1], nn[i * 3 + 2]].map((x) => Math.round(x * 1000)).join() + "," + Math.round(U.getX(i) * 8192) + "," + Math.round(U.getY(i) * 8192);
        let t = q.map.get(id); if (t === undefined) { t = q.pos.length / 3; q.map.set(id, t); q.pos.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); q.nor.push(nn[i * 3], nn[i * 3 + 1], nn[i * 3 + 2]); q.uv.push(U.getX(i), U.getY(i)); q.coat.push(k[i]); } q.idx.push(t); } }
  }
  const shL = wpos(b.L_UpperArm), shR = wpos(b.R_UpperArm);
  return { parts, neck: neck.toArray(), head: { c: head.getCenter(V(0, 0, 0)).toArray(), s: head.getSize(V(0, 0, 0)).toArray(), top: head.max.y }, back, sp: sp.toArray(), hd: hd.toArray(), shL: shL.toArray(), shR: shR.toArray() };
};
export const run = async (root, dst) => {
  const C = makeCast(root); const J = {}, chunks = []; let off = 0;
  const put = (arr) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), at = off, pad = (4 - (b.length % 4)) % 4; chunks.push(b, Buffer.alloc(pad)); off += b.length + pad; return at; };
  for (const [m, v, seed] of BAKES) {
    const key = m + "_" + v, man = await loadHuman(C[m]); man.updateMatrixWorld(true); const H = initHands(man); H.gapP = m === "secretary" ? 0.0072 : 0.004; const { tub: ph, hipY } = pose(man, H, v, seed);
    const r = checkHands(man, { label: key, held: ph ? [{ shape: ph.shape, side: "R" }] : [], colliders: [] }); console.log("HANDS", key, r.verdict, r.violations.slice(0, 8).join(" | "));
    const B = bake(man); let tri = 0;
    J[key] = { model: m, neck: B.neck, head: B.head, back: B.back, sp: B.sp, shL: B.shL, shR: B.shR, hipY, ...(ph ? { tub: ph.m.position.toArray() } : {}), parts: B.parts.map((q) => { tri += q.idx.length / 3; return { kind: q.kind, n: q.pos.length / 3, ni: q.idx.length, pos: put(Int16Array.from(q.pos, (x) => Math.round(x * 10000))), nor: put(Int16Array.from(q.nor, (x) => Math.round(Math.max(-1, Math.min(1, x)) * 32767))), uv: put(Float32Array.from(q.uv)), coat: put(Float32Array.from(q.coat)), idx: put(Uint32Array.from(q.idx)) }; }) };
    console.log("  tris", tri, "headtop", B.head.top.toFixed(2), "back", B.back.toFixed(3));
  }
  fs.writeFileSync(dst + "/figures.bin", Buffer.concat(chunks)); fs.writeFileSync(dst + "/figures.json", JSON.stringify(J)); console.log("bytes", off);
};
