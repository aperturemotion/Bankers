// @ts-nocheck
// ★ V45 v5, builder W — THE OCTOBER OFFICE (station OCT): a small sunlit office on an autumn morning. Station-local coords, metres:
//   the back wall (z 0, facing +z) carries the paper wall calendar on a nail; the left wall (x = L.x, facing +x) has a tall
//   double-hung window with the autumn wood outside (a real photograph, CC0) and the low sun raking in through it; a light-oak
//   sideboard under the calendar with a 32" TV on it. Every surface a real PBR map: herringbone oak parquet, painted plaster,
//   white-oak veneer; painted window joinery; a skirting board.
import React, { useMemo } from "react";
import * as THREE from "three";
import { bevelBox, DustMotes } from "./mx";
import { pbrMat, imgTex, useW46Invalidate } from "./w46_pbr";
import { CAL, calTex, dayPx, pxToM, TV, tvTex } from "./w46_octtex";
import { useEnvFix } from "./e45_envfix";

export const L = { x: -1.9, xr: 2.6, h: 2.9, depth: 4.5 };              // the room: left wall x, right wall x, height, depth (z 0 … depth)
export const WIN = { z0: 0.55, z1: 1.95, y0: 0.95, y1: 2.55 };         // the window opening in the left wall
export const CALP = { x: -0.5, y: 1.78, z: 0.014 };                     // the calendar's centre (its back 6 mm off the wall at the bottom)
export const BOARD = { x: -0.5, w: 1.5, d: 0.44, h: 0.84 };            // the sideboard
export const TVP = { x: -0.5, y: BOARD.h + 0.075, z: 0.2 };             // the TV's panel bottom centre

let MM = null;
const mats = () => {
  if (MM) return MM;
  MM = {
    floor: pbrMat("herringbone_parquet", 2.2, 2.2, { roughness: 1, color: "#F2E6D6", envMapIntensity: 0.6 }),
    wallB: pbrMat("painted_plaster_wall", 2.4, 1.5, { roughness: 1, color: "#EDE7DC", normalScale: 0.9, envMapIntensity: 0.45 }),
    wallL: pbrMat("painted_plaster_wall", 2.2, 1.45, { roughness: 1, color: "#EDE7DC", normalScale: 0.9, envMapIntensity: 0.45 }, 0, [0.37, 0.21]),
    ceil: pbrMat("white_plaster_02", 2, 2, { roughness: 1, color: "#F2EEE8", envMapIntensity: 0.4 }),
    paint: pbrMat("white_plaster_02", 0.4, 0.4, { roughness: 0.55, color: "#F4F1EA", normalScale: 0.25, envMapIntensity: 0.6 }),
    oak: pbrMat("white_oak_veneer", 1.2, 0.6, { roughness: 1, color: "#F6EEE2", envMapIntensity: 0.6 }),
    oakV: pbrMat("white_oak_veneer", 0.35, 0.6, { roughness: 1, color: "#F6EEE2", envMapIntensity: 0.6 }, Math.PI / 2),
    brass: new THREE.MeshStandardMaterial({ color: "#C9A35A", roughness: 0.32, metalness: 0.9, envMapIntensity: 1.0 }),
    black: new THREE.MeshStandardMaterial({ color: "#121418", roughness: 0.42, metalness: 0.3, envMapIntensity: 0.7 }),
    nail: new THREE.MeshStandardMaterial({ color: "#8C8E92", roughness: 0.35, metalness: 0.9 }),
    wire: new THREE.MeshStandardMaterial({ color: "#C8CBD0", roughness: 0.3, metalness: 0.95 }),
    paperEdge: new THREE.MeshStandardMaterial({ color: "#EFEBE2", roughness: 0.9 }),
    ink: new THREE.MeshStandardMaterial({ color: "#1C4FC4", roughness: 0.55, metalness: 0, envMapIntensity: 0.3 }),
    view: new THREE.MeshBasicMaterial({ map: imgTex("tex/autumn_meadow/view.jpg"), fog: false, toneMapped: false, color: "#F4F4F4" }),
  };
  MM.cal = new THREE.MeshStandardMaterial({ map: calTex(), roughness: 0.82, envMapIntensity: 0.5 });
  return MM;
};
const box = (w, h, d, r = 0.004, s = 2) => bevelBox(w, h, d, r, s);

// ── the room shell ─────────────────────────────────────────────────────────────────────────────────────────────────────
const Room = () => {
  const M = mats();
  const wl = L.xr - L.x;
  const segs = [   // the left wall around the window opening: [z0, z1, y0, y1]
    [0, WIN.z0, 0, L.h], [WIN.z1, L.depth, 0, L.h], [WIN.z0, WIN.z1, 0, WIN.y0], [WIN.z0, WIN.z1, WIN.y1, L.h],
  ];
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(L.x + L.xr) / 2, 0, L.depth / 2]} material={M.floor}><planeGeometry args={[wl, L.depth]} /></mesh>
      <mesh position={[(L.x + L.xr) / 2, L.h / 2, 0]} material={M.wallB}><planeGeometry args={[wl, L.h]} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[(L.x + L.xr) / 2, L.h, L.depth / 2]} material={M.ceil}><planeGeometry args={[wl, L.depth]} /></mesh>
      {/* the left wall: 0.2 m thick (the window has a real reveal) */}
      {segs.map(([z0, z1, y0, y1], i) => (
        <mesh key={i} geometry={box(0.2, y1 - y0, z1 - z0, 0.002, 1)} material={M.wallL} position={[L.x - 0.1, (y0 + y1) / 2, (z0 + z1) / 2]} />
      ))}
      {/* skirting boards (painted, with a moulded top lip) */}
      <mesh geometry={box(wl, 0.12, 0.018)} material={M.paint} position={[(L.x + L.xr) / 2, 0.06, 0.009]} />
      <mesh geometry={box(wl, 0.016, 0.026)} material={M.paint} position={[(L.x + L.xr) / 2, 0.128, 0.013]} />
      <mesh geometry={box(0.018, 0.12, L.depth)} material={M.paint} position={[L.x + 0.009, 0.06, L.depth / 2]} />
      <mesh geometry={box(0.026, 0.016, L.depth)} material={M.paint} position={[L.x + 0.013, 0.128, L.depth / 2]} />
      {/* the cornice where the walls meet the ceiling */}
      <mesh geometry={box(wl, 0.07, 0.07, 0.01)} material={M.paint} position={[(L.x + L.xr) / 2, L.h - 0.035, 0.035]} />
      <mesh geometry={box(0.07, 0.07, L.depth, 0.01)} material={M.paint} position={[L.x + 0.035, L.h - 0.035, L.depth / 2]} />
    </group>
  );
};

// ── the window: a painted timber double-hung sash window in the reveal, a white-oak sill, the wood outside ─────────────────
const Window = () => {
  const M = mats();
  const zc = (WIN.z0 + WIN.z1) / 2, yc = (WIN.y0 + WIN.y1) / 2, ww = WIN.z1 - WIN.z0, wh = WIN.y1 - WIN.y0, x = L.x - 0.12;
  const fr = 0.06, bar = 0.028, mid = WIN.y0 + wh * 0.5;
  return (
    <group>
      {/* the outer frame (jambs, head) */}
      <mesh geometry={box(0.1, wh, fr)} material={M.paint} position={[x, yc, WIN.z0 + fr / 2]} />
      <mesh geometry={box(0.1, wh, fr)} material={M.paint} position={[x, yc, WIN.z1 - fr / 2]} />
      <mesh geometry={box(0.1, fr, ww)} material={M.paint} position={[x, WIN.y1 - fr / 2, zc]} />
      <mesh geometry={box(0.1, fr * 0.8, ww)} material={M.paint} position={[x, WIN.y0 + fr * 0.4, zc]} />
      {/* the two sashes: rails and the meeting rail, glazing bars (2 × 2 panes each) — the lower sash 12 mm inside the upper */}
      {[[WIN.y0 + fr * 0.8, mid + 0.02, x + 0.012], [mid - 0.02, WIN.y1 - fr, x - 0.016]].map(([a, b, sx], i) => {
        const h = b - a, c = (a + b) / 2, iw = ww - 2 * fr;
        return (
          <group key={i}>
            <mesh geometry={box(0.04, h, 0.045)} material={M.paint} position={[sx, c, WIN.z0 + fr + 0.0225]} />
            <mesh geometry={box(0.04, h, 0.045)} material={M.paint} position={[sx, c, WIN.z1 - fr - 0.0225]} />
            <mesh geometry={box(0.04, 0.05, iw)} material={M.paint} position={[sx, a + 0.025, zc]} />
            <mesh geometry={box(0.04, 0.05, iw)} material={M.paint} position={[sx, b - 0.025, zc]} />
            <mesh geometry={box(0.03, h - 0.1, bar)} material={M.paint} position={[sx, c, zc]} />
            <mesh geometry={box(0.03, bar, iw - 0.09)} material={M.paint} position={[sx, c, zc]} />
          </group>
        );
      })}
      {/* the sill board, proud of the wall, and its apron */}
      <mesh geometry={box(0.3, 0.035, ww + 0.16, 0.006)} material={M.oak} position={[L.x + 0.03, WIN.y0 - 0.0175, zc]} />
      <mesh geometry={box(0.02, 0.09, ww + 0.08, 0.004)} material={M.paint} position={[L.x + 0.011, WIN.y0 - 0.08, zc]} />
      {/* architraves round the opening on the room side */}
      <mesh geometry={box(0.022, wh + 0.09, 0.075)} material={M.paint} position={[L.x + 0.011, yc + 0.045, WIN.z0 - 0.0375]} />
      <mesh geometry={box(0.022, wh + 0.09, 0.075)} material={M.paint} position={[L.x + 0.011, yc + 0.045, WIN.z1 + 0.0375]} />
      <mesh geometry={box(0.022, 0.075, ww + 0.15)} material={M.paint} position={[L.x + 0.011, WIN.y1 + 0.0375, zc]} />
      {/* outside: the autumn wood in the morning sun (a photograph, unfogged, 9 m out) */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[L.x - 9, 3.9, zc - 3.2]} material={M.view} ref={(o) => o && (o.userData.noShadow = true)}><planeGeometry args={[26, 13]} /></mesh>
    </group>
  );
};

// ── the sideboard: white-oak veneer, four doors with shadow gaps, brass knobs, a plinth ────────────────────────────────────
const Sideboard = () => {
  const M = mats();
  const { x, w, d, h } = BOARD, z = d / 2 + 0.01, dw = (w - 0.05) / 4;
  return (
    <group position={[x, 0, z]}>
      <mesh geometry={box(w - 0.04, 0.07, d - 0.06, 0.004)} material={M.black} position={[0, 0.035, -0.01]} />
      <mesh geometry={box(w - 0.02, h - 0.1, d - 0.02, 0.006)} material={M.oak} position={[0, 0.07 + (h - 0.1) / 2, 0]} />
      <mesh geometry={box(w + 0.02, 0.03, d + 0.01, 0.008)} material={M.oak} position={[0, h - 0.015, 0.004]} />
      {[0, 1, 2, 3].map((i) => (
        <group key={i}>
          <mesh geometry={box(dw - 0.006, h - 0.14, 0.02, 0.003)} material={M.oakV} position={[-w / 2 + 0.025 + (i + 0.5) * dw, 0.07 + (h - 0.1) / 2, d / 2 - 0.0 + 0.0]} />
          <mesh material={M.brass} position={[-w / 2 + 0.025 + (i + 0.5) * dw + (i % 2 ? -1 : 1) * (dw / 2 - 0.05), 0.07 + (h - 0.1) * 0.62, d / 2 + 0.022]}><sphereGeometry args={[0.014, 32, 16]} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ── the TV: a 32" flat panel on its two feet; the screen's picture from tvTex(k) ─────────────────────────────────────────
const TVSet = ({ k }) => {
  const M = mats();
  const scr = useMemo(() => new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveIntensity: 0.95, roughness: 0.25, metalness: 0.1, envMapIntensity: 0.6 }), []);
  scr.emissiveMap = tvTex(k); scr.map = null;
  const bw = TV.w + 0.024, bh = TV.h + 0.028;
  return (
    <group position={[TVP.x, TVP.y, TVP.z]}>
      <mesh geometry={box(bw, bh, 0.03, 0.006)} material={M.black} position={[0, bh / 2, 0]} />
      <mesh geometry={box(bw * 0.86, bh * 0.7, 0.035, 0.01)} material={M.black} position={[0, bh / 2, -0.03]} />
      <mesh material={scr} position={[0, bh / 2, 0.0155]}><planeGeometry args={[TV.w, TV.h]} /></mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * bw * 0.38, 0, 0]}>
          <mesh geometry={box(0.018, 0.09, 0.02, 0.004)} material={M.black} position={[0, -0.03, 0]} rotation={[0, 0, s * 0.35]} />
          <mesh geometry={box(0.05, 0.012, 0.16, 0.004)} material={M.black} position={[s * -0.012, -TVP.y + BOARD.h + 0.006, 0.0]} />
        </group>
      ))}
    </group>
  );
};

// ── the calendar: the sheet on its Wire-O binding and hanger, hung from a nail; the marker circles drawn round 5, 6, 7 ─────────
// a hand-drawn loop round a number: a little more than one turn, slightly tilted, wobbling — a flat ribbon 2.4 mm wide, built up to p
const loopPts = (seed) => {
  const out = [], n = 120, turns = 1.12, rx = 0.03, ry = 0.0225, tilt = (rnd2(seed) - 0.5) * 0.25, a0 = 2.2 + rnd2(seed + 3) * 0.6;
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = a0 - t * turns * 2 * Math.PI, wob = 1 + 0.06 * Math.sin(a * 3 + seed) + 0.03 * t;
    const x = Math.cos(a) * rx * wob, y = Math.sin(a) * ry * wob;
    out.push([x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt)]);
  }
  return out;
};
function rnd2(i) { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); }
const LOOPG = new Map();
const loopGeo = (seed, q) => {
  const key = seed + "_" + q;
  if (LOOPG.has(key)) return LOOPG.get(key);
  const P = loopPts(seed), m = Math.max(2, Math.round((P.length - 1) * q) + 1), half = 0.0013;
  const pos = [], idx = [];
  for (let i = 0; i < m; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L0 = Math.hypot(dx, dy) || 1;
    const nx = -dy / L0, ny = dx / L0, w = half * (i < 4 ? 0.7 + 0.075 * i : 1);
    pos.push(P[i][0] + nx * w, P[i][1] + ny * w, 0, P[i][0] - nx * w, P[i][1] - ny * w, 0);
    if (i > 0) { const k = 2 * i; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  LOOPG.set(key, g);
  return g;
};
export const Calendar = ({ circles }) => {
  const M = mats();
  const W = CAL.w, H = CAL.h, T = 0.004;
  return (
    <group position={[CALP.x, CALP.y, CALP.z]} rotation={[-0.012, 0, 0]}>
      {/* the sheet (the year's pages behind it make it 4 mm thick) */}
      <mesh geometry={box(W, H, T, 0.0012, 1)} material={[M.paperEdge, M.paperEdge, M.paperEdge, M.paperEdge, M.cal, M.paperEdge]} />
      {/* the Wire-O binding: 26 double loops over the top edge */}
      {Array.from({ length: 26 }, (_, i) => {
        const x = -W / 2 + (96 + (i * (CAL.px - 192)) / 25) / CAL.px * W;
        return <mesh key={i} material={M.wire} position={[x, H / 2 - 0.0035, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.0062, 0.0007, 8, 48]} /></mesh>;
      })}
      {/* the hanger wire: a shallow V from the binding up to the nail */}
      <mesh material={M.wire} position={[-0.03, H / 2 + 0.018, -0.002]} rotation={[0, 0, -1.0]}><cylinderGeometry args={[0.0008, 0.0008, 0.07, 12]} /></mesh>
      <mesh material={M.wire} position={[0.03, H / 2 + 0.018, -0.002]} rotation={[0, 0, 1.0]}><cylinderGeometry args={[0.0008, 0.0008, 0.07, 12]} /></mesh>
      {/* the marker circles: 5 mm proud of the paper (the rule), no shadow of their own */}
      {circles.map(([d, q]) => {
        if (q <= 0) return null;
        const [mx, my] = pxToM(dayPx(d));
        return <mesh key={d} geometry={loopGeo(d * 7 + 1, Math.round(q * 40) / 40)} material={M.ink} position={[mx, my, T / 2 + 0.005]} ref={(o) => o && (o.userData.noShadow = true)} />;
      })}
    </group>
  );
};
const Nail = () => {
  const M = mats();
  return (
    <group position={[CALP.x, CALP.y + CAL.h / 2 + 0.043, 0]}>
      <mesh material={M.nail} position={[0, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.0016, 0.0016, 0.024, 16]} /></mesh>
      <mesh material={M.nail} position={[0, 0, 0.0245]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.0042, 0.0042, 0.0016, 32]} /></mesh>
    </group>
  );
};

// ── the sun: a warm beam through the window (soft haze), dust turning in it ─────────────────────────────────────────────────
export const SUN_DIR = new THREE.Vector3(5.5, -2.1, -3.6).normalize();
const Beam = () => {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { c: { value: new THREE.Color("#FFD9A0") }, o: { value: 0.09 } },
    vertexShader: "varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: "uniform vec3 c; uniform float o; varying vec3 vP; void main(){ float ex=1.0-smoothstep(0.3,0.5,abs(vP.x)); float ey=1.0-smoothstep(0.3,0.5,abs(vP.y)); float ez=smoothstep(-0.5,-0.42,vP.z)*(1.0-smoothstep(0.1,0.5,vP.z)); gl_FragColor=vec4(c, o*ex*ey*ez); }",
  }), []);
  // a unit box scaled to the opening and stretched 3.6 m along the sun's direction, from the window inward
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), SUN_DIR), []);
  const zc = (WIN.z0 + WIN.z1) / 2, yc = (WIN.y0 + WIN.y1) / 2, len = 3.6;
  const c = new THREE.Vector3(L.x, yc, zc).addScaledVector(SUN_DIR, len / 2);
  return <mesh position={c.toArray()} quaternion={q} scale={[WIN.z1 - WIN.z0, WIN.y1 - WIN.y0, len]} material={mat} renderOrder={4} ref={(o) => o && (o.userData.noShadow = true)}><boxGeometry args={[1, 1, 1]} /></mesh>;
};

export const OctRoom = ({ f, circles, tvK }) => {
  useW46Invalidate();
  const M = mats();
  useEnvFix(Object.values(M).filter((m) => m.isMeshStandardMaterial));
  return (
    <group>
      <Room />
      <Window />
      <Sideboard />
      <TVSet k={tvK} />
      <Nail />
      <Calendar circles={circles} />
      <Beam />
      <DustMotes f={f} position={[-0.4, 1.4, 0.9]} box={[2.4, 1.6, 1.6]} n={140} size={0.008} color="#FFE4B8" opacity={0.55} seed={46} speed={0.6} />
      {/* the room's soft bounce: warm from the sunlit floor, a cool sky fill from the window */}
      <pointLight position={[0.4, 0.5, 1.6]} color="#FFD7A8" intensity={1.4} distance={5} decay={2} />
      <pointLight position={[-1.2, 2.0, 1.2]} color="#CFE0FF" intensity={1.6} distance={6} decay={2} />
      <pointLight position={[1.4, 2.3, 2.6]} color="#FFF1DC" intensity={1.2} distance={5} decay={2} />
    </group>
  );
};
