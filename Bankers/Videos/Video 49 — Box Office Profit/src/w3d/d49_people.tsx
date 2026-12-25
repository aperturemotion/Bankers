// @ts-nocheck
// ★ V49 builder D — THE PERFORMER: an anonymous stunt performer in a plain gray motion-capture suit (approved cast body, hood over the head,
//   Velcro bands, small reflective markers, a black flying harness with a ring on each hip), seen from behind, hung on two steel wires.
//   Nine baked keys from launch to flight (d49_bake.ts, every key passed by handcheck), blended per frame.
import React, { useMemo } from "react";
import * as THREE from "three";
import { usePeople, inst, sm, TN } from "./d49_kit";

const suitMat = (base, head) => {
  const m = base.clone(), was = base.onBeforeCompile; m.userData = head ? { skinWrap: new THREE.Vector3(0.1, 0.1, 0.1) } : {}; m.side = THREE.DoubleSide; m.sheen = 0.35; m.sheenRoughness = 0.55; m.sheenColor = new THREE.Color("#C9D2DE");
  m.normalScale.set(head ? 0.35 : 0.85, head ? 0.35 : 0.85);
  m.onBeforeCompile = (sh, r) => {
    was(sh, r);
    if (head) { sh.uniforms.uWrap = { value: new THREE.Vector3(0.1, 0.1, 0.1) }; sh.fragmentShader = sh.fragmentShader.replace("vec3(1.0, 0.86, 0.80)", "vec3(1.0)"); }   // the hood is cloth: no red skin scatter at the terminator
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCls; attribute float aMask; attribute vec3 aRest; varying vec4 vPart; varying float vMk; varying vec3 vRs;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvRs = aRest; vMk = aMask; vPart = vec4(aCls > 2.5 && aCls < 4.5 ? 1.0 : 0.0, aCls > 5.5 && aCls < 6.5 ? 1.0 : 0.0, aCls > 6.5 && aCls < 7.5 ? 1.0 : 0.0, aCls < 2.5 ? 1.0 : 0.0);");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vPart; varying float vMk; varying vec3 vRs;")
      .replace("#include <color_fragment>", `#include <color_fragment>
      { float lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); float fold = ${head ? "0.75" : "mix(smoothstep(0.12, 0.5, lm), smoothstep(0.0, 0.05, lm), vPart.x)"};
        vec3 suit = vec3(0.40, 0.42, 0.45), dark = vec3(0.06, 0.066, 0.08);
        float panel = ${head ? "0.0" : "(1.0 - vPart.w) * (1.0 - vPart.x) * smoothstep(0.115, 0.125, abs(vRs.x)) * step(vRs.y, 1.36) * step(0.98, vRs.y)"};   // the darker stretch panels down the sides
        vec3 c = mix(suit, dark * 2.1, panel * 0.7); c = mix(c, dark * 1.6, step(0.5, vPart.y)); c = mix(c, dark, step(0.5, vPart.z));
        c *= 0.66 + 0.5 * fold; float k = smoothstep(0.35, 0.65, vMk); diffuseColor.rgb = mix(diffuseColor.rgb, c, k); }`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.62, smoothstep(0.35, 0.65, vMk));");
    if (!head) sh.fragmentShader = sh.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\ngSkin = 0.0;");
  };
  m.customProgramCacheKey = () => "d49suit" + (head ? "h" : "b"); return m;
};
const lerpArr = (A, B, t) => A.map((v, i) => v + (B[i] - v) * t);
const bandGeo = (n) => { const g = new THREE.BufferGeometry(), I = []; g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n.reduce((a, b) => a + b, 0) * 4 * 3), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n.reduce((a, b) => a + b, 0) * 4 * 3), 3)); g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n.reduce((a, b) => a + b, 0) * 4 * 2), 2)); let b = 0; for (const c of n) { for (let r = 0; r < 3; r++) for (let i = 0; i < c; i++) { const j = (i + 1) % c, p = b + r * c; I.push(p + i, p + j, p + c + i, p + j, p + c + j, p + c + i); } b += c * 4; } g.setIndex(I); return g; };
/** t: 0 launch … 1 flight; at: the pelvis; yaw / roll of the whole body; top: where the wires run through their pulleys */
export const Performer = ({ t, at, yaw = Math.PI, roll = 0, tops = [[-0.4, 13.2, -0.4], [0.4, 13.2, -0.4]] }) => {
  const B = usePeople();
  const o = useMemo(() => {
    if (!B) return null; const q = B.perf, body = new THREE.Group();
    const parts = q.parts.map((p) => { const g = p.g.clone(); g.attributes.position = new THREE.BufferAttribute(new Float32Array(p.n * 3), 3); g.attributes.normal = new THREE.BufferAttribute(new Float32Array(p.n * 3), 3); const m = new THREE.Mesh(g, suitMat(p.mat, p.kind === "head")); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; body.add(m); return { p, g }; });
    const isH = (l) => /hip|leg/.test(l.n), soft = q.bands.filter((l) => !isH(l)), harn = q.bands.filter(isH), mk = (L, mat) => { const g = bandGeo(L.map((l) => l.k[0].p.length / 3)), m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; body.add(m); return { L, g }; };
    const strap = TN("Fabric030", 0.06, "#2B3038", { rough: 0.95, ns: 1.2, _: "strap" }).clone(); strap.side = THREE.DoubleSide; const web = TN("Fabric030", 0.05, "#14171C", { rough: 0.7, ns: 1.4, _: "web" }).clone(); web.side = THREE.DoubleSide;
    const nM = q.marks[0].length / 6, id = Array.from({ length: nM }, () => new THREE.Matrix4());
    const ball = inst(new THREE.SphereGeometry(1, 12, 9), new THREE.MeshPhysicalMaterial({ color: "#C6CBD2", roughness: 0.42, metalness: 0.15, clearcoat: 0.4 }), id), foot = inst(new THREE.CylinderGeometry(1, 1.15, 1, 12), new THREE.MeshStandardMaterial({ color: "#17191E", roughness: 0.6 }), id); body.add(ball, foot);
    const steel = new THREE.MeshStandardMaterial({ color: "#C9D0DA", roughness: 0.3, metalness: 0.9 }), rings = [0, 1].map(() => { const g = new THREE.Group(), a = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.006, 8, 20), steel), c = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.0045, 8, 20), steel), s = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.012, 0.07, 10), steel); a.position.y = 0; c.scale.set(0.75, 1.9, 1); c.position.y = 0.055; c.rotation.y = Math.PI / 2; s.position.y = 0.125; g.add(a, c, s); g.traverse((x) => (x.castShadow = true)); return g; });
    const wires = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 1, 8), steel); m.castShadow = true; m.frustumCulled = false; return m; });
    return { q, body, parts, bands: [mk(soft, strap), mk(harn, web)], ball, foot, rings, wires };
  }, [B]);
  if (!o) return null;
  const K = o.q.keys, u = Math.max(0, Math.min(K - 1.0001, t * (K - 1))), a = Math.floor(u), w = u - a;
  for (const { p, g } of o.parts) { const P = g.attributes.position.array, N = g.attributes.normal.array, L = p.n * 3, s = a * L, e = s + L; for (let i = 0; i < L; i++) { P[i] = p.pos[s + i] + (p.pos[e + i] - p.pos[s + i]) * w; N[i] = p.nor[s + i] + (p.nor[e + i] - p.nor[s + i]) * w; } g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; }
  let hipL = null, hipR = null;
  for (const { L, g } of o.bands) { const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv.array; let v = 0;
    for (const l of L) { const A = l.k[a], Bk = l.k[a + 1], ax = lerpArr(A.ax, Bk.ax, w), p = lerpArr(A.p, Bk.p, w), d = lerpArr(A.d, Bk.d, w), n = p.length / 3, out = l.n === "hip" ? 0.017 : /leg/.test(l.n) ? 0.010 : 0.006;
      for (const [k, off] of [[-1, -0.002], [-0.92, out], [0.92, out], [1, -0.002]]) for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) { P[v * 3 + c] = p[i * 3 + c] + d[i * 3 + c] * off + ax[c] * l.w * k; N[v * 3 + c] = d[i * 3 + c]; } U[v * 2] = (i / n) * 0.6; U[v * 2 + 1] = k * l.w; v++; }
      if (l.n === "hip") { const g2 = (i) => [0, 1, 2].map((c) => p[i * 3 + c] + d[i * 3 + c] * 0.034); hipL = g2(Math.round(n / 4)); hipR = g2(Math.round((3 * n) / 4)); } }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.attributes.uv.needsUpdate = true; }
  const mk = lerpArr(o.q.marks[a], o.q.marks[a + 1], w), Y = new THREE.Vector3(0, 1, 0), D = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
  for (let i = 0; i < mk.length / 6; i++) { const c = mk.slice(i * 6, i * 6 + 3); D.fromArray(mk, i * 6 + 3).normalize(); Q.setFromUnitVectors(Y, D); const at2 = (h) => new THREE.Vector3(c[0] + D.x * h, c[1] + D.y * h, c[2] + D.z * h); o.ball.setMatrixAt(i, M.compose(at2(0.0155), Q, new THREE.Vector3(0.0092, 0.0092, 0.0092))); o.foot.setMatrixAt(i, M.compose(at2(0.007), Q, new THREE.Vector3(0.0085, 0.008, 0.0085))); }
  o.ball.instanceMatrix.needsUpdate = o.foot.instanceMatrix.needsUpdate = true;
  const W = new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, roll)), new THREE.Vector3(1, 1, 1));
  const hips = [hipL, hipR].map((h) => new THREE.Vector3(...h).applyMatrix4(W)).sort((p, q) => p.x - q.x);
  return (
    <group>
      <group matrixAutoUpdate={false} matrix={W}><primitive object={o.body} /></group>
      {hips.map((h, i) => { const T = new THREE.Vector3(...tops[i]), d = T.clone().sub(h), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(Y, d.clone().normalize()), c = h.clone().add(T).multiplyScalar(0.5);
        return <React.Fragment key={i}><primitive object={o.rings[i]} position={h.toArray()} quaternion={q.toArray()} /><primitive object={o.wires[i]} position={c.toArray()} quaternion={q.toArray()} scale={[1, L, 1]} /></React.Fragment>; })}
    </group>
  );
};
