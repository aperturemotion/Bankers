// @ts-nocheck
// Offline: poses the cast for the premiere crowd (arms up, a phone held up, arms hanging), sweeps their hands, writes public/a49_people/figures.{bin,json}
import * as THREE from "three";
import fs from "fs";
import { loadHuman, rotateWorld, aimBone, wpos } from "../src/people/human.js";
import { makeCast } from "../src/people/cast.js";
import { initHands, applyHandPose, solveArm, handQuat, socket, closeOnto, fitThumb, shapeOf } from "../src/people/hands.js";
import { checkHands } from "../src/people/handcheck.js";
import { PHONE, BAKES } from "../src/w3d/a49_who";
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z), X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
const COAT = /Spine|Clavicle|UpperArm|Forearm|Pelvis/;
const pose = (man, H, variant, seed) => {
  const b = man.userData.bones; for (const [bn, q] of H.bindLocal) bn.quaternion.copy(q);
  man.position.set(0, 0, 0); man.rotation.set(0, 0, 0); man.updateMatrixWorld(true);
  const LX = Math.sign(wpos(b.L_UpperArm).x), o = (s) => (s === "L" ? LX : -LX), sh = (s) => wpos(b[`${s}_UpperArm`]);
  for (const s of ["L", "R"]) { const free = (s === "L") === (seed % 2 === 0); aimBone(b[`${s}_Thigh`], b[`${s}_Calf`], V(o(s) * (free ? 0.09 : 0.05), -1, free ? 0.09 : 0.0)); aimBone(b[`${s}_Calf`], b[`${s}_Foot`], V(o(s) * 0.02, -1, free ? -0.1 : -0.03)); aimBone(b[`${s}_Foot`], b[`${s}_Toe0`], V(o(s) * 0.2, -0.3, 1)); }
  const up = variant === "up2" ? -4 : variant === "up1" ? -2 : 1;
  rotateWorld(b.Spine1, X, up); rotateWorld(b.Spine2, X, up); rotateWorld(b.Neck, X, -3); rotateWorld(b.Head, X, -5 - 5 * rnd(seed * 3)); rotateWorld(b.Head, Y, (rnd(seed * 7) - 0.5) * 22); man.updateMatrixWorld(true);
  const lift = (s, d) => { rotateWorld(b[`${s}_Clavicle`], Z, o(s) * d); man.updateMatrixWorld(true); };
  const ank = () => { const a = Math.min(wpos(b.L_Foot).y, wpos(b.R_Foot).y), hx = (wpos(b.L_Thigh).x + wpos(b.R_Thigh).x) / 2, hz = (wpos(b.L_Thigh).z + wpos(b.R_Thigh).z) / 2; man.position.set(-hx, 0.085 - a, -hz); man.updateMatrixWorld(true); };
  ank();
  const hang = (s) => { applyHandPose(H, s, "relaxed"); solveArm(H, s, sh(s).add(V(o(s) * 0.115, -0.485, 0.03)), handQuat(H, s, V(o(s) * 0.04, -1, 0.1).normalize(), V(-o(s), 0, 0.15).normalize()), sh(s).add(V(o(s) * 0.3, -0.3, -0.5))); };
  // an arm thrown up: the wrist high and a little out, the palm turned forward (toward the theater) and inward, the elbow out and slightly bent
  const raise = (s, k) => { lift(s, 16); applyHandPose(H, s, "relaxed"); const L = H.side[s].lengths, r = (L.ua + L.fa) * (0.93 + 0.05 * rnd(seed * 5 + k)); const d = V(o(s) * (0.26 + 0.2 * rnd(seed * 11 + k)), 1, 0.12 + 0.2 * rnd(seed * 13 + k)).normalize();
    solveArm(H, s, sh(s).addScaledVector(d, r), handQuat(H, s, V(o(s) * 0.12, 1, 0.16).normalize(), V(-o(s) * 0.45, 0, 1).normalize()), sh(s).add(V(o(s) * 0.6, 0.35, -0.12))); };
  let phone = null;
  if (variant === "hang") { hang("L"); hang("R"); }
  if (variant === "up1") { hang("L"); raise("R", 1); }
  if (variant === "up2") { raise("L", 1); raise("R", 2); }
  if (variant === "phone") {
    hang("L"); const s = "R"; lift(s, 13); applyHandPose(H, s, "phoneHold");
    const m = new THREE.Mesh(new THREE.BoxGeometry(PHONE.w, PHONE.h, PHONE.t), new THREE.MeshBasicMaterial());
    const w = sh(s).add(V(o(s) * 0.07, 0.4, 0.26)), pole = sh(s).add(V(o(s) * 0.35, -0.5, 0.1));
    // the palm faces the fan; the phone lies in the fingers, its screen toward the fan (−z)
    const ray = V(-o(s) * 0.3, 1, 0.1).normalize(), palmar = V(-o(s) * 0.35, 0.1, -1); palmar.addScaledVector(ray, -palmar.dot(ray)).normalize();
    solveArm(H, s, w, handQuat(H, s, ray, palmar), pole);
    const pc = socket(H, s, "palm"), across = V().crossVectors ? null : null;
    const c = pc.clone().addScaledVector(palmar, PHONE.t / 2 + (H.gapP ?? 0.004)).add(V(-o(s) * 0.004, 0.055, 0));
    // upright phone, its back plane square to the palm
    const zAx = palmar.clone(), yAx = V(0, 1, 0).addScaledVector(zAx, -zAx.y).normalize(), xAx = V(0, 0, 0).crossVectors(yAx, zAx);
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAx, yAx, zAx)); m.position.copy(c); m.updateMatrixWorld(true); phone = { m, shape: shapeOf(m, { name: "phone" }) };
    closeOnto(H, s, phone.shape, ["index", "middle", "ring", "pinky"], { seg: "any", gapMM: 1, wrap: true });
    fitThumb(H, s, phone.shape, { abd: [0, 70], ang: [0, 60], close: true, gapMM: 1 });
  }
  man.updateMatrixWorld(true); return phone;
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
    const key = m + "_" + v, man = await loadHuman(C[m]); man.updateMatrixWorld(true); const H = initHands(man); H.gapP = m === "secretary" ? 0.0072 : 0.004; const ph = pose(man, H, v, seed);
    const r = checkHands(man, { label: key, held: ph ? [{ shape: ph.shape, side: "R" }] : [], colliders: [] }); console.log("HANDS", key, r.verdict, r.violations.slice(0, 8).join(" | "));
    const B = bake(man); let tri = 0;
    J[key] = { model: m, neck: B.neck, head: B.head, back: B.back, sp: B.sp, shL: B.shL, shR: B.shR, ...(ph ? { phone: { p: ph.m.position.toArray(), q: ph.m.quaternion.toArray() } } : {}), parts: B.parts.map((q) => { tri += q.idx.length / 3; return { kind: q.kind, n: q.pos.length / 3, ni: q.idx.length, pos: put(Int16Array.from(q.pos, (x) => Math.round(x * 10000))), nor: put(Int16Array.from(q.nor, (x) => Math.round(Math.max(-1, Math.min(1, x)) * 32767))), uv: put(Float32Array.from(q.uv)), coat: put(Float32Array.from(q.coat)), idx: put(Uint32Array.from(q.idx)) }; }) };
    console.log("  tris", tri, "headtop", B.head.top.toFixed(2), "back", B.back.toFixed(3));
  }
  fs.writeFileSync(dst + "/figures.bin", Buffer.concat(chunks)); fs.writeFileSync(dst + "/figures.json", JSON.stringify(J)); console.log("bytes", off);
};
