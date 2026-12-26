// @ts-nocheck
// ★ V49 builder E (build 2) — THE $100, WHOLE AND TORN. Four patches of one sheet; the shader draws the print unbroken ahead of a rip's tip and a real torn edge behind it: bare white fibre
//   where the paper's core pulled away, the same line on both pieces, nicks and hanging fibres (public/tex/e50_tear.jpg, written by scratchpad/e50_tear.py).
import React from "react";
import * as THREE from "three";
import { TN, once, img } from "./f49_kit";
import * as Y from "./e50_tray";
import { place, tips, gone, S1 } from "./e50_act";
const { BW, BH, TEAR } = Y, M = 0.0046;
const PATCH = { L: [-BW / 2, TEAR[0].at + M, -BH / 2, BH / 2, [-1, 0, 0]], R: [TEAR[1].at - M, BW / 2, -BH / 2, BH / 2, [0, 1, 0]], B: [TEAR[0].at - M, TEAR[1].at + M, TEAR[2].at - M, BH / 2, [1, -1, 1]], S: [TEAR[0].at - M, TEAR[1].at + M, -BH / 2, TEAR[2].at + M, [1, -1, -1]] };
const num = (v) => (Number.isInteger(v) ? v + ".0" : String(v));
const GL = `uniform sampler2D tearT; uniform vec3 tipQ; uniform vec3 sg; varying vec2 bm;
${TEAR.map((t, i) => `float cur${i}(float q){ return ${num(t.at)}${t.w.map(([a, w, p]) => ` + ${num(a)}*sin(q*${num(w)}+${num(p)})`).join("")}; }`).join("\n")}
void rip(float s, float q, float c, float cu, float len, float row, float tq, inout float a, inout vec2 w){ if (s == 0.) return; float d = c - cu, t = smoothstep(tq-.0005, tq+.0005, q); vec2 st = vec2(q/len+.5, 1.-(row + (s > 0. ? 1. : 0.) + clamp(d/.0064+.5, .012, .988))/6.); vec3 e = texture2D(tearT, st).rgb; float far = step(.00315, abs(d)), own = step(0., d*s); e.r = mix(e.r, own, far); e.g = mix(e.g, 0., far); a = min(a, mix(step(-.0004, d*s), e.r, t)); float g = e.g*t; if (g > w.x) w = vec2(g, e.b); }`;
const mats = {}; const mat = (k) => (mats[k] ||= (() => {
  const u = { tearT: { value: null }, tipQ: { value: new THREE.Vector3(9, 9, 9) }, sg: { value: new THREE.Vector3(...PATCH[k][4]) } }; const t = img("tex/e50_tear.jpg", { srgb: false }); u.tearT.value = t;
  const m = new THREE.MeshStandardMaterial({ map: img("bill100.png"), normalMap: TN("rough_linen", 0.05, "#FFFFFF").normalMap, normalScale: new THREE.Vector2(0.14, 0.14), roughness: 0.84, side: THREE.DoubleSide, envMapIntensity: 0.45, color: "#D8E2C8", alphaTest: 0.32, alphaToCoverage: true });
  const patch = (s, depth) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 bmat; varying vec2 bm;").replace("#include <begin_vertex>", "#include <begin_vertex>\nbm = bmat;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + GL).replace("#include <map_fragment>", `#include <map_fragment>
    { float a = 1.; vec2 w = vec2(0., 1.); rip(sg.x, bm.y, bm.x, cur0(bm.y), ${num(BH)}, 0., tipQ.x, a, w); rip(sg.y, bm.y, bm.x, cur1(bm.y), ${num(BH)}, 2., tipQ.y, a, w); rip(sg.z, bm.x, bm.y, cur2(bm.x), ${num(BW)}, 4., tipQ.z, a, w); diffuseColor.a = a; ${depth ? "" : "diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.90,.875,.80)*w.y, w.x);"} }`); };
  m.onBeforeCompile = (s) => patch(s, false); const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, alphaTest: 0.32, side: THREE.DoubleSide }); dm.onBeforeCompile = (s) => patch(s, true); return { m, dm, u };
})());
const geo = (k) => once("e50bg" + k, () => { const [u0, u1, v0, v1] = PATCH[k], nx = Math.max(8, Math.round((u1 - u0) / 0.0016)), nz = Math.max(8, Math.round((v1 - v0) / 0.0013)), g = new THREE.PlaneGeometry(1, 1, nx, nz), uv = g.attributes.uv, bm = new Float32Array(uv.count * 2); for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const u = u0 + ((u1 - u0) * i) / nx, v = v0 + ((v1 - v0) * j) / nz, n = j * (nx + 1) + i; uv.setXY(n, u / BW + 0.5, 0.5 - v / BH); bm[n * 2] = u; bm[n * 2 + 1] = v; } g.setAttribute("bmat", new THREE.BufferAttribute(bm, 2)); return g; });
const Patch = ({ k, f }) => { const g = geo(k), p = g.attributes.position, b = g.attributes.bmat, { m, dm, u } = mat(k), T = tips(f); for (let i = 0; i < p.count; i++) { const q = place(k, b.getX(i), b.getY(i), f, T); p.setXYZ(i, q[0], q[1] - (k === "S" ? 0.00006 : 0), q[2]); }   /* the studio's piece lies 0.06 mm under the others where they overlap (no polygon offset: from far it sank the note into the brass) */ p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); u.tipQ.value.set(...T); return <mesh geometry={g} material={m} customDepthMaterial={dm} castShadow receiveShadow frustumCulled={false} />; };
export const Bill = ({ f }) => (<group>{["L", "R", "B"].map((k) => !gone(k, f) && <Patch key={k} k={k} f={f} />)}{f <= S1 && <Patch k="S" f={f} />}</group>);
