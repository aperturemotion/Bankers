// @ts-nocheck
// ★ V49 builder E — THE STADIUM ROUND THE FILM NIGHT: instanced seats on stepped concrete, aisles with nosings, vomitories, fascias with ribbon boards, suites, rim, roofs on lattice
//   trusses (all floodlights off), covers over the closed bays, plain grass. Real metres (the station draws it in a group of scale SC).
import React, { useMemo } from "react";
import * as THREE from "three";
import { Batch, T, TN, S, Glo, canvasTex, cap, rnd, mat4, mUV, mergeGeometries, instanced } from "./e49_kit";
import { seen } from "./e49_stadcam";
import { BAYS, TIERS, at, bayLen, rowY, STAND, closed, ordOf, GANG, OUT_D, noUpper, AISLE, SP, VOMS, LH, WH, R0, D2 } from "./e49_bowl";

// ── the light in the seats: one shader for all three levels of detail. uN = the share of seats sold (0…0.43); aOrd = the seat's place in the count, 0…1 ─────────
export const U = { uN: { value: 0 }, uHot: { value: 1 } };
const wearT = () => canvasTex("e49_wear", 1024, 1024, (c, w, h) => { c.fillStyle = "#F3F3F3"; c.fillRect(0, 0, w, h);   // one repeat = 0.5 m: sun-bleached mottle, rain streaks, scuffs, a fine moulded stipple
  for (let i = 0; i < 260; i++) { const x = rnd(i * 5) * w, y = rnd(i * 7) * h, r = 40 + 170 * rnd(i * 3), k = rnd(i * 9) > 0.5 ? "255,255,255" : "120,120,130"; for (const [dx, dy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) { const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); g.addColorStop(0, `rgba(${k},0.07)`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); } }
  for (let i = 0; i < 15000; i++) { c.fillStyle = rnd(i) > 0.5 ? "rgba(255,255,255,0.16)" : "rgba(70,70,80,0.08)"; c.fillRect(rnd(i * 11) * w, rnd(i * 13) * h, 2.2, 2.2); } for (let i = 0; i < 34; i++) { c.fillStyle = `rgba(90,90,100,${0.02 + 0.035 * rnd(i)})`; c.fillRect(rnd(i * 17) * w, rnd(i * 19) * h * 0.6, 2 + 5 * rnd(i * 23), 120 + 300 * rnd(i * 29)); }
  c.lineCap = "round"; for (let i = 0; i < 70; i++) { const x = rnd(i * 31) * w, y = rnd(i * 37) * h, l = 12 + 90 * Math.pow(rnd(i * 41), 2), q = rnd(i * 43) * 3.1; c.strokeStyle = rnd(i * 47) > 0.5 ? "rgba(255,255,255,0.30)" : "rgba(60,60,70,0.13)"; c.lineWidth = 1 + 1.6 * rnd(i); c.beginPath(); c.moveTo(x, y); c.lineTo(x + l * Math.cos(q), y + l * Math.sin(q)); c.stroke(); } });
export const seatMat = (o = {}) => {
  const m = TN("brown_leather", o.tile ?? 0.5, "#FFFFFF", { rough: 0.55, ns: o.ns ?? 0.25, noRough: true, env: 0.9, side: THREE.DoubleSide, key: o.key }).clone(); m.color.set("#FFFFFF"); if (o.near) { m.map = wrapT(wearT(), 2, 2); m.normalScale.set(0.7, 0.7); }
  m.onBeforeCompile = (sh) => { sh.uniforms.uN = U.uN; sh.uniforms.uHot = U.uHot;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aOrd; attribute float aTint; uniform float uN; varying float vOn; varying float vHot; varying float vTi; varying vec3 vSp;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vOn = clamp((uN - aOrd) * 60000.0, 0.0, 1.0); vHot = vOn * exp(-max(0.0, uN - aOrd) / 0.018); vTi = aTint; vSp = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n uniform float uHot; varying float vOn; varying float vHot; varying float vTi; varying vec3 vSp;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec3 w49 = diffuseColor.rgb; vec3 cOff = mix(vec3(0.075, 0.215, 0.62), vec3(0.110, 0.300, 0.80), vTi); vec3 cOn = mix(vec3(0.34, 0.15, 0.03), vec3(0.42, 0.20, 0.04), vTi); diffuseColor.rgb = mix(cOff, cOn, vOn) * w49;`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        { float e49 = abs(dot(normalize(normal), normalize(vViewPosition))); float core = ${o.near ? "0.34 + 0.66 * smoothstep(0.46, 0.86, vSp.y) * (0.55 + 0.45 * e49)" : "0.62 + 0.38 * e49"};
          totalEmissiveRadiance += vOn * w49 * core * ${o.near ? "0.88" : "1.0"} * (mix(vec3(1.0, 0.40, 0.022), vec3(1.0, 0.49, 0.045), vTi) * 0.26 + uHot * vHot * vec3(0.40, 0.24, 0.06)); }`);
  }; m.customProgramCacheKey = () => "e49seat" + (o.near ? "n" : "f"); return m;
};
const rr = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
export const noUv = (g) => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!["position", "normal", "uv"].includes(k)) q.deleteAttribute(k); return q; };
// local frame: x along the row, y up from the tread, −z toward the pitch, +z the back
const RECL = 0.16;
const geoC = () => { const q = (a, b, c, d) => [a, b, c, a, c, d].flat(), P = []; const w = 0.22, y0 = 0.40, y1 = 0.86, z0 = 0.17, z1 = 0.255, th = 0.055; const F = (y, z) => (s) => [s * w, y, z]; const a = F(y0, z0), b = F(y1, z1), c = F(y1, z1 + 0.03), d = F(y0, z0 + 0.03), e = F(0.80, z1 - 0.085), g = F(0.42, z0 - 0.085);
  P.push(...q(c(1), c(-1), d(-1), d(1)).reverse().length ? [...d(-1), ...d(1), ...c(1), ...d(-1), ...c(1), ...c(-1)] : []);   // the back's rear face
  P.push(...a(1), ...a(-1), ...b(-1), ...a(1), ...b(-1), ...b(1)); P.push(...b(-1), ...c(-1), ...c(1), ...b(-1), ...c(1), ...b(1));                    // its front face and top
  P.push(...g(1), ...g(-1), ...e(-1), ...g(1), ...e(-1), ...e(1)); P.push(...e(-1), ...[-w, 0.80, z1 - 0.03], ...[w, 0.80, z1 - 0.03], ...e(-1), ...[w, 0.80, z1 - 0.03], ...e(1));                    // the folded pan
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((P.length / 3) * 2), 2)); G.computeVertexNormals(); return G; };
export const slab = (w, h, r, t, bev, cs, hole) => { const s = rr(w, h, r); if (hole) { const p = new THREE.Path(), [hw, hh, hy] = hole; p.moveTo(-hw + hh, hy - hh); p.absarc(-hw + hh, hy, hh, -Math.PI / 2, Math.PI / 2, true); p.lineTo(hw - hh, hy + hh); p.absarc(hw - hh, hy, hh, Math.PI / 2, -Math.PI / 2, true); p.lineTo(-hw + hh, hy - hh); s.holes.push(p); } const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: bev > 0 ? 3 : 0, curveSegments: cs, steps: 1 }); g.translate(0, 0, -t / 2); return g; };
const bend = (g, k) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, p.getZ(i) - k * x * x); } const q = g.attributes.normal; for (let i = 0; i < p.count; i++) if (Math.abs(q.getZ(i)) > 0.98) { const s = Math.sign(q.getZ(i)), n = 2 * k * p.getX(i), l = Math.hypot(n, 1); q.setXYZ(i, (s * n) / l, 0, s / l); } return g; };
const geoB = () => mergeGeometries([slab(0.44, 0.45, 0.07, 0.03, 0, 2).applyMatrix4(mat4([0, 0.64, 0.225], [RECL, 0, 0])), slab(0.42, 0.38, 0.07, 0.04, 0, 2).applyMatrix4(mat4([0, 0.60, 0.13], [RECL * 0.8, 0, 0]))].map(noUv));
export const frameAt = (p, y) => { const th = Math.atan2(p.ox, p.oz); return new THREE.Matrix4().compose(new THREE.Vector3(p.x, y, p.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), th), new THREE.Vector3(1, 1, 1)); };
const EYE = [-16, 40, 84];   // the camera's first place: the seats under it get the fuller shell
const seats = () => {
  const L = { B: [], C: [] }, N = STAND.length; STAND.forEach((q, i) => { if (!seen(q.x, q.y + 0.6, q.z)) return; const p = at(BAYS[q.bi], q.d, q.u), r = Math.hypot(p.x - EYE[0], q.y - EYE[1], p.z - EYE[2]); L[r < 28 ? "B" : "C"].push([ordOf(i, N), frameAt(p, q.y), i]); });
  const mk = (geo, mat, list) => { const o = new Float32Array(list.length), t = new Float32Array(list.length); const im = new THREE.InstancedMesh(geo, mat, list.length); list.forEach(([v, m, i], k) => { im.setMatrixAt(k, m); o[k] = v; t[k] = rnd(i * 3 + 1); }); geo.setAttribute("aOrd", new THREE.InstancedBufferAttribute(o, 1)); geo.setAttribute("aTint", new THREE.InstancedBufferAttribute(t, 1)); im.frustumCulled = false; im.receiveShadow = true; im.userData.noShadow = true; return im; };
  const G = new THREE.Group(), far = seatMat({ key: 1 }); G.add(mk(geoC(), far, L.C)); G.add(mk(geoB(), far, L.B)); G.userData.counts = [L.B.length, L.C.length]; return G;
};

// ── stepped concrete: every row's tread and riser, tier by tier, bay by bay; it takes a little of the seats' gold ──────────────────
const concM = (o = {}) => { const m = T("concrete_floor_worn_001", o.tile ?? 4, { color: o.color ?? "#A9B4C4", env: 0.8, side: THREE.DoubleSide }).clone(); m.onBeforeCompile = (sh) => { sh.uniforms.uN = U.uN; sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aOrd; varying float vO49;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vO49 = aOrd;"); sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n uniform float uN; varying float vO49;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += clamp((uN - vO49) * 150.0, 0.0, 1.0) * diffuseColor.rgb * vec3(1.0, 0.56, 0.18) * 0.34;"); }; m.customProgramCacheKey = () => "e49conc"; return m; };
const rowOrd = (() => { const m = {}; STAND.forEach((s, i) => { const k = s.bi + "|" + s.t + "|" + s.r, o = ordOf(i, STAND.length), q = (m[k] ??= [o, o]); q[0] = Math.min(q[0], o); q[1] = Math.max(q[1], o); }); return (b, t, r) => { const q = m[b + "|" + t + "|" + r]; return q ? (q[0] + q[1]) / 2 : 1e6; }; })();
class Sweep { constructor() { this.p = []; this.u = []; this.o = []; }
  quad(a, b, c, d, ua, ub, uc, ud, o) { this.p.push(...a, ...b, ...c, ...a, ...c, ...d); this.u.push(...ua, ...ub, ...uc, ...ua, ...uc, ...ud); for (let i = 0; i < 6; i++) this.o.push(o); }
  /** a strip of bay bi between profile points (d0, y0) → (d1, y1) */
  strip(bi, d0, y0, d1, y1, o = 1e6, u0 = 0, u1 = 1) { const b = BAYS[bi], n = b.k === "cor" ? 7 : 1, L = bayLen(b, (d0 + d1) / 2), v1 = Math.hypot(d1 - d0, y1 - y0); for (let i = 0; i < n; i++) { const s0 = u0 + ((u1 - u0) * i) / n, s1 = u0 + ((u1 - u0) * (i + 1)) / n, P = (s, d, y) => { const q = at(b, d, s); return [q.x, y, q.z]; }; const off = bi * 3.7; this.quad(P(s0, d0, y0), P(s1, d0, y0), P(s1, d1, y1), P(s0, d1, y1), [off + s0 * L, 0], [off + s1 * L, 0], [off + s1 * L, v1], [off + s0 * L, v1], o); } }
  mesh(m, shadow = true) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute("aOrd", new THREE.Float32BufferAttribute(this.o, 1)); g.computeVertexNormals(); const e = new THREE.Mesh(g, m); e.frustumCulled = false; e.receiveShadow = true; if (shadow) e.castShadow = true; else e.userData.noShadow = true; return e; } }
const ribT = () => canvasTex("e49_ribbon", 4096, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0A2450"); g.addColorStop(1, "#123B7E"); c.fillStyle = g; c.fillRect(0, 0, w, h); ["STADIUM FILM NIGHT", "AVENGERS: DOOMSDAY", "STADIUM FILM NIGHT", "AVENGERS: DOOMSDAY"].forEach((s, i) => cap(c, s, (w * (i + 0.5)) / 4, 88, 50, { color: i % 2 ? "#FFC874" : "#BFD6F7", track: 0.06 })); c.fillStyle = "rgba(0,0,0,0.3)"; for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 2, h); });
const suiteT = () => canvasTex("e49_suite", 2048, 512, (c, w, h) => { c.fillStyle = "#1A2433"; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { const x = (i * w) / 16, on = rnd(i * 7) > 0.42, g = c.createLinearGradient(0, 60, 0, h - 60); g.addColorStop(0, on ? "#FFD79A" : "#26364E"); g.addColorStop(1, on ? "#9A6630" : "#141D2B"); c.fillStyle = g; c.fillRect(x + 7, 56, w / 16 - 14, h - 120); if (on) { c.fillStyle = "rgba(40,24,12,0.7)"; for (let k = 0; k < 3; k++) c.fillRect(x + 22 + k * 30, h - 190, 18, 126); c.fillStyle = "#FFF3D8"; c.fillRect(x + 40, 74, 40, 8); } c.fillStyle = "#6E7F96"; c.fillRect(x, 40, 6, h - 80); } c.fillStyle = "#8494A8"; c.fillRect(0, 34, w, 14); c.fillRect(0, h - 58, w, 16); });
const facT = () => canvasTex("e49_facade", 2048, 2048, (c, w, h) => { c.fillStyle = "#46566C"; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "20,28,40" : "150,170,196"},${0.05 * rnd(i * 3)})`; c.fillRect(rnd(i * 5) * w, rnd(i * 7) * h, 30 + 200 * rnd(i), 6 + 90 * rnd(i * 9)); } for (let l = 0; l < 4; l++) { const y = 200 + l * 470; const g = c.createLinearGradient(0, y, 0, y + 250); g.addColorStop(0, "#FFD8A0"); g.addColorStop(1, "#8C5A2C"); for (let i = 0; i < 8; i++) { const x = (i * w) / 8 + 16; c.fillStyle = rnd(i * 13 + l * 5) > 0.2 ? g : "#1B2636"; c.fillRect(x, y, w / 8 - 32, 250); c.fillStyle = "rgba(24,18,14,0.55)"; c.fillRect(x + 60, y + 120, 34, 130); c.fillRect(x + 150, y + 96, 12, 154); c.fillStyle = "#20304A"; c.fillRect(x, y + 176, w / 8 - 32, 9); } c.fillStyle = "#5E7088"; c.fillRect(0, y + 262, w, 26); c.fillStyle = "#2B384A"; c.fillRect(0, y - 26, w, 14); } });
export const emis = (t, k, o = {}) => new THREE.MeshStandardMaterial({ map: t, emissive: "#FFFFFF", emissiveMap: t, emissiveIntensity: k, roughness: 0.5, side: THREE.DoubleSide, ...o });
export const wrapT = (t, u, v = 1) => { const q = t.clone(); q.wrapS = q.wrapT = THREE.RepeatWrapping; q.repeat.set(u, v); q.needsUpdate = true; return q; };

const bowl = () => {
  const G = new THREE.Group(), C = new Sweep(), W = new Sweep(), Rb = new Sweep(), Su = new Sweep(), Fa = new Sweep(), Top = new Sweep();
  const steps = [], nose = [], rails = new Batch(), up = (bi) => !noUpper(bi);
  BAYS.forEach((b, bi) => {
    TIERS.forEach((Q, t) => {
      if (t >= 2 && !up(bi)) return;
      for (let r = 0; r < Q.rows; r++) { const d = Q.d0 + r * Q.dp, y = rowY(t, r), o = rowOrd(bi, t, r); C.strip(bi, d, y, d + Q.dp, y, o); if (r + 1 < Q.rows) C.strip(bi, d + Q.dp, y, d + Q.dp, rowY(t, r + 1), o);
        // aisle: a half step on every tread at the bay's start, with a pale nosing
        const s = AISLE / 2 / bayLen(b, d), p = at(b, d + Q.dp - 0.2, 0), m = frameAt(p, y), h = (r + 1 < Q.rows ? rowY(t, r + 1) - y : 0.5) / 2; if (r + 1 < Q.rows) { steps.push(m.clone().multiply(mat4([0, h / 2, 0], [0, 0, 0], [1, h / 0.25, 1]))); nose.push(m.clone().multiply(mat4([0, h + 0.004, -0.17]))); nose.push(m.clone().multiply(mat4([0, 0.004, -0.57]))); } }
      // the tier's front: a parapet, a cap, the fascia with its ribbon board below
      const dF = Q.d0 - 0.16, yF = Q.y0; if (t !== 3) { W.strip(bi, dF, yF - (t ? 1.75 : 1.2), dF, yF + 0.86); W.strip(bi, dF, yF + 0.86, dF + 0.14, yF + 0.86); W.strip(bi, dF + 0.14, yF + 0.86, dF + 0.14, yF); W.strip(bi, dF + 0.14, yF, Q.d0, yF); }
      if (t === 1 || t === 2) { const k0 = Rb.u.length, L = bayLen(b, dF - 0.10); Rb.strip(bi, dF - 0.10, yF - 1.0, dF - 0.10, yF + 0.45); for (let k = k0; k < Rb.u.length; k += 2) Rb.u[k] = (bi % 4) / 4 + (1 - (Rb.u[k] - bi * 3.7) / L) / 4; }
      if (t === 1 || t === 2) W.strip(bi, dF, yF - 1.75, dF + 5, yF - 1.55);
    });
    W.strip(bi, 18.5, rowY(0, 21), 18.5, 12); W.strip(bi, 18.5, rowY(0, 21) + 2.6, 14.6, 10.4); Su.strip(bi, 25.95, 18.5, 25.95, up(bi) ? 21.2 : 20.4);
    if (up(bi)) { C.strip(bi, GANG.d0, GANG.y, GANG.d1, GANG.y, rowOrd(bi, 2, 6)); W.strip(bi, GANG.d1, GANG.y, GANG.d1, rowY(3, 0) + 0.02); Top.strip(bi, 41.2, rowY(3, 10), OUT_D, rowY(3, 10)); W.strip(bi, OUT_D, rowY(3, 10), OUT_D, rowY(3, 10) + 0.86); W.strip(bi, OUT_D, rowY(3, 10) + 0.86, OUT_D + 0.24, rowY(3, 10) + 0.86); Fa.strip(bi, OUT_D + 0.24, 0, OUT_D + 0.24, rowY(3, 10) + 0.86); }
    else { W.strip(bi, 25.95, 20.4, 26.2, 20.4); Fa.strip(bi, 26.2, 0, 26.2, 20.4); }
    // pilasters down the outer wall, a rail on the rim
    const dO = up(bi) ? OUT_D + 0.4 : 26.4, hO = up(bi) ? 33.9 : 20.6; for (const u of [0, 0.25, 0.5, 0.75]) { const p = at(b, dO, u); rails.add("fin", new THREE.BoxGeometry(0.5, hO, 0.55), frameAt(p, hO / 2)); }
    if (up(bi)) { const n = b.k === "cor" ? 6 : 4; for (let i = 0; i < n; i++) { const p = at(b, OUT_D + 0.12, i / n), q = at(b, OUT_D + 0.12, (i + 1) / n), y = rowY(3, 10) + 0.86; rails.rod("rail", [p.x, y, p.z], [p.x, y + 0.34, p.z], 0.022, 6); rails.rod("rail", [p.x, y + 0.34, p.z], [q.x, y + 0.34, q.z], 0.024, 8); }
      const a = at(b, GANG.d1 + 0.3, 0), c = at(b, 40.6, 0); for (let r = 0; r < 11; r += 2) { const p = at(b, 32.4 + r * 0.8 + 0.6, 0), y = rowY(3, r); rails.rod("rail", [p.x, y, p.z], [p.x, y + 1.02, p.z], 0.02, 6); if (r + 2 < 11) { const q = at(b, 32.4 + (r + 2) * 0.8 + 0.6, 0); rails.rod("rail", [p.x, y + 1.02, p.z], [q.x, rowY(3, r + 2) + 1.02, q.z], 0.022, 6); } } }
  });
  const Cv = new Sweep(); BAYS.forEach((b, bi) => { if (!closed(bi)) return; TIERS.forEach((Q, t) => { if (t >= 2 && noUpper(bi)) return; const e = Q.d0 + Q.rows * Q.dp; Cv.strip(bi, Q.d0 + 0.05, rowY(t, 0) + 0.10, Q.d0 + 0.12, rowY(t, 0) + 0.98); for (let r = 0; r < Q.rows; r += 2) { const q = Math.min(Q.rows - 1, r + 2); if (q > r) Cv.strip(bi, Q.d0 + 0.12 + r * Q.dp, rowY(t, r) + 0.98 - (r % 4 ? 0.10 : 0), Q.d0 + 0.12 + q * Q.dp, rowY(t, q) + 0.98 - (q % 4 ? 0.10 : 0)); } }); });
  G.add(Cv.mesh(TN("hessian_230", 1.4, "#1C2E52", { rough: 0.85, ns: 0.8, noRough: true, env: 0.7, side: THREE.DoubleSide })));
  const wallM = concM({ tile: 3, color: "#93A2B8" });
  G.add(C.mesh(concM({}))); G.add(W.mesh(wallM)); G.add(Top.mesh(concM({ tile: 2.2, color: "#98A4B5" })));
  Rb.u = Rb.u.map((v, i) => (i % 2 ? v / 1.45 : v)); G.add(Rb.mesh(emis(wrapT(ribT(), 1), 0.75, { envMapIntensity: 0.2 }), false)); Su.u = Su.u.map((v, i) => (i % 2 ? v / 2.7 : v / 44)); G.add(Su.mesh(emis(wrapT(suiteT(), 1), 0.75), false)); Fa.u = Fa.u.map((v, i) => (i % 2 ? v / 34 : v / 30)); G.add(Fa.mesh(emis(wrapT(facT(), 1), 0.55)));
  G.add(instanced(new THREE.BoxGeometry(1.06, 0.25, 0.4), T("concrete_floor_worn_001", 1, { color: "#C2CCD9" }), steps, { cast: false })); G.add(instanced(new THREE.BoxGeometry(1.06, 0.012, 0.055), S("#D9C36A", 0.7), nose, { cast: false }));
  // vomitories: a concrete box let into the stand, a lit tunnel at its back
  const V = new Batch(); for (const v of VOMS) { const b = BAYS[v.bay], Q = TIERS[v.t], y0 = rowY(v.t, v.r0), y1 = rowY(v.t, v.r1), d0 = Q.d0 + v.r0 * Q.dp, d1 = Q.d0 + (v.r1 + 1) * Q.dp, ww = (v.n + 0.6) * SP, p = at(b, d0, 0.5), m = frameAt(p, y0), D = d1 - d0; const box = (k, c, s, r) => V.add(k, new THREE.BoxGeometry(...s), m.clone().multiply(mat4(c, r)));
    for (const s of [-1, 1]) box("conc", [s * ww / 2, (y1 - y0) / 2 + 0.28, D / 2], [0.2, y1 - y0 + 1.2, D]); box("conc", [0, y1 - y0 + 0.62, D - 0.1], [ww, 0.52, 0.2]); box("dark", [0, 0.012, D / 2], [ww - 0.2, 0.024, D]); box("lit", [0, (y1 - y0) / 2 + 0.18, D - 0.215], [ww - 0.24, y1 - y0 + 0.3, 0.02]); box("conc", [0, 0.42, 0.06], [ww, 0.84, 0.12]); }
  G.add(V.group({ conc: (() => { const m = T("concrete_floor_worn_001", 3, { color: "#C6D0DE" }).clone(); m.emissive = new THREE.Color("#3C4C68"); m.emissiveIntensity = 0.55; m.emissiveMap = m.map; return m; })(), dark: S("#141B27", 0.9), lit: new THREE.MeshBasicMaterial({ color: new THREE.Color("#E8A55A").multiplyScalar(0.62) }) }));
  G.add(rails.group({ fin: T("concrete_floor_worn_001", 3, { color: "#8D9BB0" }), rail: S("#A9B6C6", 0.4, 0.8) }));
  return G;
};

// ── roofs over the two long sides: lattice trusses cantilevered from the back, sheeting on the outer part only, lamp rails along the lip ─────
const roofs = () => {
  const B = new Batch(), lamps = [], lampsH = [];
  for (const s of [-1, 1]) { const X = (d) => s * (WH + d);
    for (let k = 0; k <= 12; k++) { const z = -36 + k * 6, top = (d) => 48 - (44 - d) * 0.09, bot = (d) => 45.2 - (44 - d) * 0.0 + (44 - d) * 0.012; const ds = [44, 40.5, 37, 33.5, 30, 26.5, 23];
      B.rod("steel", [X(44), 0, z], [X(44), 48, z], 0.34, 10); B.rod("steel", [X(48), 0, z], [X(44), 40, z], 0.2, 8);
      for (let i = 0; i < ds.length - 1; i++) { const a = ds[i], b = ds[i + 1]; B.rod("steel", [X(a), top(a), z], [X(b), top(b), z], 0.17, 8); B.rod("steel", [X(a), bot(a), z], [X(b), bot(b), z], 0.15, 8); B.rod("steel", [X(a), i % 2 ? top(a) : bot(a), z], [X(b), i % 2 ? bot(b) : top(b), z], 0.085, 6); B.rod("steel", [X(b), top(b), z], [X(b), bot(b), z], 0.085, 6); }
      if (k < 12) { for (const d of ds) B.rod("steel", [X(d), top(d), z], [X(d), top(d), z + 6], d === 23 ? 0.16 : 0.09, 6); B.rod("steel", [X(23), bot(23), z], [X(23), bot(23), z + 6], 0.13, 6); for (let j = 0; j < 4; j++) { const p = [X(22.8), 45.0, z + 0.75 + j * 1.5]; B.rbox("head", [p[0] + s * 0.05, p[1], p[2]], [0.5, 0.42, 0.72], 0.05, [0, 0, s * 0.5]); lamps.push(mat4([p[0] - s * 0.17, p[1] - 0.13, p[2]], [0, 0, s * (0.5 - Math.PI / 2) + (s > 0 ? 0 : 0)])); lampsH.push([p[0] - s * 0.4, p[1] - 0.3, p[2]]); } } }
    const sh = new THREE.BoxGeometry(11.4, 0.12, 73.5); B.add("sheet", sh, mat4([X(39.4), 48.05 - 0.41 + 0.3, 0], [0, 0, s * 0.09])); }
  const G = new THREE.Group(); G.add(B.group({ steel: TN("rusty_painted_metal", 2, "#8FA3BD", { rough: 0.6, metal: 0.4, ns: 0.4 }), head: S("#232C39", 0.5, 0.6), sheet: TN("box_profile_metal_sheet", 5, "#7D93B0", { rough: 0.6, metal: 0.5, ns: 1 }) })); G.userData.lamps = lampsH; return G;
};
// ── the four floodlight masts, switched off for the film ───────────────────────────────────────────────────────────────────────────────────────────────
export const MASTS = [[-92, -86], [92, -86], [94, 100], [-100, 96]];
const masts = () => {
  const B = new Batch(), hal = []; for (const [x, z] of MASTS) { const w = (y) => 2.6 - 1.7 * (y / 70), leg = (i, y) => { const a = (i * Math.PI) / 2 + Math.PI / 4; return [x + w(y) * Math.cos(a), y, z + w(y) * Math.sin(a)]; };
    for (let l = 0; l < 10; l++) { const y0 = l * 7, y1 = y0 + 7; for (let i = 0; i < 4; i++) { B.rod("st", leg(i, y0), leg(i, y1), 0.16, 6); B.rod("st", leg(i, y0), leg((i + 1) % 4, y1), 0.075, 5); B.rod("st", leg(i, y1), leg((i + 1) % 4, y1), 0.075, 5); } }
    const a = Math.atan2(-x, -z), m = mat4([x, 73.5, z], [0, a, 0]).multiply(mat4([0, 0, 0], [0.34, 0, 0])); B.add("st", new THREE.BoxGeometry(12, 0.24, 0.3), m.clone().multiply(mat4([0, 4.2, -0.5]))); B.add("st", new THREE.BoxGeometry(12, 0.24, 0.3), m.clone().multiply(mat4([0, -4.2, -0.5]))); for (const u of [-5.8, 0, 5.8]) B.add("st", new THREE.BoxGeometry(0.24, 8.6, 0.3), m.clone().multiply(mat4([u, 0, -0.5]))); B.add("cat", new THREE.BoxGeometry(12.4, 0.1, 1.3), m.clone().multiply(mat4([0, -4.6, -1.0])));
    for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) { const q = m.clone().multiply(mat4([-5.25 + i * 1.5, -3.2 + j * 1.6, 0])); B.add("head", new THREE.CylinderGeometry(0.62, 0.42, 0.5, 14), q.clone().multiply(mat4([0, 0, -0.1], [Math.PI / 2, 0, 0]))); B.add("lens", new THREE.CircleGeometry(0.54, 16), q.clone().multiply(mat4([0, 0, 0.17])), false); }
    hal.push([x + 1.5 * Math.sin(a), 73, z + 1.5 * Math.cos(a)]); }
  const G = B.group({ st: TN("rusty_painted_metal", 2, "#7F93AC", { rough: 0.6, metal: 0.4, ns: 0.3 }), cat: S("#3A475A", 0.7, 0.4), head: S("#1E2632", 0.5, 0.5), lens: S("#2A3546", 0.12, 0.6, { envMapIntensity: 1.6 }) }); G.userData.halos = hal; return G;
};

// ── the grass: plain, a little worn, no lines and no goals ──────────────────────────────────────────────────────────────────
const lawnT = () => canvasTex("e50_lawn", 2048, 2970, (c, w, h) => { c.fillStyle = "#2B5F38"; c.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { const l = rnd(i * 3) > 0.5; c.fillStyle = l ? `rgba(150,204,120,${0.09 * rnd(i)})` : `rgba(4,26,14,${0.15 * rnd(i)})`; c.fillRect(rnd(i * 7 + 1) * w, rnd(i * 11 + 2) * h, 2 + 5 * rnd(i * 13), 2 + 9 * rnd(i * 17)); }
  for (let i = 0; i < 160; i++) { const x = rnd(i * 5) * w, y = rnd(i * 9) * h, r = 30 + 160 * rnd(i), g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rnd(i * 2) > 0.5 ? "rgba(150,140,80,0.10)" : "rgba(8,40,20,0.16)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); } });
const lawn = () => { const G = new THREE.Group(), apron = new THREE.Shape(); const N = 96; for (let i = 0; i <= N; i++) { const bi = Math.floor((i / N) * 38) % 38, u = ((i / N) * 38) % 1, p = at(BAYS[bi], 0.8, u); (i ? apron.lineTo : apron.moveTo).call(apron, p.x, -p.z); }
  const ap = new THREE.Mesh(mUV(new THREE.ShapeGeometry(apron)).rotateX(-Math.PI / 2), T("asphalt_02", 5, { color: "#8C9AB0" })); ap.receiveShadow = true; G.add(ap);
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(2 * WH - 5, 2 * LH - 5).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: lawnT(), color: new THREE.Color(1.7, 1.7, 1.6), roughness: 0.95, envMapIntensity: 1.1 })); pm.position.y = 0.10; pm.receiveShadow = true; G.add(pm); return G; };
let _B = null;
export const bowlGroup = () => { if (_B) return _B; const G = new THREE.Group(), s = seats(); G.add(s, bowl(), roofs(), masts(), lawn()); G.userData = { counts: s.userData.counts }; return (_B = G); };
