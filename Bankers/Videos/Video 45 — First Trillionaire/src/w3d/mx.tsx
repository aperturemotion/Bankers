// @ts-nocheck
// ★ MAX-OUT HELPERS (CLAUDE.md "2026-12-18 — BACK TO THE 3-D WORLD STYLE, MAXED OUT", section 2).
//   Shared by every builder so showpiece animations are multi-stage (wind-up → action → overshoot → settle), nothing moves linearly,
//   and no scene is a still life. Everything is a pure function of the frame (deterministic across render tabs, loop-free).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { clamp01, smoother, rnd } from "./kit";

// ── motion ───────────────────────────────────────────────────────────────────────────────────────
// spring(f, a): 0 → 1 starting at frame a, under-damped: overshoots once or twice and settles. period = frames per oscillation,
// damp = decay per frame (defaults: ~10 % overshoot, settled in ~0.7 s). Never linear, C1-continuous at a (starts with zero velocity).
export const spring = (f, a, period = 20, damp = 0.23) => {
  const t = f - a; if (t <= 0) return 0;
  const w = (2 * Math.PI) / period;
  return 1 - Math.exp(-damp * t) * (Math.cos(w * t) + (damp / w) * Math.sin(w * t));
};
// critically damped approach (no overshoot): heavy things — a vault door, a loaded pallet — arrive like this
export const glide = (f, a, tau = 10) => { const t = f - a; if (t <= 0) return 0; const x = t / tau; return 1 - Math.exp(-x) * (1 + x); };
// anticipate(f, a, b, back): dips to −back (the wind-up, first 28 % of the move), then drives to 1 with a small overshoot and settles by b + 10
export const anticipate = (f, a, b, back = 0.12, over = 0.06) => {
  const n = b - a; if (f <= a) return 0;
  const w = a + 0.28 * n;
  if (f < w) return -back * Math.sin(Math.PI * smoother((f - a) / (w - a)) * 0.5);
  if (f < b) { const e = smoother((f - w) / (b - w)); return -back + (1 + over + back) * e; }
  const t = f - b; return 1 + over * Math.exp(-0.22 * t) * Math.cos((2 * Math.PI * t) / 14);
};
// wobble(f, a, amp, period, damp): a decaying oscillation that starts at frame a (secondary motion: a chain swinging on, a needle quivering)
export const wobble = (f, a, amp = 1, period = 16, damp = 0.08) => { const t = f - a; return t <= 0 ? 0 : amp * Math.exp(-damp * t) * Math.sin((2 * Math.PI * t) / period); };
// pendulum(f, period, amp, phase): an undamped small swing for things that live for the whole scene (a hanging sign, a clock)
export const pendulum = (f, period = 60, amp = 0.05, phase = 0) => amp * Math.sin((2 * Math.PI * f) / period + phase);
// breathe(f, seed): a slow never-repeating value in −1…1 (two incommensurate sines) for tiny idle life — never for light on a hero object
export const breathe = (f, seed = 0) => 0.6 * Math.sin(f / 37 + seed * 1.7) + 0.4 * Math.sin(f / 53.3 + seed * 4.1 + 1);
// bounce(f, a, h0, g, e): height of a ball dropped at frame a from h0 (units), gravity g (units/f²), restitution e — every contact exact
export const bounce = (f, a, h0, g = 0.0109, e = 0.45) => {
  let t = f - a; if (t <= 0) return h0;
  let T = Math.sqrt((2 * h0) / g); if (t < T) return h0 - 0.5 * g * t * t;
  t -= T; let v = g * T * e;
  for (let i = 0; i < 12; i++) { const d = (2 * v) / g; if (t < d) return v * t - 0.5 * g * t * t; t -= d; v *= e; if (v < 0.002) break; }
  return 0;
};

// ── geometry ─────────────────────────────────────────────────────────────────────────────────────
// a box with every edge bevelled (no razor edges on anything the camera nears): r in units, seg 3–5
const _rb = {};
export const bevelBox = (w, h, d, r = 0.01, seg = 4) => {
  const k = `${w}|${h}|${d}|${r}|${seg}`;
  return (_rb[k] ??= new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2, h / 2, d / 2)));
};

// ── life ─────────────────────────────────────────────────────────────────────────────────────────
// Dust motes drifting in a volume (the key beam, a lamp cone). Additive soft points, each on its own slow path; density and opacity low —
// they are felt, not counted. box: [w, h, d] local; n ≈ 60–160; size in units (0.006–0.02); colour warm in a lamp cone, pale blue in the key.
export const DustMotes = ({ f, position = [0, 0, 0], box = [2, 2, 2], n = 110, size = 0.012, color = "#CFE0FA", opacity = 0.5, seed = 1, speed = 1 }) => {
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); return g; }, [n]);
  const tex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,0.45)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t;
  }, []);
  const p = geo.attributes.position.array, t = f * speed;
  for (let i = 0; i < n; i++) {
    const a = rnd(seed * 91 + i * 3.1), b = rnd(seed * 57 + i * 7.3), c = rnd(seed * 13 + i * 11.9);
    // a slow fall with a sideways meander; wraps in y through the box (each mote re-enters at the top at its own time)
    const y = (((b - (t * (0.0007 + 0.0009 * a))) % 1) + 1) % 1;
    p[i * 3] = (a - 0.5) * box[0] + 0.05 * box[0] * Math.sin(t / (41 + 30 * c) + i);
    p[i * 3 + 1] = (y - 0.5) * box[1];
    p[i * 3 + 2] = (c - 0.5) * box[2] + 0.05 * box[2] * Math.sin(t / (53 + 25 * a) + i * 2.3);
  }
  geo.attributes.position.needsUpdate = true;
  return (
    <points position={position} geometry={geo} frustumCulled={false} renderOrder={5}>
      <pointsMaterial map={tex} size={size} sizeAttenuation transparent opacity={opacity} color={color} depthWrite={false} blending={THREE.AdditiveBlending} fog />
    </points>
  );
};
// a soft visible light shaft (a cone of haze under a can-light or through a window) — a static mesh, never animated in brightness
export const Shaft = ({ position = [0, 0, 0], r0 = 0.08, r1 = 0.9, h = 3, color = "#BFD6FF", opacity = 0.07, rotation = [0, 0, 0] }) => {
  const geo = useMemo(() => new THREE.CylinderGeometry(r0, r1, h, 48, 1, true), [r0, r1, h]);
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { c: { value: new THREE.Color(color) }, o: { value: opacity } },
    vertexShader: "varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv=uv; vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.0); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }",
    fragmentShader: "uniform vec3 c; uniform float o; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float edge=pow(abs(dot(normalize(vN),normalize(vV))),1.6); gl_FragColor=vec4(c, o*edge*(0.35+0.65*vUv.y)); }",
  }), [color, opacity]);
  return <mesh position={position} rotation={rotation} geometry={geo} material={mat} renderOrder={4} />;
};
