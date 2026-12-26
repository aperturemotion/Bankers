// @ts-nocheck
// ★ V49 builder E (build 2) — THE TICKET CLERK: the approved cast's "secretary" (Rocketbox, MIT) with her own body, knitted jacket, neck and arms, posed offline along the way of the hand that pushes the bill
//   (scratchpad/e50_clerk.ts). The film blends the poses by where that hand is, so arm and hand are one at every frame; the other hand rests on the counter. An usher of an old movie palace: the
//   knit dyed burgundy in the shader, gold piping drawn into the cloth, buttons and a badge pinned to it, a pillbox cap. She looks down at the bill and nods as it goes over the lip.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { makeSkinMaterial, makeClothMaterial, makeHairMaterials } from "../people/human.js";
import { makeCast } from "../people/cast.js";
import { canvasTex } from "./kit";
import { fit } from "./f49_kit";
import * as A from "./e50_act";
import { NECK } from "./e50_who";
const MAPS = "a49_people/", DIR = "e50_people/"; let _C = null, _P = null;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), e3 = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
// gold piping and a dark neck band, in the knit's own UV (1024 map; the coordinates are those of f011_body_color)
const pipeT = () => canvasTex("e50_pipe", 2048, 2048, (c, w) => { const k = w / 810; c.fillStyle = "#000"; c.fillRect(0, 0, w, w); c.save(); c.scale(k, k); c.lineCap = c.lineJoin = "round"; c.strokeStyle = "#F00"; c.lineWidth = 2.3;
  const path = (p, close) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (close) c.closePath(); c.stroke(); };
  c.beginPath(); c.moveTo(405, 519); c.quadraticCurveTo(372, 480, 362, 440); c.quadraticCurveTo(361, 400, 405, 393); c.quadraticCurveTo(449, 400, 448, 440); c.quadraticCurveTo(438, 480, 405, 519); c.stroke();
  for (const s of [-1, 1]) { path([[405 + s * 27, 497], [405 + s * 27, 700]]); path([[405 + s * 82, 414], [405 + s * 345, 414]]); } path([[296, 598], [514, 598]]); c.restore(); });
const dye = (base) => { const m = base.clone(), was = base.onBeforeCompile, t = pipeT(); m.map = base.map; m.userData = {}; m.side = THREE.DoubleSide; if (m.sheenColor) { m.sheenColor.set("#7A2434"); m.sheen = 0.4; }
  m.onBeforeCompile = (sh, r) => { was(sh, r); sh.uniforms.pT = { value: t }; sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vPu;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPu = uv;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vPu; uniform sampler2D pT; float gPipe;").replace("#include <color_fragment>", `#include <color_fragment>
      { float lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); vec3 ct = vec3(0.205, 0.0075, 0.021) * (0.30 + 5.2 * min(lm, 0.24)); gPipe = smoothstep(0.35, 0.65, texture2D(pT, vPu).r) * (1.0 - gSkin); float bl = step(0.44, vPu.x) * step(vPu.x, 0.56) * step(0.38, vPu.y) * step(vPu.y, 0.52) * gSkin; diffuseColor.rgb = mix(mix(ct, diffuseColor.rgb, gSkin), vec3(0.90, 0.58, 0.20), gPipe); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.77, 0.72), bl); gSkin *= 1.0 - bl; }`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 0.34, gPipe);").replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n metalnessFactor = mix(metalnessFactor, 0.75, gPipe);"); };
  m.customProgramCacheKey = () => "e50clerk" + base.customProgramCacheKey(); return m; };
/** the skin under the collar line is a white blouse with a stitched stand collar (aCol = metres above that line) */
const blouse = (m) => { const was = m.onBeforeCompile, k0 = m.customProgramCacheKey(); m.onBeforeCompile = (sh, r) => { was.call(m, sh, r); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCol; varying float vCol2;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvCol2 = aCol;");
  sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vCol2;").replace("#include <color_fragment>", `#include <color_fragment>
      { float bl = 1.0 - smoothstep(-0.0004, 0.0004, vCol2); float st = 1.0 - 0.35 * (1.0 - smoothstep(0.0004, 0.0010, abs(vCol2 + 0.0030))) - 0.45 * (1.0 - smoothstep(0.0006, 0.0014, abs(vCol2 + 0.0260))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.77, 0.72) * st, bl); }`); }; m.customProgramCacheKey = () => "e50blouse" + k0; return m; };
const load = () => (_P ??= (async () => {
  const [J, buf] = await Promise.all([fetch(staticFile(DIR + "clerk.json")).then((r) => r.json()), fetch(staticFile(DIR + "clerk.bin")).then((r) => r.arrayBuffer())]);
  const c = makeCast("").secretary, H = c.headFrom || c, L = new THREE.TextureLoader(), jobs = [], tex = (n, srgb) => { let ok, no; jobs.push(new Promise((a, b) => { ok = a; no = b; })); const t = L.load(staticFile(MAPS + n), ok, undefined, () => no(new Error("map " + n))); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; return t; };
  const M = { head: blouse(makeSkinMaterial({ map: tex(H.head.map, true), normalMap: tex(H.head.normal), specMap: tex(H.head.spec) })), body: dye(makeClothMaterial({ map: tex(c.body.map, true), normalMap: tex(c.body.normal), specMap: tex(c.body.spec), ...(c.cloth || {}) })), hair: makeHairMaterials({ map: tex(H.hair, true), tint: H.hairTint || [1, 1, 1] })[0] }; await Promise.all(jobs);
  const parts = J.parts.map((p) => { const P = p.pos.map((o) => new Int16Array(buf, o, p.n * 3)), N = p.nor.map((o) => new Int8Array(buf, o, p.n * 3)), uv = new Float32Array(buf, p.uv, p.n * 2), head = new Float32Array(buf, p.head, p.n), idx = new Uint32Array(buf, p.idx, p.ni), g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p.n * 3), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(p.n * 3), 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(idx, 1)); if (p.kind === "head") { const nk = J.neck[0]; g.setAttribute("aCol", new THREE.BufferAttribute(Float32Array.from({ length: p.n }, (_, j) => P[0][j * 3 + 1] / 20000 - (nk[1] + 0.018 - 0.35 * (P[0][j * 3 + 2] / 20000 - nk[2]))), 1)); } return { kind: p.kind, n: p.n, P, N, uv, head, idx, g, mat: M[p.kind] }; });
  _C = { J, parts }; return _C; })());
/** the pose at frame f: written into the geometries; returns the head's own turn (for the cap) */
const nodOf = (f) => ({ x: 0.075 * e3((f - A.SLA) / 12) * (1 - e3((f - A.SLA - 16) / 14)) + 0.012 * Math.sin(f * 0.07), y: 0.045 * Math.sin(f * 0.045 + 1), z: 0.012 * Math.sin(f * 0.05) });
const pose = (C, f) => { const zz = C.J.z, h = A.hands(f).find((q) => q.id === "S"), z = h ? h.p[2] : zz[zz.length - 1]; let i = 0; while (i < zz.length - 2 && z > zz[i + 1]) i++; const t = Math.max(0, Math.min(1, (z - zz[i]) / (zz[i + 1] - zz[i]))), n = nodOf(f), R = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(n.x, n.y, n.z)), nk = C.J.neck[i].map((x, k) => x + (C.J.neck[i + 1][k] - x) * t), c = V3(...nk), v = V3(0, 0, 0), w = V3(0, 0, 0);
  for (const q of C.parts) { const a = q.P[i], b = q.P[i + 1], na = q.N[i], nb = q.N[i + 1], p = q.g.attributes.position.array, o = q.g.attributes.normal.array; for (let j = 0; j < q.n; j++) { const k = j * 3; v.set(a[k] + (b[k] - a[k]) * t, a[k + 1] + (b[k + 1] - a[k + 1]) * t, a[k + 2] + (b[k + 2] - a[k + 2]) * t).multiplyScalar(1 / 20000); const e = q.head[j]; if (e > 0.001) { w.copy(v).sub(c).applyMatrix4(R).add(c); v.lerp(w, e); } p[k] = v.x; p[k + 1] = v.y; p[k + 2] = v.z; o[k] = na[k] + (nb[k] - na[k]) * t; o[k + 1] = na[k + 1] + (nb[k + 1] - na[k + 1]) * t; o[k + 2] = na[k + 2] + (nb[k + 2] - na[k + 2]) * t; const l = Math.hypot(o[k], o[k + 1], o[k + 2]) || 1; o[k] /= l; o[k + 1] /= l; o[k + 2] /= l; } q.g.attributes.position.needsUpdate = q.g.attributes.normal.needsUpdate = true; }
  return { n, neck: nk }; };
/** a thing pinned to the knit at a point of its map (x, y in the 810 px drawing above): place and orientation follow the cloth */
const tri = new Map(); const pin = (C, x, y) => { const q = C.parts.find((p) => p.kind === "body"), U = q.uv, I = q.idx, u = x / 810, v = 1 - y / 810, id = x + "|" + y; let T = tri.get(id);
  if (!T) { let best = 9; for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i], I[i + 1], I[i + 2]], ax = U[a * 2], ay = U[a * 2 + 1], bx = U[b * 2] - ax, by = U[b * 2 + 1] - ay, cx = U[c * 2] - ax, cy = U[c * 2 + 1] - ay, d = bx * cy - by * cx; if (Math.abs(d) < 1e-9) continue; const s = ((u - ax) * cy - (v - ay) * cx) / d, t = (bx * (v - ay) - by * (u - ax)) / d, out = Math.max(0, -s) + Math.max(0, -t) + Math.max(0, s + t - 1); if (out < best) { best = out; T = [a, b, c, s, t]; } } tri.set(id, T); }
  const P = q.g.attributes.position.array, N = q.g.attributes.normal.array, [a, b, c, s, t] = T, mix = (Q) => V3(...[0, 1, 2].map((k) => Q[a * 3 + k] * (1 - s - t) + Q[b * 3 + k] * s + Q[c * 3 + k] * t)); const n = mix(N).normalize(), X = V3(0, 1, 0).cross(n).normalize(), Y = n.clone().cross(X); return new THREE.Matrix4().makeBasis(X, Y, n).setPosition(mix(P)); };
const lathe = (pts, n = 48) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n), braid = (y, r) => new THREE.TorusGeometry(r, 0.0030, 10, 64).rotateX(Math.PI / 2).translate(0, y, 0);
const CAP = lathe([[0.0001, 0.0555], [0.060, 0.0545], [0.0735, 0.0515], [0.0765, 0.0465], [0.0770, 0.030], [0.0785, 0.0], [0.0750, -0.004]]), BR = [braid(0.004, 0.0785), braid(0.0125, 0.0780), braid(0.0475, 0.0755)], BTN = new THREE.SphereGeometry(0.0085, 20, 12), PL = new THREE.BoxGeometry(0.060, 0.022, 0.0025), PR = new THREE.PlaneGeometry(0.056, 0.0185);
const badge = () => canvasTex("e50_badge", 768, 254, (c, w, h) => { c.fillStyle = "#D9AE5E"; c.fillRect(0, 0, w, h); c.strokeStyle = "#5A3410"; c.lineWidth = 8; c.strokeRect(14, 14, w - 28, h - 28); fit(c, "TICKETS", w / 2, 174, 140, w * 0.8, { color: "#3A1C08", track: 0.08 }); });
export const Clerk = ({ f, cloth, gold, brass }) => {
  const [ok, setOk] = useState(!!_C), advance = useThree((s) => s.advance), bm = useMemo(() => new THREE.MeshStandardMaterial({ map: badge(), roughness: 0.4, metalness: 0.2 }), []), cm = useMemo(() => { const m = cloth.clone(); m.side = THREE.DoubleSide; return m; }, [cloth]);
  useEffect(() => { if (_C) { setOk(true); return undefined; } const h = delayRender("e50: the clerk", { timeoutInMilliseconds: 230000 }); load().then(() => { setOk(true); requestAnimationFrame(() => requestAnimationFrame(() => { try { advance(performance.now(), true); } catch (e) {} continueRender(h); })); }, (e) => { console.error("e50 clerk", e); continueRender(h); }); return undefined; }, []);
  if (!ok || !_C || f > A.ISNT2) return null; const K = pose(_C, f), at = (m, g, mat, dz, s = [1, 1, 1], k) => <mesh key={k} geometry={g} material={mat} matrixAutoUpdate={false} matrix={m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, dz)).scale(V3(...s))} castShadow />;
  const right = pin(_C, 452, 528).elements[12] > 0 ? 1 : -1, bg = pin(_C, 405 + right * 50, 524);
  return (<group>{_C.parts.map((q) => <mesh key={q.kind} geometry={q.g} material={q.mat} castShadow receiveShadow frustumCulled={false} />)}
    {[-1, 1].flatMap((s) => [518, 546, 574].map((y) => at(pin(_C, 405 + s * 17, y), BTN, brass, 0.0005, [1, 1, 0.55], s + "" + y)))}
    {at(bg, PL, brass, 0.0045, [1, 1, 1], "pl")}{at(bg, PR, bm, 0.0061, [1, 1, 1], "pr")}
    <group position={K.neck} rotation={[K.n.x, K.n.y, K.n.z]}><group position={[0.004, 0.221, 0.047]} rotation={[0.34, 0, -0.10]} scale={[1.10, 1.22, 1.20]}><mesh geometry={CAP} material={cm} castShadow receiveShadow />{BR.map((g, i) => <mesh key={i} geometry={g} material={gold} castShadow />)}<mesh geometry={BTN} material={brass} position={[0, 0.026, 0.0775]} castShadow /></group></group>
  </group>);
};
