// @ts-nocheck
// ★ V48 HOOK "THE CRACKING ICE" — what stands on the ice and falls in: ten wrapped presents, each wound with a string of fairy lights and glowing, the gift tag frozen
//   in its own block of ice (CHRISTMAS / +9.1%), the one heavy suitcase with a FLIGHT tag; the air that goes down with them. Poses: i48_lay (sag) → i48_fall (break).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, built, rb, bow, papers, Lm, tagGeo, tagShape, glows, txt, FIG } from "./a48_kit";
import { T as PBR } from "./req_kit";
import { tagTex } from "./a48_house";
import { Suitcase } from "./e48_bag";
import { GIFTS, CASE, TAG, HT, LEVEL, T, PLATE, sagAt } from "./i48_lay";
import { FALL_R, ORDER } from "./i48_fall";
import { bakedPose, cellPose, U } from "./i48_lake";

// ── the papers ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const holly = (c, x, y, s, a) => { c.save(); c.translate(x, y); c.rotate(a); for (const q of [-1, 1]) { c.save(); c.scale(q, 1); c.rotate(-0.35); c.fillStyle = "#1F5A3A"; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 0.28, -s * 0.12, s * 0.34, -s * 0.36); c.quadraticCurveTo(s * 0.62, -s * 0.12, s * 0.7, -s * 0.3); c.quadraticCurveTo(s * 0.92, -s * 0.06, s * 1.12, 0); c.quadraticCurveTo(s * 0.92, s * 0.06, s * 0.7, s * 0.3); c.quadraticCurveTo(s * 0.62, s * 0.12, s * 0.34, s * 0.36); c.quadraticCurveTo(s * 0.28, s * 0.12, 0, 0); c.fill(); c.strokeStyle = "#8FBE9C"; c.lineWidth = s * 0.035; c.beginPath(); c.moveTo(s * 0.08, 0); c.lineTo(s, 0); c.stroke(); c.restore(); } for (const [i, j] of [[-0.12, 0.06], [0.12, 0.06], [0, -0.12]]) { c.fillStyle = "#B81F2A"; c.beginPath(); c.arc(i * s, j * s, s * 0.13, 0, 7); c.fill(); } c.restore(); };
const cane = (c, x, y, s, a) => { c.save(); c.translate(x, y); c.rotate(a); const p = () => { c.beginPath(); c.moveTo(0, s); c.lineTo(0, -s * 0.35); c.arc(s * 0.34, -s * 0.35, s * 0.34, Math.PI, 0); c.lineTo(s * 0.68, -s * 0.12); }; c.lineCap = "round"; c.strokeStyle = "#F7F1E8"; c.lineWidth = s * 0.27; p(); c.stroke(); c.strokeStyle = "#7E1019"; c.lineCap = "butt"; c.setLineDash([s * 0.13, s * 0.19]); p(); c.stroke(); c.restore(); };
const P2 = {
  winter: (c, w, h) => { c.fillStyle = "#1B4C93"; c.fillRect(0, 0, w, h); const tr = (x, y, r) => { c.fillStyle = "#EEF3FA"; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x, y - r + k * r * 0.38); c.lineTo(x - r * (0.26 + 0.12 * k), y - r * 0.42 + k * r * 0.44); c.lineTo(x + r * (0.26 + 0.12 * k), y - r * 0.42 + k * r * 0.44); c.fill(); } }; for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) tr(((i + (j % 2) / 2) * 204.8 + 70) % w, j * 341 + 180, 92); c.fillStyle = "#EEF3FA"; for (let i = 0; i < 150; i++) { c.beginPath(); c.arc(rnd(i * 3) * w, rnd(i * 7) * h, 3 + 5 * rnd(i), 0, 7); c.fill(); } },
  holly: (c, w, h) => { c.fillStyle = "#F3ECDC"; c.fillRect(0, 0, w, h); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) holly(c, ((i + (j % 2) / 2) * 256 + 90) % w, j * 256 + 130, 88, (i * 2 + j) * 0.7); },
  candy: (c, w, h) => { c.fillStyle = "#B9232E"; c.fillRect(0, 0, w, h); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) cane(c, ((i + (j % 2) / 2) * 256 + 80) % w, j * 256 + 118, 72, i % 2 ? 0.35 : -0.35); },
  goldred: (c, w, h) => { c.fillStyle = "#D9B566"; c.fillRect(0, 0, w, h); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const x = ((i + (j % 2) / 2) * 170.7 + 60) % w, y = j * 170.7 + 85; c.fillStyle = (i + j) % 2 ? "#B3202A" : "#FBEFCB"; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 23 : 54; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); } },
};
// the glow: every paper lit from inside like a lantern (its own print, warm)
let _pp = null; const GLOW = 1.5, DIM = { p_holly: 0.62, p_dots: 0.7, p_stripe: 0.7, p_stars: 1.25, p_plaid: 1.35, p_winter: 1.2, p_pines: 1.1 };
// a lantern is brightest where the paper is nearest its lamp and falls off to the edges
const LANTERN = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vLP;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvLP = position;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vLP;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance *= 0.10 + 1.25 * exp(-dot(vLP, vLP) * 17.0);"); };
const papersI = () => (_pp ??= (() => { const all = { ...papers() }; for (const [k, fn] of Object.entries(P2)) { const t = canvasTex("i48_paper_" + k, 1024, 1024, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); all["p_" + k] = new THREE.MeshStandardMaterial({ map: t, vertexColors: true, normalMap: PBR("painted_plaster_wall", 0.9, { color: "#FFFFFD" }).normalMap }); }
  return Object.fromEntries(Object.entries(all).map(([k, m]) => { const c = new THREE.MeshStandardMaterial({ map: m.map, vertexColors: true, normalMap: m.normalMap, normalScale: new THREE.Vector2(0.4, 0.4), roughness: 0.6, metalness: 0, emissive: "#FFC68C", emissiveMap: m.map, emissiveIntensity: GLOW * (DIM[k] ?? 1) }); c.onBeforeCompile = LANTERN; return [k, c]; })); })());
let _sat = null; const satinGlow = () => (_sat ??= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, side: THREE.DoubleSide, emissive: "#5A3A22", emissiveIntensity: 0.35 }));

const wrap = (m, b, i) => {
  const { w, h, d } = b, bw = Math.min(0.062, 0.03 + 0.045 * w), edge = new THREE.Color(b.rib).multiplyScalar(0.72).getStyle();
  rb(m, "p_" + b.paper, [0, 0, 0], [w, h, d], "#FFFFFF", { rad: 0.009, seg: 3, uo: [rnd(i * 9) * 0.5, rnd(i * 7) * 0.5] });
  for (const s of [-1, 1]) { const X = s * (w / 2 + 0.0006); for (const q of [-1, 1]) { const g = new THREE.BufferGeometry(), a = [X, q * h * 0.48, -d * 0.48], e = [X, q * h * 0.48, d * 0.48], t = [X + s * 0.006, q * h * 0.02, 0]; const V = s * q > 0 ? [a, e, t] : [e, a, t]; g.setAttribute("position", new THREE.Float32BufferAttribute(V.flat(), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(V.flatMap((v) => [v[2], v[1]]), 2)); g.computeVertexNormals(); m.add("p_" + b.paper, g, new THREE.Matrix4(), q > 0 ? "#FFFFFF" : "#E4DAC6", {}); } }
  rb(m, "satinG", [0, 0, 0], [bw, h + 0.010, d + 0.010], b.rib, { rad: 0.003 }); for (const s of [-1, 1]) rb(m, "satinG", [s * bw * 0.44, 0, 0], [0.004, h + 0.016, d + 0.016], edge, { rad: 0.001 });
  rb(m, "satinG", [0, 0, 0], [w + 0.014, h + 0.014, bw], b.rib, { rad: 0.003 });
  bow(m, [0, h / 2 + 0.006, 0], Math.min(0.17, 0.48 * Math.min(w, d)), b.rib, 0.5);
};
// the string of fairy lights: once round low, once round high, up the corners between
const stringPts = (b, i) => { const { w, h, d } = b, P = [], N = 30, turns = 2.35; for (let k = 0; k <= N; k++) { const u = k / N, a = (u * turns + rnd(i * 3)) * Math.PI * 2, y = -h * 0.42 + h * 0.84 * u + 0.018 * Math.sin(k * 1.7 + i); const cx = Math.cos(a), cz = Math.sin(a), s = 1 / Math.max(Math.abs(cx) / (w / 2 + 0.014), Math.abs(cz) / (d / 2 + 0.014)); P.push([cx * s, y, cz * s]); } return P; };
const giftGroup = (b, i) => {
  const P = stringPts(b, i), bulbs = P.filter((_, k) => k % 2 === 0);
  const g = built((m) => { wrap(m, b, i); const curve = new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(...p)), false, "centripetal"); m.add("rubber", new THREE.TubeGeometry(curve, 160, 0.0032, 6), new THREE.Matrix4(), "#123A28", {}); for (const p of bulbs) m.sph("bulb", p, [0.0095, 0.0125, 0.0095], "#FFFFFF", { seg: 12 }); }, { ...papersI(), satinG: satinGlow(), bulb: BULB() });
  g.add(glows(bulbs.map((p) => [p[0] * 1.03, p[1], p[2] * 1.03, 0.13, "#FFB45E"]), { opacity: 0.75 }));
  g.add(glows([[0, 0, 0, Math.max(b.w, b.h) * 2.7, "#FF8A2C"]], { opacity: 0.5 }));
  return g; };
let _b = null; const BULB = () => (_b ??= new THREE.MeshBasicMaterial({ color: new THREE.Color("#FFD79A").multiplyScalar(2.6) }));

// ── poses ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const NI = ORDER.length, AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), AZ = new THREE.Vector3(0, 0, 1), ONE = new THREE.Vector3(1, 1, 1);
const stand = (f, x, z, k, yaw, hy) => { const s = sagAt(x, z, k, f), q = new THREE.Quaternion().setFromAxisAngle(AX, s.rx).multiply(new THREE.Quaternion().setFromAxisAngle(AZ, s.rz)).multiply(new THREE.Quaternion().setFromAxisAngle(AY, yaw)), up = new THREE.Vector3(0, hy, 0).applyQuaternion(q); return new THREE.Matrix4().compose(new THREE.Vector3(x + up.x, HT + s.y + up.y + 0.001, z + up.z), q, ONE); };
export const giftPose = (f, i) => { const g = GIFTS[i]; return f >= FALL_R ? bakedPose(f, NI + i) : stand(f, g.x, g.z, 500 + i, g.yaw, g.h / 2); };
const CH = (CASE.h + CASE.foot) / 2;
export const casePose = (f) => (f >= FALL_R ? bakedPose(f, NI + GIFTS.length) : stand(f, CASE.x, CASE.z, 600, CASE.yaw, CH));

// ── the tag in its block of ice ─────────────────────────────────────────────────────────────────────────────────────────────
const Tag = ({ f }) => {
  const G = useMemo(() => { const g = tagGeo(TAG.w, TAG.h, 0.006), sg = new THREE.ShapeGeometry(tagShape(TAG.w, TAG.h), 20), sp = sg.attributes.position, su = sg.attributes.uv; for (let i = 0; i < sp.count; i++) su.setXY(i, sp.getX(i) / TAG.w + 0.5, sp.getY(i) / TAG.h + 0.5); sg.translate(0, 0, 0.0068);
    const EY = TAG.h * 0.415, loop = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, EY, 0.012], [0.03, EY + 0.045, 0.02], [0.085, EY + 0.062, 0.006], [0.13, EY + 0.03, -0.01], [0.17, EY + 0.055, 0.004], [0.22, EY + 0.04, 0.0]].map((p) => new THREE.Vector3(...p))), 60, 0.007, 8), loop2 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, EY, 0.012], [-0.03, EY + 0.04, 0.018], [-0.08, EY + 0.05, 0.0], [-0.12, EY + 0.075, -0.01], [-0.17, EY + 0.05, 0.004]].map((p) => new THREE.Vector3(...p))), 50, 0.007, 8);
    return { g, sg, loop, loop2, face: new THREE.MeshStandardMaterial({ map: tagTex(), roughness: 0.85, emissive: "#FFF3E0", emissiveMap: tagTex(), emissiveIntensity: 0.5 }), edge: new THREE.MeshStandardMaterial({ color: "#D9CCB2", roughness: 0.9 }), red: new THREE.MeshStandardMaterial({ color: "#B3202A", roughness: 0.5, emissive: "#6A0E14", emissiveIntensity: 0.4 }) }; }, []);
  // the number comes up as the crack reaches its block: the light of the crack runs through the ice round it
  const { nine } = T(), u = Math.max(0, Math.min(1, (f - nine + 9) / 12)), k = u * u * (3 - 2 * u); G.face.emissiveIntensity = 0.13 + 0.40 * k;
  return <group matrixAutoUpdate={false} matrix={cellPose(f, 0)}><group position={[0, TAG.y - HT / 2, 0]} rotation={[Math.PI / 2 - TAG.tilt, 0, 0]}><mesh geometry={G.g} material={G.edge} /><mesh geometry={G.sg} material={G.face} /><mesh geometry={G.loop} material={G.red} /><mesh geometry={G.loop2} material={G.red} /></group></group>;
};

// ── the suitcase's flight tag: hangs down its front, streams up as it sinks ─────────────────────────────────────────────────
const FW = 0.20, FL = 0.37;
const flightTex = () => canvasTex("i48_flight", 1104, 2048, (c, w, h) => {
  c.save(); c.translate(w, h); c.rotate(Math.PI);   // it is read while it streams UP from the handle, so the print stands on the strap's end
  c.fillStyle = "#F7F5EE"; c.fillRect(0, 0, w, h); c.fillStyle = "#0F4C97"; c.fillRect(0, 0, w, h * 0.50); c.fillStyle = "#E3B44E"; c.fillRect(0, h * 0.50, w, 26);
  c.save(); c.translate(w * 0.52, h * 0.255); c.rotate(-0.62); const s = 400; c.fillStyle = "#FFFFFF"; c.beginPath(); c.ellipse(0, 0, s, s * 0.13, 0, 0, 7); c.fill(); for (const q of [-1, 1]) { c.beginPath(); c.moveTo(s * 0.26, 0); c.lineTo(-s * 0.26, q * s * 0.86); c.lineTo(-s * 0.48, q * s * 0.86); c.lineTo(-s * 0.16, 0); c.fill(); c.beginPath(); c.moveTo(-s * 0.66, 0); c.lineTo(-s * 0.92, q * s * 0.38); c.lineTo(-s * 1.06, q * s * 0.38); c.lineTo(-s * 0.88, 0); c.fill(); } c.restore();
  let px = 460; c.font = `800 ${px}px ${FIG}`; px = Math.min(px, (px * (w - 130)) / c.measureText("FLIGHT").width); txt(c, "FLIGHT", w / 2, h * 0.665, px, { w: 800, color: "#0F2F63" });
  c.fillStyle = "#10192A"; for (let x = 90, i = 0; x < w - 100; i++) { const q = 8 + Math.floor(rnd(i * 3 + 1) * 4) * 9; c.fillRect(x, h * 0.725, Math.min(q, w - 100 - x), h * 0.17); x += q + 9 + Math.floor(rnd(i * 7) * 3) * 8; }
  c.restore(); c.fillStyle = "#0B1F3A"; c.beginPath(); c.arc(w / 2, 74, 34, 0, 7); c.fill();
});
const Flight = ({ f }) => {
  const G = useMemo(() => { const g = new THREE.PlaneGeometry(FW, FL, 6, 26); g.translate(0, -FL / 2, 0); g.userData.p0 = g.attributes.position.array.slice(); const t = flightTex(); t.anisotropy = 8; return { g, m: new THREE.MeshStandardMaterial({ map: t, roughness: 0.55, side: THREE.DoubleSide, emissive: "#FFFFFF", emissiveMap: t, emissiveIntensity: 0.22 }), loop: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [0.012, 0.035, 0.0], [0, 0.06, 0], [-0.012, 0.035, 0], [0, 0, 0]].map((p) => new THREE.Vector3(...p))), 30, 0.0045, 7), lm: new THREE.MeshStandardMaterial({ color: "#F2F1EC", roughness: 0.6 }) }; }, []);
  const { R } = T(), e = Math.max(0, Math.min(1, (f - R - 3) / 17)), up = e * e * (3 - 2 * e), P = G.g.attributes.position, p0 = G.g.userData.p0;
  for (let i = 0; i < P.count; i++) { const y = p0[i * 3 + 1], v = -y / FL; P.setZ(i, 0.016 * Math.sin(v * 2.4) + up * 0.030 * Math.sin(v * 5.2 - f * 0.34) * v); } P.needsUpdate = true; G.g.computeVertexNormals();
  // hinge at the handle, in front of the case: 0 = hanging down, π = straight up; it swings out through the front (towards the lens), so the print has to be on both sides → the plane turns about its own length on the way
  const a = up * 2.86; return <group position={[0.03, CASE.foot + CASE.h + 0.040, 0.012]}><mesh geometry={G.loop} material={G.lm} rotation={[-a, 0, 0]} position={[0, 0, 0]} /><group rotation={[-a, 0, 0]} position={[0, 0, (1 - up) * (CASE.d / 2 + 0.02)]}><group rotation={[0, 0, 0]}><mesh geometry={G.g} material={G.m} rotation={[0, up * Math.PI, 0]} scale={[1, 1, 1]} /></group></group></group>;
};
const Case = ({ f }) => <group matrixAutoUpdate={false} matrix={casePose(f)}><group position={[0, -CH, 0]}><Suitcase color="#F79A16" h={CASE.h} w={CASE.w} d={CASE.d} tag={false} /><Flight f={f} /></group></group>;

export const Things = ({ f }) => { const gs = useMemo(() => GIFTS.map((b, i) => giftGroup(b, i)), []); return <group>{gs.map((g, i) => <group key={i} matrixAutoUpdate={false} matrix={giftPose(f, i)}><primitive object={g} /></group>)}<Tag f={f} /><Case f={f} /></group>; };

// ── the air that goes down with them: bubbles (round, bright-rimmed) and the white water of each plunge ─────────────────────
const bodies = () => [...GIFTS.map((g, i) => ({ pose: (f) => giftPose(f, i), s: [g.w, g.h, g.d], k: 1, warm: 1 })), { pose: casePose, s: [CASE.w, CASE.h, CASE.d], k: 9, warm: 0 }, ...ORDER.map((id, i) => ({ pose: (f) => bakedPose(f, i), s: [0.3, HT, 0.3], k: 0.35, warm: 0 }))];
const spawn = (N, seed, span) => { const B = bodies(), W = B.reduce((a, b) => a + b.k, 0), o = []; for (let i = 0; i < N * 3 && o.length < N; i++) { let u = rnd(i * 3 + seed) * W, b = 0; while ((u -= B[b].k) > 0 && b < B.length - 1) b++; const f0 = FALL_R + 1 + Math.floor(Math.pow(rnd(i * 5 + seed), 1.25) * span), M0 = B[b].pose(f0), M1 = B[b].pose(f0 + 1); const q = [0, 1, 2].map((j) => (rnd(i * 11 + j * 7 + seed) - 0.5) * B[b].s[j] * 1.3), p = new THREE.Vector3(...q).applyMatrix4(M0), v = new THREE.Vector3(...q).applyMatrix4(M1).sub(p).multiplyScalar(30); if (p.y > LEVEL - 0.03) continue; o.push({ f0, p, v, w: B[b].warm, e: rnd(i * 17 + seed), h: rnd(i * 19 + seed) }); } return o; };
// the break itself: air torn down through every crack as the plate goes, a curtain of bubbles that shoots under and then climbs back
const burst = (N, seed) => { const P = PLATE(), L = P.live.map((i) => P.cells[i]).flatMap((c) => c.E.flatMap((e) => e.pts)); return Array.from({ length: N }, (_, i) => { const p = L[Math.floor(rnd(i * 7 + seed) * L.length)], near = Math.exp(-Math.hypot(p[0], p[1] - 0.1) / 1.1), a = rnd(i * 11 + seed) * 6.283, q = 0.07 * Math.sqrt(rnd(i * 13 + seed)); return { f0: FALL_R + Math.floor(9 * Math.pow(rnd(i * 17 + seed), 1.4) + 3 * (1 - near)), p: new THREE.Vector3(p[0] + Math.cos(a) * q, sagAt(p[0], p[1], i, FALL_R).y - 0.05 - 0.07 * rnd(i * 19 + seed), p[1] + Math.sin(a) * q), v: new THREE.Vector3(Math.cos(a) * 0.9 * rnd(i * 23 + seed), -(2.2 + 7.5 * Math.pow(rnd(i * 29 + seed), 1.5)) * (0.55 + 0.6 * near), Math.sin(a) * 0.9 * rnd(i * 31 + seed)), w: 0.75 * Math.exp(-Math.hypot(p[0], p[1] + 1.25) / 0.6), e: rnd(i * 37 + seed), h: rnd(i * 41 + seed) }; }); };
const bubM = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U, vertexShader: `attribute float aW; varying float vA; varying vec3 vN; varying vec3 vE; varying float vD; void main(){ vA = aW; vec4 m = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); vN = normalize(mat3(viewMatrix * modelMatrix * instanceMatrix) * normal); vE = normalize(-m.xyz); vD = -m.z; gl_Position = projectionMatrix * m; }`,
  fragmentShader: `uniform vec3 uDeep; varying float vA; varying vec3 vN; varying vec3 vE; varying float vD; void main(){ float k = clamp(dot(normalize(vN), normalize(vE)), 0.0, 1.0); float rim = pow(1.0 - k, 2.2); vec3 n = normalize(vN); float hi = pow(max(0.0, dot(n, normalize(vec3(-0.35, 0.72, 0.6)))), 26.0), lo = pow(max(0.0, dot(n, normalize(vec3(0.3, -0.62, 0.55)))), 7.0); vec3 tint = mix(vec3(0.62, 0.82, 1.0), vec3(1.0, 0.74, 0.44), vA * 0.65); vec3 c = tint * (0.95 * rim + 0.35 * lo) + vec3(1.5) * hi; float f = exp(-pow(vD * 0.15, 2.0)); gl_FragColor = vec4(c * f + uDeep * (1.0 - f) * 0.5, clamp(0.10 + 0.85 * rim + hi + 0.35 * lo, 0.0, 0.96));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
const NB = 2600;
export const Bubbles = ({ f }) => {
  const D = useMemo(() => [...burst(1900, 501), ...spawn(NB, 3, 30)], []), o = useMemo(() => { const g = new THREE.IcosahedronGeometry(1, 3); g.setAttribute("aW", new THREE.InstancedBufferAttribute(new Float32Array(D.map((d) => d.w)), 1)); const m = new THREE.InstancedMesh(g, bubM(), D.length); m.frustumCulled = false; m.userData.noShadow = true; m.renderOrder = 8; return m; }, []);
  const M = new THREE.Matrix4(); D.forEach((d, i) => { const t = (f - d.f0) / 30; if (t <= 0) { o.setMatrixAt(i, M.makeScale(0, 0, 0)); return; } const r = 0.0026 + 0.0225 * Math.pow(d.e, 3.6), tau = 0.20 + 0.10 * d.h, k = tau * (1 - Math.exp(-t / tau)), rise = (0.30 + 9 * r) * (t - k * 0.6); const y = d.p.y + d.v.y * 0.75 * k + rise; const s = r * Math.min(1, t * 9) * (y > LEVEL - 0.02 ? 0 : 1), wob = 0.016 * Math.sin(t * 11 + d.h * 40); o.setMatrixAt(i, M.makeScale(s * 1.12, s * (0.86 + 0.08 * Math.sin(t * 17 + d.e * 30)), s * 1.12).setPosition(d.p.x + d.v.x * 0.75 * k + wob + 0.20 * (d.h - 0.5) * t, y, d.p.z + d.v.z * 0.75 * k + 0.016 * Math.cos(t * 9 + d.h * 30) + 0.20 * (d.e - 0.5) * t)); }); o.instanceMatrix.needsUpdate = true; return <primitive object={o} />;
};
// splinters of ice thrown out of the cracks as it goes: they shoot down, slow, turn and drift back up
const chipM = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: true, uniforms: U, vertexShader: `varying vec3 vP; varying float vD; void main(){ vec4 m = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); vP = m.xyz; vD = -m.z; gl_Position = projectionMatrix * m; }`,
  fragmentShader: `uniform vec3 uDeep; uniform sampler2D tBack; uniform vec2 uRes; varying vec3 vP; varying float vD; void main(){ vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); vec3 e = normalize(-vP); if (dot(n, e) < 0.0) n = -n; float k = clamp(dot(n, e), 0.0, 1.0); vec3 b = textureLod(tBack, gl_FragCoord.xy / uRes + n.xy * 0.05, 2.0).rgb; float l = pow(max(0.0, dot(n, normalize(vec3(-0.4, 0.75, 0.5)))), 3.0); vec3 c = b * 0.7 + vec3(0.10, 0.20, 0.34) * (0.4 + 1.1 * pow(1.0 - k, 1.5)) + vec3(0.75, 0.9, 1.0) * l * 0.85; float f = exp(-pow(vD * 0.17, 2.0)); gl_FragColor = vec4(mix(uDeep, c, f), 0.94);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
const NC = 260;
export const Chips = ({ f }) => {
  const D = useMemo(() => { const P = PLATE(), L = P.live.map((i) => P.cells[i]).flatMap((c) => c.E.flatMap((e) => e.pts)); return Array.from({ length: NC }, (_, i) => { const p = L[Math.floor(rnd(i * 7 + 1) * L.length)], near = Math.exp(-Math.hypot(p[0], p[1] - 0.2) / 0.9), a = rnd(i * 11) * 6.283; return { f0: FALL_R + Math.floor(7 * rnd(i * 13)), p: [p[0], 0, p[1]], v: [Math.cos(a) * 0.9 * rnd(i * 17), -1.2 - 3.4 * rnd(i * 19) - 1.4 * near, Math.sin(a) * 0.9 * rnd(i * 23) + 0.3], r: 0.005 + 0.017 * Math.pow(rnd(i * 29), 3), s: [1, 0.35 + 0.5 * rnd(i * 31), 0.5 + 0.7 * rnd(i * 37)], w: [9 * (rnd(i * 41) - 0.5), 9 * (rnd(i * 43) - 0.5)], a0: 6 * rnd(i * 47) }; }); }, []);
  const o = useMemo(() => { const g = new THREE.IcosahedronGeometry(1, 0), gp = g.attributes.position; for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = gp.getY(i), z = gp.getZ(i), h = Math.sin(x * 91.7 + y * 47.3 + z * 23.9) * 43758.5, k = 0.45 + 0.95 * (h - Math.floor(h)); gp.setXYZ(i, x * k + 0.25 * y, y * k * 0.55, z * (1.5 - 0.6 * k)); } const m = new THREE.InstancedMesh(g, chipM(), NC); m.frustumCulled = false; m.userData.noShadow = true; m.renderOrder = 5; return m; }, []);
  const M = new THREE.Matrix4(), E = new THREE.Euler(), q = new THREE.Quaternion(); D.forEach((d, i) => { const t = (f - d.f0) / 30; if (t <= 0) { o.setMatrixAt(i, M.makeScale(0, 0, 0)); return; } const k = 0.26 * (1 - Math.exp(-t / 0.26)), up = 0.34 * Math.max(0, t - k), y = Math.min(LEVEL - 0.03, d.p[1] + d.v[1] * k + up), g = Math.min(1, t * 12), ta = 0.6 * (1 - Math.exp(-t / 0.6)); o.setMatrixAt(i, M.compose(new THREE.Vector3(d.p[0] + d.v[0] * k, y, d.p[2] + d.v[2] * k), q.setFromEuler(E.set(d.a0 + d.w[0] * ta, d.a0 * 2, d.w[1] * ta)), new THREE.Vector3(d.r * d.s[0] * g, d.r * d.s[1] * g, d.r * d.s[2] * g))); }); o.instanceMatrix.needsUpdate = true; return <primitive object={o} />;
};
const NP = 420;
export const Foam = ({ f }) => {
  const D = useMemo(() => [...burst(330, 907), ...spawn(NP, 77, 22)], []), o = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(D.length * 3), 3)); g.setAttribute("aS", new THREE.BufferAttribute(new Float32Array(D.length * 3), 3)); const t = canvasTex("i48_puff", 256, 256, (c) => { for (let i = 0; i < 90; i++) { const a = rnd(i) * 6.28, q = 78 * Math.sqrt(rnd(i * 3)), r = 14 + 34 * rnd(i * 7), x = 128 + Math.cos(a) * q, y = 128 + Math.sin(a) * q, g2 = c.createRadialGradient(x, y, 0, x, y, r); g2.addColorStop(0, "rgba(255,255,255,0.10)"); g2.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g2; c.fillRect(0, 0, 256, 256); } });
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, tP: { value: t } }, vertexShader: `attribute vec3 aS; varying vec3 vS; uniform vec2 uRes; void main(){ vS = aS; vec4 m = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = aS.x * projectionMatrix[1][1] * uRes.y * 0.5 / max(0.2, -m.z); }`, fragmentShader: `uniform sampler2D tP; varying vec3 vS; void main(){ vec2 p = gl_PointCoord - 0.5; float a = vS.z * 6.283, c = cos(a), s = sin(a); vec2 q = vec2(p.x * c - p.y * s, p.x * s + p.y * c) + 0.5; float k = texture2D(tP, q).a * smoothstep(0.5, 0.36, length(p)); gl_FragColor = vec4(vec3(0.40, 0.62, 0.90), k * vS.y);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }); const p = new THREE.Points(g, m); p.frustumCulled = false; p.userData.noShadow = true; p.renderOrder = 7; return p; }, []);
  const A = o.geometry.attributes.position, S = o.geometry.attributes.aS; D.forEach((d, i) => { const t = (f - d.f0) / 30; if (t <= 0) { A.setXYZ(i, 0, -50, 0); S.setXYZ(i, 0, 0, 0); return; } const tau = 0.22, k = tau * (1 - Math.exp(-t / tau)); A.setXYZ(i, d.p.x + d.v.x * 0.6 * k, Math.min(LEVEL - 0.06, d.p.y + d.v.y * 0.6 * k + 0.22 * t), d.p.z + d.v.z * 0.6 * k); S.setXYZ(i, 0.16 + 0.5 * Math.min(1, t * 1.6) * (0.5 + d.e), 0.85 * Math.min(1, t * 6) * Math.exp(-t * 1.9), d.h); }); A.needsUpdate = true; S.needsUpdate = true; return <primitive object={o} />;
};
// fine specks drifting in the water: depth for the eye
export const Specks = ({ f }) => { const o = useMemo(() => glows(Array.from({ length: 170 }, (_, i) => [-1.8 + 3.6 * rnd(i * 3), -3.2 + 3.1 * rnd(i * 5), -2.6 + 3.2 * rnd(i * 7), [0.010, 0.015, 0.022][i % 3], "#9CC4F2"]), { opacity: 0.55 }), []); return <group position={[0.0016 * f, 0.0011 * f, 0]}><primitive object={o} /></group>; };
