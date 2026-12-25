// @ts-nocheck
// Offline: poses the five cast members for the departures hall, sweeps their hands, writes public/a48_people/figures.{bin,json}. Run: node out/bake.mjs (bundles this)
import * as THREE from "three";
import fs from "fs";
import { loadHuman, rotateWorld, aimBone, wpos } from "../src/people/human.js";
import { makeCast } from "../src/people/cast.js";
import { initHands, applyHandPose, solveArm, handQuat, socket, closeOnto, fitThumb, shapeOf, digitDistance } from "../src/people/hands.js";
import { checkHands } from "../src/people/handcheck.js";
import { SHAFT, M5, BAKE } from "../src/w3d/b49_who";
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z), X = V(1, 0, 0), Y = V(0, 1, 0);
// ── pose + bake ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const COAT = /Spine|Clavicle|UpperArm|Forearm|Pelvis/, pose = (man, H, variant, seed) => {
  const b = man.userData.bones; for (const [bn, q] of H.bindLocal) bn.quaternion.copy(q);
  man.position.set(0, 0, 0); man.rotation.set(0, 0, 0); man.updateMatrixWorld(true);
  const LX = Math.sign(wpos(b.L_UpperArm).x), o = (s) => (s === "L" ? LX : -LX), sh = (s) => wpos(b[`${s}_UpperArm`]);
  for (const s of ["L", "R"]) { const free = (s === "L") === (seed % 2 === 0); aimBone(b[`${s}_Thigh`], b[`${s}_Calf`], V(o(s) * (free ? 0.075 : 0.03), -1, free ? 0.07 : 0.0)); aimBone(b[`${s}_Calf`], b[`${s}_Foot`], V(o(s) * 0.02, -1, free ? -0.07 : -0.03)); aimBone(b[`${s}_Foot`], b[`${s}_Toe0`], V(o(s) * 0.2, -0.3, 1)); }
  rotateWorld(b.Spine1, X, 1); rotateWorld(b.Spine2, X, 2); rotateWorld(b.Neck, X, 4); rotateWorld(b.Head, X, 4 + 7 * rnd(seed * 3)); rotateWorld(b.Head, Y, (rnd(seed * 7) - 0.5) * 26); man.updateMatrixWorld(true);
  const ank = Math.min(wpos(b.L_Foot).y, wpos(b.R_Foot).y), hx = (wpos(b.L_Thigh).x + wpos(b.R_Thigh).x) / 2, hz = (wpos(b.L_Thigh).z + wpos(b.R_Thigh).z) / 2; man.position.set(-hx, 0.085 - ank, -hz); man.updateMatrixWorld(true);
  const hang = (s) => { applyHandPose(H, s, "relaxed"); solveArm(H, s, sh(s).add(V(o(s) * 0.115, -0.485, 0.03)), handQuat(H, s, V(o(s) * 0.04, -1, 0.1).normalize(), V(-o(s), 0, 0.15).normalize()), sh(s).add(V(o(s) * 0.3, -0.3, -0.5))); };
  hang("L"); let bar = null;
  if (variant === "umb") {
    const A = V(o("R") * SHAFT.a[0], SHAFT.a[1], SHAFT.a[2]), B = V(o("R") * SHAFT.b[0], SHAFT.b[1], SHAFT.b[2]), d = B.clone().sub(A).normalize();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(SHAFT.r, SHAFT.r, 0.3, 20), new THREE.MeshBasicMaterial()); m.position.copy(A).addScaledVector(d, 0.05); m.quaternion.setFromUnitVectors(Y, d); m.updateMatrixWorld(true); bar = shapeOf(m, { name: "umbrella handle" });
    applyHandPose(H, "R", "cupGrip"); const ray = V(-o("R") * 0.25, 0.1, 1); ray.sub(d.clone().multiplyScalar(ray.dot(d))).normalize(); const pal = V(-o("R"), 0, 0.1); pal.sub(d.clone().multiplyScalar(pal.dot(d))).normalize();
    const hq = handQuat(H, "R", ray, pal), pole = sh("R").add(V(o("R") * 0.22, -0.5, -0.25)), at = A.clone().addScaledVector(d, 0.05).addScaledVector(pal, -(SHAFT.r + 0.001)), w = at.clone().addScaledVector(ray, -0.08);
    for (let i = 0; i < 14; i++) { solveArm(H, "R", w, hq, pole); w.add(at.clone().sub(socket(H, "R", "palm")).multiplyScalar(0.8)); } solveArm(H, "R", w, hq, pole);
    for (let i = 0; i < 6; i++) { const e = distPalm(H, bar); if (Math.abs(e - 0.001) < 0.0004) break; w.addScaledVector(pal, e - 0.001); solveArm(H, "R", w, hq, pole); }
    closeOnto(H, "R", bar, ["index", "middle", "ring", "pinky"], { seg: "any", gapMM: 1, wrap: true }); fitThumb(H, "R", bar, { abd: [0, 70], ang: [0, 60], close: true, gapMM: 1 });
  } else hang("R");
  man.updateMatrixWorld(true); return bar;
};
const distPalm = (H, sh) => digitDistance(H, "R", "palm", sh, "any");
const bake = (man) => {
  const meshes = [...new Set([man.userData.mesh, man.userData.headMesh])], parts = [], head = new THREE.Box3(), v = V(0, 0, 0), n = V(0, 0, 0), b = man.userData.bones; let nape = -9, back = 9;
  const neck = wpos(b.Neck), sp = wpos(b.Spine2), hd = wpos(b.Head);
  for (const o of meshes) {
    const g = o.geometry, P = g.attributes.position, N = g.attributes.normal, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, c = P.count, p = new Float32Array(c * 3), nn = new Float32Array(c * 3), k = new Float32Array(c), nm = o.skeleton.bones.map((q) => q.name);
    const isC = nm.map((q) => (COAT.test(q) ? 1 : 0)), isH = nm.map((q) => (/Head|Eye|Jaw|Brow|Lip|Cheek|Nose/i.test(q) ? 1 : 0));
    for (let i = 0; i < c; i++) {
      let w = 0, h = 0; for (let j = 0; j < 4; j++) { const q = SI.getComponent(i, j), x = SW.getComponent(i, j); w += isC[q] * x; h += isH[q] * x; }
      v.fromBufferAttribute(P, i); n.fromBufferAttribute(N, i).multiplyScalar(0.1).add(v); o.applyBoneTransform(i, v); o.applyBoneTransform(i, n); v.applyMatrix4(o.matrixWorld); n.applyMatrix4(o.matrixWorld).sub(v).normalize();
      if (w > 0.5 && Math.abs(v.x) < 0.1 && Math.abs(v.y - sp.y) < 0.12) back = Math.min(back, v.z);
      if (h > 0.6 && v.y > hd.y + 0.02) head.expandByPoint(v); const e = Math.min(1, Math.max(0, (w - 0.3) / 0.5)); k[i] = w; v.addScaledVector(n, 0.02 * e);
      p.set([v.x, v.y, v.z], i * 3); nn.set([n.x, n.y, n.z], i * 3);
    }
    const kindOf = (mi) => { const m = o.material[mi], key = m.customProgramCacheKey?.() ?? ""; return key.startsWith("skin") ? "head" : key.startsWith("cloth") ? "body" : key === "hairEdge" ? null : "hair"; };
    for (const r of g.groups) { const kind = kindOf(r.materialIndex); if (!kind) continue; let q = parts.find((e) => e.kind === kind); if (!q) parts.push(q = { kind, map: new Map(), pos: [], nor: [], uv: [], coat: [], idx: [] });
      for (let e = r.start; e < Math.min(r.start + r.count, g.index ? g.index.count : c); e++) { const i = g.index ? g.index.getX(e) : e, U = g.attributes.uv, id = [p[i * 3], p[i * 3 + 1], p[i * 3 + 2], nn[i * 3], nn[i * 3 + 1], nn[i * 3 + 2]].map((x) => Math.round(x * 1000)).join() + "," + Math.round(U.getX(i) * 8192) + "," + Math.round(U.getY(i) * 8192);
        let t = q.map.get(id); if (t === undefined) { t = q.pos.length / 3; q.map.set(id, t); q.pos.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); q.nor.push(nn[i * 3], nn[i * 3 + 1], nn[i * 3 + 2]); q.uv.push(U.getX(i), U.getY(i)); q.coat.push(k[i]); } q.idx.push(t); } }
  }
  return { parts, neck: neck.toArray(), head: { c: head.getCenter(V(0, 0, 0)).toArray(), s: head.getSize(V(0, 0, 0)).toArray(), top: head.max.y }, back, sp: sp.toArray(), hd: hd.toArray() };
};

export const run = async (root, dst) => {
  const C = makeCast(root), need = {}; BAKE.forEach(([m, v], i) => (need[m + "_" + v] ??= [m, v, i + 1])); const J = {}, chunks = []; let off = 0;
  const put = (arr) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), at = off, pad = (4 - (b.length % 4)) % 4; chunks.push(b, Buffer.alloc(pad)); off += b.length + pad; return at; };
  for (const [key, [m, v, seed]] of Object.entries(need)) {
    const man = await loadHuman(C[m]); man.updateMatrixWorld(true); const H = initHands(man), bar = pose(man, H, v, seed);
    const r = checkHands(man, { label: key, ...(bar ? { support: [{ shape: bar, side: "R", digits: ["palm"], tips: 0 }] } : {}), colliders: [] }); console.log("HANDS", key, r.verdict, r.violations.slice(0, 8).join(" | "));
    const B = bake(man); let tri = 0;
    J[key] = { model: m, neck: B.neck, head: B.head, back: B.back, sp: B.sp, parts: B.parts.map((q) => { tri += q.idx.length / 3; return { kind: q.kind, n: q.pos.length / 3, ni: q.idx.length, pos: put(Int16Array.from(q.pos, (x) => Math.round(x * 10000))), nor: put(Int16Array.from(q.nor, (x) => Math.round(Math.max(-1, Math.min(1, x)) * 32767))), uv: put(Float32Array.from(q.uv)), coat: put(Float32Array.from(q.coat)), idx: put(Uint32Array.from(q.idx)) }; }) };
    console.log("  tris", tri, "head", JSON.stringify(B.head), "back", B.back.toFixed(3), "neck", B.neck.map((x) => x.toFixed(3)).join());
  }
  fs.writeFileSync(dst + "/figures.bin", Buffer.concat(chunks)); fs.writeFileSync(dst + "/figures.json", JSON.stringify(J)); console.log("bytes", off);
};
