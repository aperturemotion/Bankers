// @ts-nocheck
// ★ V49 hook v3 — offline bake of the packed theater's audience. Run: node scratchpad/a52_bake_run.mjs
//   Rocketbox motions (MIT): sitting, clapping (upper body over the seated legs), getting up from a chair, cheering; blended on the joints, frame by frame at the film's 30 fps.
//   -> public/a52_people/cast.bin + cast.json (one skinned mesh a model, bone palettes of 15 performances)
import * as THREE from "three"; import fs from "fs"; import { FBXLoader } from "three/addons/loaders/FBXLoader.js";
import { loadHuman, wpos, rotateWorld } from "../src/people/human.js"; import { makeCast } from "../src/people/cast.js"; import { initHands, applyHandPose } from "../src/people/hands.js";
import { SB, COATB } from "../src/w3d/b50_who"; import { VARS, F0, NF, RISE, MORE } from "../src/w3d/a52_who";
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), AN = "/home/user/rb_seat/", log = (...a) => process.stdout.write(a.join(" ") + "\n");
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), sm = (t) => { t = cl(t, 0, 1); return t * t * (3 - 2 * t); };
const short = (n) => n.replace(/^.*Bip01_?/, "") || "Root", bi = (n) => { const k = SB.indexOf(short(n)); return k >= 0 ? k : SB.indexOf("Head"); };
/** the figure as one list of corners: bind position (m), normal, uv, coat weight, 4 bones + weights, per part (skin, cloth, hair) */
const readMesh = (man) => {
  const parts = [], v = V(), n = V(), full = [];
  for (const o of new Set([man.userData.mesh, man.userData.headMesh])) {
    const g = o.geometry, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, nm = o.skeleton.bones.map((b) => b.name), map = nm.map(bi), isC = nm.map((q) => (COATB.test(q) ? 1 : 0)), NM = new THREE.Matrix3();
    const kindOf = (mi) => { const m = o.material[mi], key = m.customProgramCacheKey?.() ?? ""; return key.startsWith("skin") ? "head" : key.startsWith("cloth") ? "body" : key === "hairEdge" ? null : "hair"; };
    for (const r of g.groups) { const kind = kindOf(r.materialIndex); if (!kind) continue; let q = parts.find((e) => e.kind === kind); if (!q) parts.push((q = { kind, map: new Map(), pos: [], nor: [], uv: [], coat: [], si: [], sw: [], idx: [] }));
      for (let e = r.start; e < Math.min(r.start + r.count, g.index ? g.index.count : P.count); e++) { const i = g.index ? g.index.getX(e) : e;
        v.fromBufferAttribute(P, i); o.applyBoneTransform(i, v); v.applyMatrix4(o.matrixWorld); n.fromBufferAttribute(N, i).transformDirection(o.matrixWorld);
        const id = [v.x, v.y, v.z].map((x) => Math.round(x * 5000)).join() + "," + [n.x, n.y, n.z].map((x) => Math.round(x * 60)).join() + "," + Math.round(U.getX(i) * 8192) + "," + Math.round(U.getY(i) * 8192);
        let t = q.map.get(id);
        if (t === undefined) { t = q.pos.length / 3; q.map.set(id, t); q.pos.push(v.x, v.y, v.z); q.nor.push(n.x, n.y, n.z); q.uv.push(U.getX(i), U.getY(i));
          const w = new Map(); let c = 0, s = 0; for (let j = 0; j < 4; j++) { const x = SW.getComponent(i, j); if (x <= 0) continue; const b = SI.getComponent(i, j); w.set(map[b], (w.get(map[b]) || 0) + x); c += isC[b] * x; s += x; }
          const L = [...w].sort((a, b) => b[1] - a[1]).slice(0, 4), S = L.reduce((a, e) => a + e[1], 0); while (L.length < 4) L.push([0, 0]); q.si.push(...L.map((e) => e[0])); q.sw.push(...L.map((e) => e[1] / S)); q.coat.push(c / s); }
        q.idx.push(t); } }
  }
  return parts;
};

const CL = {}; const clip = async (name) => (CL[name] ??= await (async () => { const src = await new FBXLoader().loadAsync(AN + name + ".max.fbx"), sb = {}; src.traverse((o) => { sb[o.name] = o; }); const c = src.animations[0], mx = new THREE.AnimationMixer(src); mx.clipAction(c).play(); return { D: c.duration, sb, at: (t) => mx.setTime(cl(t, 0, c.duration - 1e-4)) }; })());
const FEM = new Set(["secretary", "longhair", "bob"]); const FACE = /Eye|Jaw|Lip|Tongue|Mouth|Masseter|Caninus|Cheek|brow|Nose|Finger/i, UP = /Spine1|Spine2|Neck|Head|Clavicle|UpperArm|Forearm|Hand/;
export const run = async (root, dst) => {
  console.log = () => {}; console.warn = () => {}; const CA = { ...makeCast(root) }; for (const [k, v] of Object.entries(MORE)) CA[k] = { ...v, base: v.base.replace("NEW/", "/home/user/rb_seat/new/") }; const J = { nf: NF, f0: F0, nb: SB.length, models: {}, vars: [] }, chunks = []; let off = 0;
  const put = (arr) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), pad = (4 - (b.length % 4)) % 4, at = off; chunks.push(b, Buffer.alloc(pad)); off += b.length + pad; return at; };
  const men = {};
  for (const VV of VARS) {
    const m = VV.model; let M = men[m];
    if (!M) { const man = await loadHuman(CA[m]); man.updateMatrixWorld(true); const b = man.userData.bones, H = initHands(man), inv = SB.map((n) => b[n].matrixWorld.clone().invert()), parts = readMesh(man); applyHandPose(H, "L", "relaxed"); applyHandPose(H, "R", "relaxed"); const fin = Object.keys(b).filter((n) => /Finger/.test(n)).map((n) => [n, b[n].quaternion.clone()]);
      M = men[m] = { man, b, inv, fin }; let tri = 0; J.models[m] = { parts: parts.map((q) => { tri += q.idx.length / 3; return { kind: q.kind, n: q.pos.length / 3, ni: q.idx.length, pos: put(Int16Array.from(q.pos, (x) => Math.round(x * 10000))), nor: put(Int16Array.from(q.nor, (x) => Math.round(cl(x, -1, 1) * 32767))), uv: put(Float32Array.from(q.uv)), coat: put(Uint8Array.from(q.coat, (x) => Math.round(x * 255))), si: put(Uint8Array.from(q.si)), sw: put(Uint16Array.from(q.sw, (x) => Math.round(x * 65535))), idx: put(Uint32Array.from(q.idx)) }; }), tri }; }
    const { man, b, inv, fin } = M, S = await clip(VV.sit), U = await clip(FEM.has(m) ? "f_sit_stand_up_chair_01" : "m_sit_stand_up_chair_01"), C = await clip(VV.cheer), K = VV.clap ? await clip(VV.clap) : null, f1 = FEM.has(m) ? 0.9 : 0.5;
    const PAL = new Float32Array(NF * SB.length * 12), q = new THREE.Quaternion(), rep = []; let floor = 9;
    U.at(U.D); const end = U.sb.Bip01.position.clone(), g0 = (C.at(0), C.sb.Bip01.position.clone());
    for (let i = 0; i < NF; i++) {
      const f = F0 + i, t = (f - RISE) / 30, tu = f1 + Math.max(0, t) * 1.7 * VV.sp, rise = sm((f - RISE + 5) / 9), ts = VV.s0 + (f - F0) / 30, tc = VV.c0 + Math.max(0, t - 0.15) * VV.sp * 1.05, ka = sm((f - RISE - 3) / 13), kl = sm((tu - U.D + 0.55) / 0.55);
      S.at(ts); U.at(tu); C.at(tc); if (K) K.at(1.2 + (f - F0) / 30);
      for (const n of Object.keys(b)) { if (FACE.test(n)) continue; const nm = n === "Root" ? "Bip01" : "Bip01_" + n, s = S.sb[nm], u = U.sb[nm], c = C.sb[nm]; if (!s || !u || !c) continue; q.copy(s.quaternion); if (K && UP.test(n)) q.slerp(K.sb[nm].quaternion, /Spine|Neck|Head/.test(n) ? 0.5 : 1); q.slerp(u.quaternion, rise); q.slerp(c.quaternion, UP.test(n) ? ka : kl); b[n].quaternion.copy(q); }
      for (const [n, fq] of fin) b[n].quaternion.copy(fq);
      const p = S.sb.Bip01.position.clone().lerp(U.sb.Bip01.position, rise), pc = C.sb.Bip01.position.clone().sub(g0).add(end); p.lerp(pc, kl); b.Root.position.set(p.x, p.y - 0.4, p.z); man.updateMatrixWorld(true);
      rotateWorld(b.Head, V(1, 0, 0), -7); man.updateMatrixWorld(true);   // up at the screen
      SB.forEach((n, j) => { const e = b[n].matrixWorld.clone().multiply(inv[j]).elements; PAL.set([e[0], e[4], e[8], e[12], e[1], e[5], e[9], e[13], e[2], e[6], e[10], e[14]], (i * SB.length + j) * 12); });
      if (i % 16 === 0) { const h = wpos(b.Pelvis), a = wpos(b.L_Hand), r = wpos(b.R_Hand), ft = wpos(b.L_Foot), hd = wpos(b.Head); floor = Math.min(floor, ft.y); rep.push(`${f}:${h.y.toFixed(2)}/${h.z.toFixed(2)} h ${a.y.toFixed(2)},${r.y.toFixed(2)} hd ${hd.y.toFixed(2)}`); }
    }
    J.vars.push({ model: m, pal: put(PAL) }); log(m, VV.cheer, rep.join(" | "), "foot", floor.toFixed(2));
  }
  fs.mkdirSync(dst + "/public/a52_people", { recursive: true }); fs.writeFileSync(dst + "/public/a52_people/cast.bin", Buffer.concat(chunks)); fs.writeFileSync(dst + "/public/a52_people/cast.json", JSON.stringify(J)); log("MB", (off / 1e6).toFixed(1), JSON.stringify(Object.fromEntries(Object.entries(J.models).map(([k, v]) => [k, v.tri]))));
};
