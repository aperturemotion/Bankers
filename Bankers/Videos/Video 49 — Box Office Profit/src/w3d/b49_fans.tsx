// @ts-nocheck
// ★ V49 builder B — THE FANS IN THE STREET: 26 people who walk to the cinema at the end of it (raincoats, capes, umbrellas), always from behind, never a face close-up.
//   The motion-captured walkers are the kit b50_walkers.tsx, who walks where is b50_crowd.ts, their reflections and rings are b50_floor.tsx.
//   (The old standing crowd and its files b49_who.ts, scratchpad/b49_bake*.ts/mjs, public/b49_people/ are no longer used.)
import React from "react";
import { Walkers } from "./b50_walkers";
import { CROWD } from "./b50_crowd";
import { W0, camAt } from "./b49_lay";
import { SIGNS_R, WALLS_R } from "./b49_alley";
import { Wet } from "./b50_floor";

const C = CROWD();
export const FANS = C;
/** the old floor (b49_floor.tsx) drew people who stand still as dark shapes at fixed spots. Nobody stands any more: it gets none; the walkers' reflections are in b50_floor.tsx */
export const FEET = () => [];
// noise, creases and water beads for wet cloth (b49_bench.tsx, the splicing bench, uses it too)
export const WET = `
  float wH(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float wN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(wH(i), wH(i + vec3(1,0,0)), f.x), mix(wH(i + vec3(0,1,0)), wH(i + vec3(1,1,0)), f.x), f.y), mix(mix(wH(i + vec3(0,0,1)), wH(i + vec3(1,0,1)), f.x), mix(wH(i + vec3(0,1,1)), wH(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float wCrease(vec3 p) { vec3 q = p + 0.05 * vec3(wN(p * 7.0), wN(p * 7.0 + 9.0), 0.0); float a = abs(wN(q * vec3(17.0, 9.0, 17.0)) - 0.5) * 2.0, b = abs(wN(q.yxz * vec3(12.0, 30.0, 12.0) + 4.0) - 0.5) * 2.0; return 0.0046 * a * (1.6 - 0.6 * a) + 0.0018 * b; }
  float wDrop(vec3 p, out float m) { vec2 u = vec2(p.x + p.z * 0.6, p.y) * 84.0; float fw = max(length(fwidth(u)), length(fwidth(vec2(p.z, p.y))) * 60.0), vis = smoothstep(0.36, 0.15, fw); float s = sign(p.z) * 7.0; m = 0.0; float h = 0.0; for (int k = 0; k < 2; k++) { vec2 cc = floor(u * (k == 0 ? 1.0 : 0.5)), ff = fract(u * (k == 0 ? 1.0 : 0.5)); float r = wH(vec3(cc, s + float(k) * 3.0)); vec2 o = 0.3 + 0.4 * vec2(wH(vec3(cc, s + 1.0)), wH(vec3(cc, s + 2.0))); float R = 0.27 * r * step(k == 0 ? 0.62 : 0.74, r), d = length((ff - o) * vec2(1.0, 0.8)); float e = 1.0 - smoothstep(R * 0.7, R, d); if (R > 0.0) { h += 0.0010 * sqrt(max(0.0, 1.0 - d * d / (R * R))) * (k == 0 ? 1.0 : 1.7); m = max(m, e); } } m *= vis; return h * vis; }
  vec3 wBump(vec3 sp, vec3 n, float h) { vec3 sx = dFdx(sp), sy = dFdy(sp), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1); return normalize(abs(det) * n - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2)); }`;
// two low lamps behind the ticket: the shop windows' light that bounces off the wet stones, so that legs and shoes read in the dark lower part of the frame
const Low = () => <><pointLight position={[-0.35, 0.5, -0.38]} color="#E2C9FF" intensity={2.1} distance={7.5} decay={1.05} /><pointLight position={[1.25, 0.55, -4.4]} color="#BFE6FF" intensity={2.4} distance={5} decay={1.2} /></>;
const SR = SIGNS_R(), WR = WALLS_R(), UP = 0.006;
// the wet stone with the walkers in it lies 6 mm over the old floor and covers it, so bo_street.tsx stays as it is; soles, contact shadows and splashes stand on it
export const Fans = ({ f }) => { const { start, end } = W0(), k = camAt(f).pos; return <>{f > start && f <= end && <Low />}<Wet f={f} signs={SR} walls={WR} people={C} cam={[k[0], k[2]]} at={[0, UP, -13.2]} /><Walkers id="street" f={f} people={C} ground={UP + 0.004} /></>; };
