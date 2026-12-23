// @ts-nocheck
// ★ V48 builder D — THE LAND both roads run through: the air (fog, sky, image light, set only inside the station's own window), snow-covered
//   ground and slushy asphalt blended in one shader from two real PBR sets, snow-laden firs (instanced), lights' glows and road pools.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { T } from "./d48_pbr";

const HOUSE_ENV = 0.55;
/** the station's own air, only while its pictures are on (a cut shot is first seen on start + 1) */
export const Air = ({ on, density, color, env }) => {
  const { scene } = useThree();
  useFrame(() => {
    if (!on) { if (scene.environmentIntensity === env) scene.environmentIntensity = HOUSE_ENV; return; }
    if (scene.fog) { scene.fog.density = density; scene.fog.color.set(color); }
    if (scene.background?.isColor) scene.background.set(color);
    scene.environmentIntensity = env;
  }, -2);
  React.useEffect(() => () => { if (scene.environmentIntensity === env) scene.environmentIntensity = HOUSE_ENV; }, []);
  return null;
};
// tiling value noise (deterministic), 0…1
const vn = (x, y, p, s) => { const h = (i, j) => rnd(((i % p) + p) % p * 57 + (((j % p) + p) % p) * 131 + s * 977); const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
export const fbmT = (x, y, p, s = 0, oct = 4) => { let t = 0, a = 0.5, n = 0; for (let o = 0; o < oct; o++) { t += a * vn(x * (1 << o), y * (1 << o), p << o, s + o); n += a; a *= 0.5; } return t / n; };
const noiseTex = () => { const t = canvasTex("d48_noise", 512, 512, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = Math.round(255 * Math.min(1, Math.max(0, (fbmT((x / w) * 8, (y / h) * 8, 8, 3, 5) - 0.5) * 1.7 + 0.5))), o = (y * w + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = v; im.data[o + 3] = 255; } c.putImageData(im, 0, 0); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t; };
/** two real ground sets in one surface: `base` under `top` (snow), mixed by the vertex attribute aSnow (0…1) broken up by noise; wet = how
 *  much smoother the bare part is (melt water in the wheel tracks). Geometry UVs in metres. */
export const mixMat = (base, tile, top, tileTop, o = {}) => {
  const m = T(base, tile, { color: o.color ?? "#FFFFFF", rough: 1, ns: o.ns ?? 1, extra: { _k: 1 } }).clone(), S = T(top, tileTop, { ns: o.nsTop ?? 1 });
  m.userData.k = { value: tile / tileTop };
  m.onBeforeCompile = (s) => {
    s.uniforms.tSn = { value: S.map }; s.uniforms.tSnN = { value: S.normalMap }; s.uniforms.tNo = { value: noiseTex() }; s.uniforms.kT = { value: 1 / tileTop }; s.uniforms.cSn = { value: new THREE.Color(o.snow ?? "#FFFFFF") };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aSnow; varying float vSn; varying vec2 vMt;").replace("#include <uv_vertex>", "#include <uv_vertex>\nvSn = aSnow; vMt = uv;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D tSn; uniform sampler2D tSnN; uniform sampler2D tNo; uniform float kT; uniform vec3 cSn; varying float vSn; varying vec2 vMt; float gSn;")
      .replace("#include <map_fragment>", `#include <map_fragment>
        float n1 = texture2D(tNo, vMt * ${(o.nk ?? 0.11).toFixed(3)}).r, n2 = texture2D(tNo, vMt * ${((o.nk ?? 0.11) * 7.3).toFixed(3)}).r;
        gSn = smoothstep(0.42, 0.62, vSn + (n1 - 0.5) * 0.55 + (n2 - 0.5) * 0.35);
        vec3 sn = max(texture2D(tSn, vMt * kT).rgb, vec3(0.40, 0.415, 0.44) * (0.92 + 0.16 * n2)) * 1.35 * cSn * (0.86 + 0.28 * n1);   // the scan's dark cracks are filled: fresh snow
        diffuseColor.rgb = mix(diffuseColor.rgb * (0.75 + 0.5 * n1), sn, gSn);`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor * mix(1.0, ${(o.wet ?? 0.6).toFixed(2)}, n1), 0.92, gSn);`)
      .replace("#include <normal_fragment_maps>", `vec3 mapN = mix(texture2D(normalMap, vNormalMapUv).xyz, texture2D(tSnN, vMt * kT).xyz, gSn) * 2.0 - 1.0; mapN.xy *= normalScale; normal = normalize(tbn * mapN);`);
  };
  m.customProgramCacheKey = () => "d48mix" + base + top + JSON.stringify(o);
  return m;
};
/** a surface over a (u, v) grid: pt(i, j) → { p: [x, y, z], uv: [m, m], s: snow } */
export const gridGeo = (nu, nv, pt) => {
  const P = [], U = [], S = [], I = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const q = pt(i, j); P.push(...q.p); U.push(...q.uv); S.push(q.s ?? 0); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("aSnow", new THREE.Float32BufferAttribute(S, 1)); g.setIndex(I); g.computeVertexNormals();
  return g;
};
/** fresh snow on things (caps, roofs): the scan's dark cracks filled */
const SN = {}; export const snowMat = (tile = 1.4) => (SN[tile] ??= (() => { const m = T("snow_02", tile, { color: "#F2F6FC" }).clone(); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "vec4 sm = texture2D(map, vMapUv); diffuseColor.rgb *= max(sm.rgb, vec3(0.42, 0.435, 0.46)) * 1.35;"); }; m.customProgramCacheKey = () => "d48snow"; return m; })());
/** road paint: lifted a little more with distance and depth-biased, so far lane lines never fight the asphalt */
export const lift = (o, d) => 0.012 + 1.6e-6 * d * d;
export const paintMat = (color) => { const m = T("concrete_floor_worn_001", 1.5, { color, rough: 0.78 }).clone(); m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -6; return m; };
/** ground: receives shadows, never casts (a huge caster would only blur the map) */
export const Ground = ({ geo, mat, order = 0 }) => <mesh geometry={geo} material={mat} receiveShadow castShadow={false} userData={{ noShadow: true }} frustumCulled={false} renderOrder={order} />;

// ── the sky: a dome whose foot is the fog's own colour, with real broken cloud (fbm), un-tone-mapped so land and sky meet cleanly ──────
export const SkyDome = ({ id, top, mid, foot, cloud, cloudA = 0.5, sun = null, stars = 0, r = 420, glow = null }) => {
  const tex = useMemo(() => canvasTex("d48_sky_" + id, 2048, 1024, (c, w, h) => {
    const C = (x) => new THREE.Color(x).convertLinearToSRGB(), a = C(top), b = C(mid), d = C(foot), cl = C(cloud), im = c.createImageData(w, h), D = im.data, t = new THREE.Color();
    const ss = (p, q, x) => { const k = Math.min(1, Math.max(0, (x - p) / (q - p))); return k * k * (3 - 2 * k); };
    for (let y = 0; y < h; y++) {
      const el = 1 - y / (h / 2);                          // 1 zenith … 0 horizon … −1
      for (let x = 0; x < w; x++) {
        const e = Math.max(0, el); if (e < 0.32) t.copy(d).lerp(b, ss(0.03, 0.32, e)); else t.copy(b).lerp(a, ss(0.32, 0.95, e));
        if (el > 0.02) { const k = 1 / (0.12 + e), n = fbmT((x / w) * 24, y / h * 7 * (0.6 + k * 0.25), 24, 7, 5), m = ss(0.42, 0.7, n) * ss(0.03, 0.16, el) * cloudA; t.lerp(cl, m); }
        if (sun) { const dx = (x / w - sun[0]) * 6.283, dy = el * 1.57 - sun[1], g = Math.exp(-(dx * dx + dy * dy * 2.2) / sun[2]); t.lerp(C(sun[3]), g * sun[4]); }
        if (glow) { const dx = (x / w - glow[0]) * 6.283, g = Math.exp(-dx * dx / glow[1]) * Math.exp(-Math.max(0, el) / 0.09); t.lerp(C(glow[2]), g * glow[3]); }
        const o = (y * w + x) * 4, dn = (rnd(x * 1.3 + y * 7.7) - 0.5) * 1.6; D[o] = t.r * 255 + dn; D[o + 1] = t.g * 255 + dn; D[o + 2] = t.b * 255 + dn; D[o + 3] = 255;
      }
    }
    c.putImageData(im, 0, 0);
    for (let i = 0; i < stars; i++) { c.fillStyle = `rgba(220,232,255,${0.2 + 0.6 * rnd(i)})`; c.fillRect(rnd(i * 3 + 1) * w, rnd(i * 5 + 2) * h * 0.4, 1.4, 1.4); }
  }), []);
  return <mesh scale={[-1, 1, 1]} userData={{ noShadow: true }} renderOrder={-10}><sphereGeometry args={[r, 64, 40]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} toneMapped={false} /></mesh>;
};

// ── a snow-laden fir: a barked trunk and ~17 whorls of drooping boughs, each bough a folded card of real needle strokes under snow ─────
export const boughTex = (snow) => canvasTex("d48_bough" + snow, 1024, 1024, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.lineCap = "round"; const ax = (x0, y0, x1, y1, lw) => { c.strokeStyle = "#4B3B2E"; c.lineWidth = lw; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
  const twig = (x0, y0, x1, y1, L, seed) => {
    ax(x0, y0, x1, y1, L > 40 ? 9 : 5); const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 2.4), a = Math.atan2(y1 - y0, x1 - x0);
    for (let i = 0; i < n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (const s of [1, -1]) { const b = a + s * (0.45 + 0.75 * rnd(seed + i * 1.3 + s)), l = L * (0.6 + 0.7 * rnd(seed + i + 3 * s)) * (1 - 0.4 * t), v = rnd(seed + i * 7 + s); c.strokeStyle = `rgb(${22 + 40 * v},${46 + 52 * v},${40 + 40 * v})`; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(b) * l, y + Math.sin(b) * l); c.stroke(); } }
  };
  const tw = []; for (let k = 0; k < 13; k++) for (const s of [1, -1]) { const x = w * (0.04 + 0.07 * k + 0.03 * rnd(k * 3 + s)), L = h * 0.44 * (1 - 0.06 * k) * (0.75 + 0.35 * rnd(k * 7 + s)), q = 0.5 + 0.35 * rnd(k * 11 + s); tw.push([x, h / 2, Math.min(w * 0.99, x + L * q), h / 2 + s * L, 40, k * 90 + s * 17]); }
  tw.forEach((t) => twig(...t)); twig(0, h / 2, w * 0.985, h / 2, 48, 7);
  // snow lying along the twigs in broken pads, thicker toward the trunk
  if (snow) for (const [x0, y0, x1, y1, , sd] of [...tw, [0, h / 2, w * 0.95, h / 2, 0, 5]]) for (let i = 0; i < 44; i++) { const g = rnd(sd * 3 + Math.floor(i / 5) * 1.7); if (g < 0.36) continue; const t = i / 44, r = (26 - 15 * t) * (0.45 + 0.8 * rnd(sd + i * 5)), v = 214 + 38 * rnd(sd + i); c.fillStyle = `rgb(${v - 12},${v - 4},${v + 3})`; c.beginPath(); c.ellipse(x0 + (x1 - x0) * t + 14 * (rnd(sd + i) - 0.5), y0 + (y1 - y0) * t + 12 * (rnd(sd + i * 3) - 0.5), r, r * 0.66, Math.atan2(y1 - y0, x1 - x0), 0, 6.3); c.fill(); }
});
const firGeo = (seed, whorls, per) => {
  const P = [], N = [], U = [], C = [], H = 1, v = new THREE.Vector3();
  for (let k = 0; k < whorls; k++) {
    const t = k / (whorls - 1), y = 0.1 + 0.87 * Math.pow(t, 0.92), R = 0.235 * Math.pow(1 - t, 0.82) + 0.018, n = Math.max(4, Math.round(per * (1 - 0.45 * t)));
    for (let b = 0; b < n; b++) {
      const s = seed + k * 31 + b * 7, a = ((b + (k % 2) * 0.5 + 0.35 * (rnd(s) - 0.5)) / n) * 6.283, L = R * (0.82 + 0.36 * rnd(s + 1)), dr = 0.32 + 0.3 * (1 - t) + 0.14 * rnd(s + 2), hw = L * (whorls > 25 ? 0.36 : 0.5), ca = Math.cos(a), sa = Math.sin(a);
      const at = (u, q) => { const r = L * u, dy = -dr * r * (0.55 + 0.6 * u) - Math.abs(q) * hw * 0.55; const w = q * hw; return [ca * r - sa * w, y + dy + 0.02 * rnd(s + 3), sa * r + ca * w]; };
      const us = [0, 0.5, 1], qs = [-1, 0, 1]; const shade = 0.5 + 0.5 * t;
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const q4 = [[us[i], qs[j]], [us[i + 1], qs[j]], [us[i], qs[j + 1]], [us[i + 1], qs[j + 1]]];
        for (const o of [0, 1, 2, 1, 3, 2]) { const [u, q] = q4[o]; const p = at(u, q); P.push(...p); v.set(ca * 0.55 - sa * q * 0.35, 0.8, sa * 0.55 + ca * q * 0.35).normalize(); N.push(v.x, v.y, v.z); U.push(u, 0.5 + q * 0.5); const g = (0.5 + 0.5 * u) * (0.62 + 0.38 * shade) * (0.8 + 0.3 * rnd(s + 5)); C.push(g, g, g); }
      }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  return g;
};
/** list: [{ p: [x, y, z], h (m), ry }]; lod: whorl count */
export const Firs = ({ list, whorls = 17, per = 8, snow = 1, tint = "#FFFFFF", cast = true }) => {
  const objs = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({ map: boughTex(snow), alphaTest: 0.35, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.9, vertexColors: true, color: tint }), bark = T("bark_brown_02", 0.6, { color: "#8A7F78" }), out = [];
    const trunk = new THREE.CylinderGeometry(0.003, 0.017, 0.96, 9); trunk.translate(0, 0.47, 0); { const uv = trunk.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.2, uv.getY(i) * 9); }
    for (let v = 0; v < 3; v++) {
      const L = list.filter((_, i) => i % 3 === v); if (!L.length) continue;
      for (const [g, m] of [[firGeo(100 + v * 900, whorls, per), mat], [trunk, bark]]) {
        const im = new THREE.InstancedMesh(g, m, L.length); im.frustumCulled = false; if (!cast) im.userData.noShadow = true;
        L.forEach((t, i) => { im.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(...t.p), new THREE.Quaternion().setFromEuler(new THREE.Euler(0.03 * (rnd(i) - 0.5), t.ry ?? rnd(i + v) * 6, 0.03 * (rnd(i + 9) - 0.5))), new THREE.Vector3(t.h * (t.w ?? 1), t.h, t.h * (t.w ?? 1)))); if (m === mat) { const k = 0.8 + 0.3 * rnd(i * 7 + v); im.setColorAt(i, new THREE.Color(k, k, k)); } });
        out.push(im);
      }
    }
    return out;
  }, []);
  return <group>{objs.map((o, i) => <primitive key={i} object={o} />)}</group>;
};

// ── glows: one additive point per lamp, sized in metres (never under 2 px, dimmed by area instead, so far lamps never twinkle) ─────────
const GV = `attribute float aS; attribute vec3 aC; uniform float uH; varying vec3 vC; varying float vD; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); float ps = aS * uH * projectionMatrix[1][1] / max(0.05,-mv.z); float k = min(1.0, ps*ps/9.0); vC = aC * k; gl_PointSize = clamp(ps, 3.0, 700.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }`;
const GF = `uniform float uF; varying vec3 vC; varying float vD; void main(){ vec2 q = gl_PointCoord*2.0-1.0; float r = dot(q,q); if (r>1.0) discard; float a = pow(1.0-r,3.0)*0.32 + exp(-r*26.0)*0.9; gl_FragColor = vec4(vC * a * exp(-uF*uF*vD*vD), 1.0); }`;
/** lamps(f): [{ p, s (m), c: [r, g, b] }] — the count must stay constant */
export const Glows = ({ lamps, fog = 0.004 }) => {
  const { gl } = useThree();
  const o = useMemo(() => { const n = lamps.length, g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("aS", new THREE.BufferAttribute(new Float32Array(n), 1)); g.setAttribute("aC", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const p = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader: GV, fragmentShader: GF, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uH: { value: 960 }, uF: { value: fog } } })); p.frustumCulled = false; p.userData.noShadow = true; p.renderOrder = 6; return p; }, []);
  const { position, aS, aC } = o.geometry.attributes;
  lamps.forEach((l, i) => { position.setXYZ(i, ...l.p); aS.setX(i, l.s); aC.setXYZ(i, ...l.c); }); position.needsUpdate = aS.needsUpdate = aC.needsUpdate = true;
  const v = useMemo(() => new THREE.Vector2(), []);
  useFrame(() => { gl.getDrawingBufferSize(v); o.material.uniforms.uH.value = v.y / 2; }, -2);
  return <primitive object={o} />;
};
// light lying on the road: additive soft quads (a headlamp's pool, a tail lamp's red on the wet asphalt), 2 cm over the surface
const poolTex = () => canvasTex("d48_pool", 128, 256, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = (x / (w - 1)) * 2 - 1, v = y / (h - 1), a = Math.pow(Math.max(0, 1 - u * u), 1.6) * Math.pow(1 - v, 1.5) * Math.min(1, v / 0.06), o = (y * w + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255 * a; im.data[o + 3] = 255; } c.putImageData(im, 0, 0); });
/** list: [{ m: Matrix4 (a unit quad lying in xz: x −.5….5, z 0…1, bright at z 0), c: THREE.Color }] constant count */
export const Pools = ({ list, fog = true }) => {
  const im = useMemo(() => { const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); g.translate(0, 0, 0.5); const m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ map: poolTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }), list.length); m.frustumCulled = false; m.userData.noShadow = true; m.renderOrder = 2; return m; }, []);
  list.forEach((l, i) => { im.setMatrixAt(i, l.m); im.setColorAt(i, l.c); }); im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true;
  return <primitive object={im} />;
};
export const Spot = ({ position, target, ...p }) => { const t = useMemo(() => new THREE.Object3D(), []); t.position.set(...target); return (<><primitive object={t} /><spotLight position={position} target={t} {...p} /></>); };
export const inst = (geo, mat, ms, o = {}) => { const im = new THREE.InstancedMesh(geo, mat, ms.length); ms.forEach((m, i) => im.setMatrixAt(i, m)); im.frustumCulled = false; if (o.noShadow) im.userData.noShadow = true; return im; };
export const M4 = (p, r = [0, 0, 0], s = [1, 1, 1]) => new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0], r[1], r[2], "YXZ")), new THREE.Vector3(...s));
export const merge = (gs) => mergeGeometries(gs.map((g) => { const q = g.index ? g.toNonIndexed() : g; for (const a of Object.keys(q.attributes)) if (!["position", "normal", "uv"].includes(a)) q.deleteAttribute(a); return q; }));
/** a road following C(d) → { x, y } (d metres ahead, z = −d), cross-section offsets o: helpers for ribbons and poses along it */
export const roadKit = (C) => {
  const tan = (d) => { const a = C(d - 0.5), b = C(d + 0.5); return { hx: b.x - a.x, hy: b.y - a.y }; };
  const at = (d, o = 0, up = 0) => { const c = C(d), { hx } = tan(d), l = Math.hypot(hx, 1); return [c.x + o / l, c.y + up, -d + (o * hx) / l]; };
  const pose = (d, o = 0, up = 0) => { const { hx, hy } = tan(d); return { p: at(d, o, up), ry: -Math.atan(hx), rx: Math.atan(hy) }; };
  const M = (d, o, up = 0, s = [1, 1, 1], ry = 0) => { const q = pose(d, o, up); return M4(q.p, [q.rx, q.ry + ry, 0], s); };
  /** a ribbon between offsets o0 and o1 (functions or numbers) from d0 to d1 */
  const ribbon = (d0, d1, step, o0, o1, nu, up, snow = () => 0) => { const nv = Math.ceil((d1 - d0) / step); return gridGeo(nu, nv, (i, j) => { const d = d0 + ((d1 - d0) * j) / nv, o = o0 + ((o1 - o0) * i) / nu, p = at(d, o, typeof up === "function" ? up(o, d) : up); return { p, uv: [o, d], s: snow(o, d) }; }); };
  /** dashes: quads len × w at offset o every `per` metres */
  const dashes = (d0, d1, o, w, len, per, up) => { const gs = []; for (let d = d0; d < d1; d += per) { gs.push(ribbon(d, Math.min(d1, d + len), 3, o - w / 2, o + w / 2, 1, up)); } return merge(gs.map((g) => { g.deleteAttribute("aSnow"); return g; })); };
  return { at, pose, M, ribbon, dashes, tan };
};
