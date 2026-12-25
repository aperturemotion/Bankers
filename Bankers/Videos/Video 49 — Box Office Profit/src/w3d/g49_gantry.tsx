// @ts-nocheck
// ★ V49 builder G — THE TWO BREAK-EVEN GANTRIES (box-truss, ballasted feet, a printed panel clamped under the beam) and THE FINISH TAPE between two
//   wheeled posts. The tape rolls from the first gantry to the second one; it bellies back while it runs and swings through once when it stops.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { T, TN, S, PH, rb, cyl, tube, at, merge, mat4, M, Inst, Blob, say, boxUV, lathe } from "./c48_kit";
import { memo } from "./c48r_kit";
import { truss, bar, ALU, DARKST, paint, concrete } from "./g49_kit";
import { NEAR, FAR, TAPE, T as Tm } from "./g49_lay";
const K = [-1, 1], INK = "#0E2A52", WHITE = "#F6F4EE";

/** the panel: a navy head with BREAK-EVEN, the figure, whose estimate it is; layout in metres, printed at `px` pixels a metre */
export const boardTex = (id, w, h, fig, est, o) => canvasTex("g49_board" + id, Math.round(w * o.px), Math.round(h * o.px), (c, W, H) => {
  const m = o.px, cap = (s, x, y, capH, maxW, color, track = 0) => { let p = (capH / 0.70) * m; c.font = `800 ${p}px ${o.font ?? "sans"}`; say(c, s, x, y, p, { w: 800, color, track, maxW: maxW * m }); };
  c.fillStyle = WHITE; c.fillRect(0, 0, W, H); c.fillStyle = INK; c.fillRect(0, 0, W, o.head * m);
  cap("BREAK-EVEN", W / 2, (o.head / 2 + o.headCap / 2) * m, o.headCap, w * 0.9, WHITE, 0.02 * m);
  cap(fig, W / 2, o.figY * m, o.figCap, w - 0.30, INK); cap(est, W / 2, o.estY * m, o.estCap, w * 0.9, "#1F4E96", 0.015 * m);
  c.strokeStyle = INK; c.lineWidth = 0.022 * m; c.strokeRect(0.055 * m, 0.055 * m, W - 0.11 * m, H - 0.11 * m);
  // weather: rain streaks from the top edge, dust toward the foot, tiny scuffs
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${rnd(i) < 0.6 ? "96,84,66" : "255,255,255"},${0.030 * rnd(i * 3)})`; c.fillRect(rnd(i * 1.7) * W, 0, 1 + 5 * rnd(i * 2.3), H * (0.15 + 0.8 * rnd(i * 5.1))); }
  const g = c.createLinearGradient(0, H * 0.7, 0, H); g.addColorStop(0, "rgba(120,96,66,0)"); g.addColorStop(1, "rgba(120,96,66,0.10)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(70,60,50,${0.10 * rnd(i * 7)})`; c.fillRect(rnd(i * 11) * W, rnd(i * 13) * H, 1 + 10 * rnd(i * 17), 1.5); }
});
const Gantry = ({ G, id, fig, est, o }) => {
  const g = useMemo(() => {
    const w = 0.24, legH = G.beam + 0.12, al = [], dk = [], cl = [], strap = [], cr = [];
    for (const k of K) { al.push(at(truss(legH, w, 0.26), [k * G.legX, 0.03, 0])); dk.push(at(rb(0.62, 0.014, 1.0, 0.004), [k * G.legX, 0.010, 0])); for (const a of K) for (const b of K) dk.push(at(cyl(0.012, 0.012, 0.03, 10), [k * G.legX + a * 0.11, 0.03, b * 0.11]));
      for (const z of K) al.push(bar([k * G.legX, 1.15, z * 0.10], [k * G.legX, 0.03, z * 0.47], 0.018, 10)); }
    al.push(at(truss(2 * G.legX + w + 0.36, w, 0.28), [-(G.legX + w / 2 + 0.18), G.beam, 0], [0, 0, -Math.PI / 2]));
    // the lower tie bar the panel's foot is clamped to, and the clamps
    al.push(bar([-G.legX, G.y - 0.07, 0.10], [G.legX, G.y - 0.07, 0.10], 0.024, 14));
    for (let i = 0; i < 4; i++) { const x = (i / 3 - 0.5) * (G.w - 0.5); cl.push(at(rb(0.055, G.beam - 0.12 - (G.y + G.h) + 0.09, 0.012, 0.003), [x, (G.beam - 0.12 + G.y + G.h - 0.04) / 2, 0.128]), at(rb(0.07, 0.05, 0.07, 0.008), [x, G.beam - 0.10, 0.12]), at(rb(0.055, 0.12, 0.012, 0.003), [x, G.y - 0.03, 0.128]), at(rb(0.07, 0.06, 0.06, 0.008), [x, G.y - 0.07, 0.11])); }
    // frame of the panel (mitred aluminium angle)
    const fz = 0.16, e = 0.034; for (const k of K) { cr.push(at(rb(G.w + 2 * e, e, 0.05, 0.004), [0, G.y + G.h / 2 + k * (G.h / 2 + e / 2), fz - 0.008]), at(rb(e, G.h, 0.05, 0.004), [k * (G.w / 2 + e / 2), G.y + G.h / 2, fz - 0.008])); }
    for (const k of K) for (const z of K) strap.push(at(rb(0.05, 0.31, 0.006, 0.002), [k * G.legX, 0.17, z * 0.44]));
    return { al: merge(al), dk: merge(dk), cl: merge(cl), cr: merge(cr), blocks: K.flatMap((k) => [mat4([k * (G.legX + 0.0), 0.165, 0.33], [0, 0.02 * k, 0]), mat4([k * G.legX, 0.165, -0.33], [0, -0.03, 0])]), strap: merge(strap) };
  }, []);
  const face = useMemo(() => { const m = TN("painted_plaster_wall", 2.5, "#FFFFFF", { rough: 0.55, ns: 0.10, env: 0.55, k: "g49bd" + id }).clone(); m.map = boardTex(id, G.w, G.h, fig, est, o); m.map.anisotropy = 16; m.needsUpdate = true; return m; }, []);
  return <group position={[0, 0, G.z]}>
    <M g={g.al} m={ALU()} /><M g={g.dk} m={T("DiamondPlate008A", 0.4, { color: "#A9AFB8", metal: 0.8, rough: 0.9, env: 1 })} /><M g={g.cl} m={DARKST()} /><M g={g.cr} m={ALU()} />
    <M g={rb(G.w, G.h, 0.018, 0.002)} m={S("#C9CDD2", 0.5, 0.4)} p={[0, G.y + G.h / 2, 0.146]} /><mesh position={[0, G.y + G.h / 2, 0.1605]} material={face} receiveShadow><planeGeometry args={[G.w, G.h]} /></mesh>
    <Inst g={rb(0.50, 0.29, 0.26, 0.018)} m={concrete(0.6)} list={g.blocks} /><M g={g.strap} m={TN("fabric_pattern_07", 0.05, "#2B5CA6", { rough: 0.8 })} />
    {K.map((k) => <Blob key={k} p={[k * G.legX, 0.006, 0]} w={1.0} d={1.45} k={0.5} />)}
  </group>;
};
export const Gantries = () => <group>
  <Gantry G={FAR} id="far" fig="$2.5B" est="FORBES EST." o={{ px: 640, head: 0.46, headCap: 0.24, figY: 1.435, figCap: 0.78, estY: 1.88, estCap: 0.25 }} />
  <Gantry G={NEAR} id="near" fig="$1B–$1.5B" est="OTHER EST." o={{ px: 620, head: 0.62, headCap: 0.32, figY: 1.62, figCap: 0.62, estY: 2.17, estCap: 0.27 }} />
</group>;

// ── the wheeled posts and the tape ────────────────────────────────────────────────────────────────────────────────────────────────────────
/** 0…1 along the 11 m, a runner's start and stop: speed rises over 40 % and falls over 40 % */
export const rollAt = (f) => { const t = Tm(), a = t.far - 5, b = t.fig + 1, x = Math.max(0, Math.min(1, (f - a) / (b - a))), r = 0.42, I = (u) => u * u * u - (u * u * u * u) / 2; const A = 1 - r, q = (y) => (y < r ? r * I(y / r) : y < 1 - r ? r / 2 + (y - r) : A - r * I((1 - y) / r)); return q(x) / A; };
const Zt = (f) => FAR.z + TAPE.dz + (NEAR.z - FAR.z) * rollAt(f);
/** the belly of the tape along z (m) and its speed: a light damped pendulum pushed by the air it runs through */
const bellyAt = (f) => { const a = Tm().a - 8; let b = 0, v = 0; for (let g = a; g < f; g++) for (let k = 0; k < 4; k++) { const sp = (Zt(g + 1) - Zt(g)) * 30, tgt = -0.052 * sp - 0.02 - 0.015 * Math.sin(g / 17); v += ((tgt - b) * 62 - v * 6.2) / 120; b += v / 120; } return b; };
const tapeT = () => { const t = canvasTex("g49_tape", 2048, 64, (c, w, h) => { c.fillStyle = "#FBFAF5"; c.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 3) { c.fillStyle = `rgba(130,130,140,${0.05 + 0.06 * rnd(i)})`; c.fillRect(i, 0, 1, h); } for (let j = 0; j < h; j += 3) { c.fillStyle = "rgba(120,120,130,0.06)"; c.fillRect(0, j, w, 1); } c.fillStyle = "rgba(90,95,110,0.35)"; for (const y of [5, h - 7]) for (let i = 0; i < w; i += 10) c.fillRect(i, y, 6, 1.6); }); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
export const tapeMat = () => memo("g49_tapeM", () => new THREE.MeshPhysicalMaterial({ map: tapeT(), normalMap: TN("rough_linen", 0.05, "#FFFFFF").normalMap, roughness: 0.62, side: THREE.DoubleSide, sheen: 0.4, sheenRoughness: 0.5, envMapIntensity: 0.8, emissive: "#FFE9CC", emissiveIntensity: 0.10 }));
export const stripGeo = (n, pt) => { const P = [], U = [], I = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= 4; j++) { const q = pt(i / n, j / 4); P.push(q[0], q[1], q[2]); U.push(q[3], j / 4); if (i < n && j < 4) { const a = i * 5 + j; I.push(a, a + 5, a + 1, a + 1, a + 5, a + 6); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
const postG = () => memo("g49_postG", () => {
  const wh = []; for (const k of K) wh.push([k * 0.20, 0.085, 0.17]); wh.push([0, 0.085, -0.24]);
  return { wh, pole: merge([bar([0, 0.20, 0], [0, 1.46, 0], 0.0215, 24)]), bands: merge([0.55, 0.80, 1.05].map((y) => at(cyl(0.0235, 0.0235, 0.10, 24), [0, y, 0]))),
    base: merge([at(rb(0.46, 0.03, 0.12, 0.012), [0, 0.165, 0.15]), at(rb(0.12, 0.03, 0.46, 0.012), [0, 0.165, -0.06]), at(cyl(0.05, 0.06, 0.09, 24), [0, 0.21, 0]), ...K.map((k) => bar([k * 0.19, 0.18, 0.15], [0, 0.46, 0.0], 0.010, 10)), bar([0, 0.18, -0.24], [0, 0.46, 0], 0.010, 10)]),
    plates: merge([0, 1, 2].map((i) => at(lathe([[0.03, 0], [0.128 - 0.012 * i, 0], [0.135 - 0.012 * i, 0.006], [0.135 - 0.012 * i, 0.020], [0.128 - 0.012 * i, 0.026], [0.105 - 0.012 * i, 0.021], [0.05, 0.021], [0.045, 0.026], [0.03, 0.026]], 48), [0, 0.182 + i * 0.027, 0]))),
    fork: merge(wh.flatMap(([x, , z]) => [...K.map((k) => at(rb(0.004, 0.10, 0.035, 0.0015), [x + k * 0.024, 0.115, z])), at(rb(0.056, 0.006, 0.05, 0.002), [x, 0.151, z])])),
    tyre: at(lathe([[0.050, -0.018], [0.078, -0.018], [0.085, -0.010], [0.085, 0.010], [0.078, 0.018], [0.050, 0.018]], 40), [0, 0, 0], [0, 0, Math.PI / 2]), hub: merge([at(cyl(0.050, 0.050, 0.026, 28), [0, 0, 0], [0, 0, Math.PI / 2]), at(cyl(0.012, 0.012, 0.052, 14), [0, 0, 0], [0, 0, Math.PI / 2])]), rib: merge(Array.from({ length: 5 }, (_, i) => at(rb(0.030, 0.012, 0.072, 0.003), [0, 0, 0], [(i * Math.PI) / 5, 0, 0]))),
    clamp: merge([at(rb(0.05, 0.17, 0.05, 0.008), [0, TAPE.y, 0]), at(cyl(0.012, 0.012, 0.05, 14), [0, TAPE.y + 0.03, -0.045], [Math.PI / 2, 0, 0]), at(rb(0.012, 0.075, 0.012, 0.004), [0, TAPE.y + 0.03, -0.072], [0, 0, 0.5])]), cap: merge([at(new THREE.SphereGeometry(0.026, 24, 14), [0, 1.466, 0])]) };
});
export const FinishTape = ({ f }) => {
  const z = Zt(f), v = Zt(f + 0.5) - Zt(f - 0.5), acc = Zt(f + 1) - 2 * Zt(f) + Zt(f - 1), lean = Math.max(-0.05, Math.min(0.05, acc * 1.1)), spin = (z - FAR.z) / 0.085, b = bellyAt(f), run = Math.min(1, Math.abs(v) / 0.2), g = postG();
  const wave = (u, j) => (0.016 + 0.030 * run) * Math.sin(6.283 * (1.6 * u - f * 0.045)) + (0.007 + 0.012 * run) * Math.sin(6.283 * (4.3 * u + f * 0.071) + j * 0.9);
  const geo = stripGeo(110, (u, j) => { const e = Math.sin(Math.PI * u), x = -TAPE.x + 2 * TAPE.x * u, y0 = TAPE.y - 0.045 * 4 * u * (1 - u) * (1 - 0.6 * run) + 0.05 * run * 4 * u * (1 - u) * 0.4 + 0.012 * e * Math.sin(6.283 * (1.1 * u - f * 0.031)); const tw = e * (0.30 * run + 0.10) * Math.sin(6.283 * (0.8 * u - f * 0.028)); return [x, y0 + (j - 0.5) * TAPE.w * Math.cos(tw), b * 4 * u * (1 - u) + e * wave(u, j) + (j - 0.5) * TAPE.w * Math.sin(tw), u * 3]; });
  // the loose end hanging from each clamp
  const tail = (k) => stripGeo(26, (u, j) => { const s = u * 0.46, a = 0.10 * run * 6 * u + 0.05 * Math.sin(f * 0.12 + k + u * 5), dx = (j - 0.5) * TAPE.w * (1 - 0.25 * u); return [k * (TAPE.x + 0.030) + k * 0.012 * Math.sin(u * 7 + f * 0.1) + dx * 0.55, TAPE.y + 0.05 - s * Math.cos(a), -s * Math.sin(a) + dx * 0.8 - 0.0, 3.05 + u * 0.4]; });
  const t0 = tail(-1), t1 = tail(1); React.useEffect(() => () => { geo.dispose(); t0.dispose(); t1.dispose(); }, [f]);
  return <group position={[0, 0, z]}>
    <mesh geometry={geo} material={tapeMat()} frustumCulled={false} />
    {K.map((k) => <group key={k}><group position={[k * TAPE.x, 0, 0]}>
      {g.wh.map(([x, y, w], i) => <group key={i} position={[x, y, w]} rotation={[spin + i, 0, 0]}><M g={g.tyre} m={TN("rubberized_track", 0.12, "#23262B", { rough: 0.9 })} /><M g={g.hub} m={ALU()} /><M g={g.rib} m={paint("#D9DDE3")} /></group>)}
      <M g={g.fork} m={ALU()} /><M g={g.base} m={paint("#24549B")} /><group rotation={[lean, 0, 0]}><M g={g.plates} m={TN("concrete_floor_damaged_01", 0.3, "#2B3038", { metal: 0.55, rough: 0.75, ns: 0.35, env: 1 })} /><M g={g.pole} m={paint("#F1F0EB")} /><M g={g.bands} m={paint("#24549B")} /><M g={g.clamp} m={DARKST()} /><M g={g.cap} m={paint("#24549B")} /></group>
      <Blob p={[0, 0.007, -0.02]} w={0.72} d={0.80} k={0.55} /></group>
      <mesh geometry={k < 0 ? t0 : t1} material={tapeMat()} frustumCulled={false} /></group>)}
  </group>;
};
