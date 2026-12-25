// @ts-nocheck
// ★ V49 build 2, builder D — the castle's materials: CC0 stone, slate and paving maps weathered in the shader (rain streaks, moss at the water, soot under ledges, block tints),
//   verdigris copper, gilding, leaded glass that lights up room by room; plus the dusk air (sky light, fog, reflections) and a soft contact-shade pass (creases, reveals, corners).
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { pbr, D48Redraw } from "./d48_pbr";
import { FOG } from "./kit";

export const K = 0.25;   // world units to a metre: the whole place is built in metres and drawn at a quarter
const L = new THREE.TextureLoader(), own = {}; let adv = null;
export const ownTex = (n, { srgb = false, wrap = THREE.RepeatWrapping, dir = "tex/d50_own/" } = {}) => { if (own[n]) return own[n]; const h = delayRender("d50 " + n, { timeoutInMilliseconds: 230000 }), done = () => requestAnimationFrame(() => { try { adv && adv(); } catch (e) {} continueRender(h); }); const t = L.load(staticFile(dir + n), () => { t.needsUpdate = true; done(); }, undefined, () => { console.error("d50 map FAIL " + n); done(); }); t.wrapS = t.wrapT = wrap; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return (own[n] = t); };
export const Redraw = () => { const a = useThree((s) => s.advance); adv = () => a(performance.now(), true); return <D48Redraw />; };
export const U = { uAo: { value: null }, uAoOn: { value: 0 }, uRes: { value: new THREE.Vector2(1080, 1920) }, uLit: { value: 0 }, uF: { value: 0 }, uFlash: { value: new THREE.Color(0, 0, 0) } };
const noise3 = () => { const n = 64, d = new Uint8Array(n * n * n); let x = 123456789; for (let i = 0; i < d.length; i++) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x |= 0; d[i] = x & 255; } const t = new THREE.Data3DTexture(d, n, n, n); t.format = THREE.RedFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
U.uN3 = { value: noise3() };
export const NOISE = `
uniform highp sampler3D uN3;
float hA(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float nA(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return textureLod(uN3, (i + f + 0.5) / 64.0, 0.0).r; }
float fA(vec3 p){ return 0.58 * nA(p) + 0.42 * nA(p * 2.33 + 7.1); }`;
/** adds the castle's varyings, the contact shade and own code for the colour / roughness / glow */
export const dress = (m, key, { color = "", rough = "", glow = "", head = "", vert = "", ao = 1, uni = {}, flood = false, lant = flood } = {}) => {
  m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U, uni);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aT; varying float vT; varying vec3 vP; varying vec2 vM; uniform float uF;\n" + (head.vertex || "")).replace("#include <begin_vertex>", "#include <begin_vertex>\n vT = aT; vM = uv;\n" + vert + "\n{ vec4 q4 = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n q4 = instanceMatrix * q4;\n#endif\n vP = q4.xyz; }");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vT; varying vec3 vP; varying vec2 vM; uniform sampler2D uAo; uniform float uAoOn, uLit, uF; uniform vec2 uRes; uniform vec3 uFlash;" + NOISE + (typeof head === "string" ? head : head.fragment || ""))
      .replace("#include <map_fragment>", "#include <map_fragment>\n{" + color + "}").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n{" + rough + "}").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n{" + glow + "}")
      .replace("#include <aomap_fragment>", `float s0 = uAoOn > 0.5 ? texture2D(uAo, gl_FragCoord.xy / uRes).r : 1.0; { float s = s0; s = mix(1.0, s, ${ao.toFixed(2)}); reflectedLight.indirectDiffuse *= s; reflectedLight.indirectSpecular *= s; reflectedLight.directDiffuse *= mix(1.0, s, 0.55); ${flood ? FLOOD : ""} } { float dk = smoothstep(0.045, 0.13, vT); reflectedLight.indirectDiffuse *= dk; reflectedLight.indirectSpecular *= dk; reflectedLight.directDiffuse *= dk; reflectedLight.directSpecular *= dk; ${lant ? LANTERN : ""} }`); };
  m.customProgramCacheKey = () => "d50" + key; return m; };
const FLOOD = ` { vec3 nW = inverseTransformDirection(normal, viewMatrix); float up = clamp(0.30 + 0.62 * nW.z - 0.42 * nW.y, 0.0, 1.2), side = 0.35 + 0.65 * smoothstep(0.75, 0.25, abs(fract(vP.x / 4.6 + 0.5) - 0.5) * 1.6), g1 = exp(-max(0.0, vP.y + 0.6) / 7.0) * step(-4.6, vP.z), g2 = step(17.2, vP.y) * step(vP.z, -9.0) * exp(-(vP.y - 17.2) / 6.5) * 0.9; reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.50, 0.18) * up * (g1 * side + g2) * s * 1.55 * smoothstep(0.1, 0.9, uLit); reflectedLight.directDiffuse += diffuseColor.rgb * uFlash * (0.55 + 0.45 * nW.z) * s; }`;
// the two lanterns hanging in the gate passage: their light on the vault, the open doors, the floor
export const LANT = [[0, 5.05, -3.5], [0, 5.05, -7.3]];
const LANTERN = ` { float in0 = smoothstep(0.9, -0.5, vP.z) * step(-9.6, vP.z) * step(abs(vP.x), 3.6) * step(vP.y, 8.6); if (in0 > 0.0) { vec3 nW = inverseTransformDirection(normal, viewMatrix), al = diffuseColor.rgb / max(vT, 0.05), e = vec3(0.0); ${LANT.map(([x, y, z], i) => `{ vec3 d = vec3(${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(2)}) - vP; float q = dot(d, d); e += vec3(1.0, 0.37, 0.10) * ${i ? "5.0" : "13.0"} * (0.10 + 0.90 * max(0.0, dot(nW, d) / sqrt(q))) / (q + 0.9); }`).join(" ")} reflectedLight.directDiffuse += al * e * in0 * s0 * smoothstep(0.05, 0.6, uLit); } }`;
const WEATHER = (moss = 1) => ` vec3 p = vP; float big = nA(p * 0.27), mid = fA(p * 0.95 + 9.0), st = fA(vec3(p.x * 1.5, p.y * 0.13, p.z * 1.5) + 3.1), fine = nA(p * 7.0);
  diffuseColor.rgb *= vT * mix(0.80, 1.14, big) * mix(0.93, 1.06, fine);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 0.96, 0.84), smoothstep(0.50, 0.75, mid) * 0.50);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.52, 0.50, 0.54), smoothstep(0.54, 0.80, st) * 0.62);
  float damp = smoothstep(1.9, -2.4, p.y + (mid - 0.5) * 3.2) * ${moss.toFixed(2)}; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.42, 0.44, 0.34) + vec3(0.010, 0.018, 0.004), damp * 0.85);`;
const relief = (n, tile, wh) => { const nor = ownTex(n + "_nor.jpg"), ao = ownTex(n + "_ao.jpg"); return { nor, ao, rep: [1 / tile, 1 / (tile * wh)] }; };
let _m = null;
export const MATS = () => { if (_m) return _m; const B = "d50_white_sandstone_blocks_02", A = "d50_sandstone_blocks_08", r = (t) => [1 / t, 1 / t];
  // the carving's own scale is not the stone's: the relief maps carry their own repeat
  const carved = (key, n, tile, wh, color) => { const R = relief(n, tile, wh), m = pbr(A, r(3.1), { color, rough: 0.95 }); R.nor.repeat.set(...R.rep); m.normalMap = R.nor; m.normalScale.set(1.5, 1.5);
    return dress(m, "carve" + key, { uni: { tCav: { value: R.ao } }, head: " uniform sampler2D tCav;", color: ` diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.33))) * vec3(1.08, 1.02, 0.94) * 1.40, 0.78);` + WEATHER(0.8) + ` float cv = texture2D(tCav, vM * vec2(${R.rep[0].toFixed(5)}, ${R.rep[1].toFixed(5)})).r; diffuseColor.rgb *= mix(0.30, 1.10, cv);`, flood: true }); };
  _m = {
    stone: dress(pbr(B, r(4.2), { color: "#FFFFFF", rough: 1, ns: 1.25 }), "stone", { color: ` diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.33))) * vec3(1.06, 1.01, 0.93), 0.55) * 1.24;` + WEATHER(), flood: true }),
    ash: dress(pbr(A, r(3.1), { color: "#FFF1E2", rough: 0.95, ns: 1.1 }), "ash", { color: ` diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.33))) * vec3(1.07, 1.02, 0.94) * 1.40, 0.78);` + WEATHER(), flood: true }),
    frieze: carved("a", "rinceau", 3.2, 0.25, "#FFFFFF"), diaper: carved("b", "diaper", 1.5, 1, "#FFFFFF"),
    slate: dress(pbr("d50_roof_slates_03", [1 / 3.4, 1 / 3.4], { color: "#9C94B4", rough: 0.72, ns: 1.5 }), "slate", { color: ` vec3 p = vP; float b = fA(p * 0.33), s = fA(vec3(p.x * 1.6, p.y * 0.18, p.z * 1.6)); diffuseColor.rgb *= vT * mix(0.62, 1.22, b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.17, 0.11), smoothstep(0.60, 0.82, s) * 0.45);`, rough: ` roughnessFactor *= mix(0.62, 1.0, fA(vP * 0.8));` }),
    copper: dress(pbr("d50_roof_slates_03", [1 / 5, 1 / 5], { color: "#FFFFFF", rough: 0.7, metal: 0.22, ns: 0.35 }), "copper", { color: ` vec3 p = vP; float a = fA(p * 0.55), s = fA(vec3(p.x * 2.4, p.y * 0.20, p.z * 2.4) + 4.0), q = nA(p * 5.0); vec3 g = mix(vec3(0.135, 0.36, 0.30), vec3(0.30, 0.58, 0.47), a); g = mix(g, vec3(0.17, 0.095, 0.055), smoothstep(0.52, 0.80, s) * 0.85); float seam = abs(fract(vM.x / 0.62) - 0.5); g *= 1.0 - 0.45 * smoothstep(0.455, 0.49, seam); diffuseColor.rgb = g * mix(0.85, 1.15, q) * vT;` }),
    gold: dress(new THREE.MeshStandardMaterial({ color: "#F0B94E", metalness: 1, roughness: 0.30, envMapIntensity: 1.5 }), "gold", { color: ` float a = fA(vP * 1.7); diffuseColor.rgb *= mix(0.72, 1.10, a);`, rough: ` roughnessFactor = mix(0.22, 0.50, fA(vP * 2.6 + 3.0));`, glow: ` totalEmissiveRadiance += vec3(0.10, 0.055, 0.012);`, ao: 0.7 }),
    iron: dress(new THREE.MeshStandardMaterial({ color: "#23212A", metalness: 0.75, roughness: 0.48 }), "iron", { color: ` diffuseColor.rgb *= mix(0.7, 1.4, fA(vP * 3.0));` }),
    wood: dress(pbr("american_walnut_veneer", [1 / 1.3, 1 / 1.3], { color: "#B98B63", rough: 0.75, ns: 1.4 }), "wood", { color: ` float g = nA(vec3(vM.x * 26.0, vM.y * 1.1, 2.0)), b = fA(vP * 1.4); diffuseColor.rgb *= vT * mix(0.55, 1.12, g) * mix(0.75, 1.12, b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.155, 0.12), smoothstep(0.6, 0.85, fA(vec3(vP.x * 3.0, vP.y * 0.5, vP.z * 3.0))) * 0.5);`, lant: true }),
    pave: dress(pbr("d50_patterned_cobblestone", [1 / 3.0, 1 / 3.0], { color: "#F0DCD2", rough: 0.62, ns: 1.5, env: 1.1 }), "pave", { color: ` float b = fA(vP * vec3(0.5, 1.0, 0.5)); diffuseColor.rgb *= vT * 1.55 * mix(0.72, 1.18, b);`, rough: ` roughnessFactor *= mix(0.45, 1.0, fA(vP * 0.7 + 2.0));`, lant: true }),
    glass: dress(new THREE.MeshStandardMaterial({ color: "#1A1420", roughness: 0.22, metalness: 0.1, envMapIntensity: 1.2 }), "glass", { ao: 0.4, glow: ` vec2 q = vec2(vM.x + vM.y * 0.62, vM.x - vM.y * 0.62) / 0.19; vec2 c = abs(fract(q) - 0.5), w = fwidth(q) * 0.75 + 0.0001; float lead = 1.0 - max(smoothstep(0.455 - w.x, 0.465 + w.x, c.x), smoothstep(0.455 - w.y, 0.465 + w.y, c.y)) * 0.85; float h = hA(vec3(floor(q), 3.0)), r = fA(vec3(vP.x * 0.9, vP.y * 0.8, vP.z * 0.9) + 5.0);
      float on = smoothstep(vT, vT + 0.22, uLit); vec3 g = mix(vec3(1.0, 0.27, 0.035), vec3(1.0, 0.46, 0.10), clamp(r * 1.5 - 0.2, 0.0, 1.0)); g = mix(g, vec3(1.0, 0.24, 0.16), step(0.93, h) * 0.7); g = mix(g, vec3(0.35, 0.55, 1.0), step(h, 0.04) * 0.55); totalEmissiveRadiance += g * lead * mix(0.72, 1.15, h) * mix(0.75, 1.55, r) * (0.04 + 0.98 * on);` }),
    lamp: dress(new THREE.MeshStandardMaterial({ color: "#5A3A1C", roughness: 0.4 }), "lamp", { ao: 0, glow: ` totalEmissiveRadiance += vec3(1.0, 0.185, 0.018) * 0.95 * mix(0.40, 1.0, smoothstep(0.0, 0.5, uLit));` }),
    dark: dress(new THREE.MeshStandardMaterial({ color: "#07060B", roughness: 1 }), "dark", {}),
  };
  for (const [k, n] of [["stone", 2], ["ash", 2], ["frieze", 2], ["diaper", 2], ["slate", 2], ["copper", 1], ["pave", 4], ["wood", 2]]) for (const t of ["map", "normalMap", "roughnessMap"]) if (_m[k][t]) _m[k][t].anisotropy = n;
  return _m; };
/** what the mirror of the lake leaves out */
export const NOMIRROR = new Set();
export const small = (m, cast = false) => { if (!cast) m.userData.noCast = true; NOMIRROR.add(m); return m; };
/** draws a finished Bag; everything here takes and casts the contact shade (layer 1) */
export const Built = ({ make, name, mats = null }) => { const D = useMemo(() => { const M = mats || MATS(), b = make(), g = new THREE.Group(); g.name = name;
  b.merged.forEach((q) => { const m = new THREE.Mesh(q.g, M[q.mat]); m.layers.enable(1); g.add(m); });
  b.inst.forEach((q) => { const m = new THREE.InstancedMesh(q.g, M[q.mat], q.m.length); q.m.forEach((x, i) => m.setMatrixAt(i, x)); m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; small(m); g.add(m); });
  console.log("D50TRI", name, Math.round(b.tri)); return g; }, []); return <primitive object={D} />; };
// ── the air: sky light for reflections, violet haze; owned only while this scene is on screen, handed back on the cut ─────────────────────
const HOUSE_ENV = 0.55; let envT = null;
export const Air = ({ on, color = "#C98FB0", density = 0.010, env = 0.62 }) => { const gl = useThree((s) => s.gl), scene = useThree((s) => s.scene), st = React.useRef({}); const src = ownTex("env.jpg", { srgb: true, wrap: THREE.ClampToEdgeWrapping });
  useFrame(() => { const s = st.current; if (!on) { if (s.own) { s.own = false; scene.environment = s.env; scene.environmentIntensity = HOUSE_ENV; if (scene.fog) { scene.fog.color.set(FOG.color); scene.fog.density = FOG.density; } if (scene.background?.isColor) scene.background.set(FOG.sky); } return; }
    if (!s.own) { s.own = true; if (scene.environment !== envT) s.env = scene.environment; }
    if (!envT && src.image) { const pm = new THREE.PMREMGenerator(gl); src.mapping = THREE.EquirectangularReflectionMapping; envT = pm.fromEquirectangular(src).texture; pm.dispose(); }
    if (envT) scene.environment = envT; scene.environmentIntensity = env; if (scene.fog) { scene.fog.color.set(color); scene.fog.density = density; } if (scene.background?.isColor) scene.background.set(color); }, -2);
  React.useEffect(() => () => { const s = st.current; if (s.own) { scene.environment = s.env; scene.environmentIntensity = HOUSE_ENV; } }, []); return null; };
// ── contact shade: depth of layer 1 at half size → occlusion → a depth-aware blur; the materials above read it at their own pixel ─────────────
const VS = "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
const DEP = "uniform sampler2D tD; uniform vec2 px, th; uniform float n, f; float Z(vec2 u){ float d = texture2D(tD, u).x * 2.0 - 1.0; return 2.0 * n * f / (f + n - d * (f - n)); } vec3 P(vec2 u){ float z = Z(u); return vec3((u * 2.0 - 1.0) * th * z, -z); }";
export const ContactShade = ({ on, radius = 0.9, power = 1.7 }) => {
  const S = useMemo(() => { const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }, d = new THREE.WebGLRenderTarget(4, 4, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); d.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    const mk = (fs, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
    const base = () => ({ tD: { value: d.depthTexture }, px: { value: new THREE.Vector2() }, th: { value: new THREE.Vector2() }, n: { value: 0.05 }, f: { value: 600 } });
    const ao = mk("varying vec2 v; uniform float R, pw;" + DEP + `
      void main(){ vec3 p = P(v); if (-p.z > 90.0) { gl_FragColor = vec4(1.0); return; } vec3 r = P(v + vec2(px.x, 0.0)) - p, l = p - P(v - vec2(px.x, 0.0)), t = P(v + vec2(0.0, px.y)) - p, b = p - P(v - vec2(0.0, px.y)); vec3 dx = abs(r.z) < abs(l.z) ? r : l, dy = abs(t.z) < abs(b.z) ? t : b; vec3 N = normalize(cross(dx, dy));
        vec2 c = mod(floor(gl_FragCoord.xy), 4.0); float rot = (c.x * 4.0 + c.y + 0.5) / 16.0 * 6.2832 * 0.618, o = 0.0; float rs = R / (-p.z * th.y * 2.0);
        for (int i = 0; i < 18; i++) { float a = (float(i) + 0.5) / 18.0, g = rot + float(i) * 2.39996; vec2 u = v + vec2(cos(g) * th.y / th.x, sin(g)) * rs * a; vec3 w = P(u) - p; float d2 = dot(w, w), k = max(0.0, dot(w, N) - 0.004 * -p.z * 0.12 - 0.0015); o += k / (d2 + 0.0006) * R * smoothstep(1.0, 0.15, d2 / (R * R)); }
        gl_FragColor = vec4(vec3(pow(clamp(1.0 - 1.15 * o / 18.0, 0.0, 1.0), pw)), 1.0); }`, { ...base(), R: { value: 1 }, pw: { value: power } });
    const bl = mk("varying vec2 v; uniform sampler2D tA;" + DEP + "void main(){ float z = Z(v), s = 0.0, w = 0.0; for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) { vec2 u = v + (vec2(float(x), float(y)) + 0.5) * px; float k = exp(-abs(Z(u) - z) / (0.012 * z) ) + 0.0005; s += texture2D(tA, u).r * k; w += k; } gl_FragColor = vec4(vec3(s / w), 1.0); }", { ...base(), tA: { value: null } });
    const A = new THREE.WebGLRenderTarget(4, 4, o), B = new THREE.WebGLRenderTarget(4, 4, o), sc = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ao); q.frustumCulled = false; sc.add(q); ao.uniforms.R.value = radius * K; bl.uniforms.tA.value = A.texture;
    return { d, A, B, sc, q, ao, bl, cam: new THREE.PerspectiveCamera(), oc: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), sz: new THREE.Vector2(), over: new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }) }; }, []);
  React.useEffect(() => () => { S.d.dispose(); S.A.dispose(); S.B.dispose(); U.uAoOn.value = 0; }, []);
  useFrame(({ gl, scene, camera }) => { if (!on) { U.uAoOn.value = 0; return; } gl.getDrawingBufferSize(S.sz); U.uRes.value.copy(S.sz); const w = Math.max(2, S.sz.x >> 1), h = Math.max(2, S.sz.y >> 1); if (S.A.width !== w || S.A.height !== h) { S.d.setSize(w, h); S.A.setSize(w, h); S.B.setSize(w, h); }
    const c = S.cam; c.copy(camera, false); c.layers.set(1); c.updateMatrixWorld(true); const ty = Math.tan((camera.fov * Math.PI) / 360); for (const m of [S.ao, S.bl]) { m.uniforms.px.value.set(1 / w, 1 / h); m.uniforms.th.value.set(ty * camera.aspect, ty); m.uniforms.n.value = camera.near; m.uniforms.f.value = camera.far; }
    const bg = scene.background, fg = scene.fog, sh = gl.shadowMap.autoUpdate, sn = gl.shadowMap.needsUpdate; scene.background = null; scene.overrideMaterial = S.over; gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = false; U.uAoOn.value = 0;
    gl.setRenderTarget(S.d); gl.clear(); gl.render(scene, c); scene.overrideMaterial = null; scene.background = bg; gl.shadowMap.autoUpdate = sh; gl.shadowMap.needsUpdate = sn;
    S.q.material = S.ao; gl.setRenderTarget(S.A); gl.render(S.sc, S.oc); S.q.material = S.bl; gl.setRenderTarget(S.B); gl.render(S.sc, S.oc); gl.setRenderTarget(null); U.uAo.value = S.B.texture; U.uAoOn.value = 1; }, -0.4);
  return null; };
