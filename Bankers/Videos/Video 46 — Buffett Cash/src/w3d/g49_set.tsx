// @ts-nocheck
// ★ V46 v2 (2026-12-21) builder G — THE CLEAN ROOM for filing + grid (origin O_G = [800, 0, 0]), built from clean46.tsx only.
//   Timur: "a normal table … I would just use a metal wall … no green cylinder … stacks of cash lying down near the table … 9 and 10
//   treasury bills … needs to be visualized very differently … the lights are too in the way". One quiet room: a brushed-steel wall,
//   polished concrete floor, soft even key + fill (no lamps in frame).
//   · FILING (left, x −2.2): a plain light-oak Desk; the Berkshire Hathaway FORM 10-Q cover for the quarter ended SEPTEMBER 30, 2026
//     lying square on it (Jakarta print, the real cover's order: the period ABOVE the registrant's name); two neat piles of banded $100
//     bundles lying flat either side of it.
//   · GRID (right, x +1.8): TEN equal stacks of cash bricks on the floor, 5 × 2; on "9 of every 10 dollars" nine of them turn into
//     Treasury-bill stacks (PAL.TBILL) one by one, a blue sleeve wiping down each from the top; the tenth stays cash. Extruded Jakarta
//     letters on the wall above: 9 OF 10 DOLLARS (on its words) / TREASURY BILLS (on "Treasury", in the T-bill blue).
//   Local units metres, floor y 0, wall plane z = −1.3 facing +z. Nothing coplanar (≥ 2 mm stand-offs on stacked paper, ≥ 6 mm off walls).
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { canvasTex, ease } from "./kit";
import { JAKARTA } from "../bnx/fonts";
import { PAL, Text3D, MetalWall, CleanFloor, Desk, clamp01 } from "./clean46";

export const WALL_Z = -1.3;
export const DESK = { x: -2.2, z: -0.55, w: 1.6, d: 0.85, h: 0.76 };
export const PAGE = { w: 0.216, h: 0.279, x: DESK.x, z: -0.5, y: DESK.h + 0.0023 };   // y = the page's top surface
// page-local v (m, + = toward the page's top edge = −z) of the two lines the camera moves between (canvas rows / px per m)
const PX = 2048 / PAGE.w;
const ROW = { date: 760, name: 1880 };
export const vOf = (row) => PAGE.h / 2 - row / PX;
export const V_DATE = vOf(ROW.date), V_NAME = vOf(ROW.name);
export const pageZ = (v) => PAGE.z - v;

// ── the clock (every action on its word) ────────────────────────────────────────────────────────────────────────────────────
export const GT49 = () => {
  const wf = WIN().filing, wg = WIN().grid;
  const berk = wAt("berkshire", wf.start), sept = wAt("september 30", berk), shows = wAt("shows", sept), sits = wAt("sits.", shows);
  const about = wAt("about", wg.start), nine = wAt("9 of every 10 dollars", about), treas = wAt("treasury", nine), bills = wAt("bills.", treas);
  return { fs: wf.start, fe: wf.end, gs: wg.start, ge: wg.end, berk, sept, shows, sits, about, nine, treas, bills };
};
// the shared light (both stations: identical, so the hand-over at the overlap never changes the picture); neutral, soft, from the upper left front
export const LIGHT49 = { target: [-0.2, 0.6, -0.4], shadowBox: 3.6, keyI: 1.35, keyColor: "#FFF5EA", fillI: 0.08, rimI: 0.12, key: [-3.2, 6.5, 5.5] };

// ── print ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const fitLine = (c, s, weight, px, maxW) => { c.font = `${weight} ${px}px ${JAKARTA}`; let p = px; while (c.measureText(s).width > maxW && p > 10) { p -= 2; c.font = `${weight} ${p}px ${JAKARTA}`; } return p; };
const pageTex = () => canvasTex("g49_10q", 2048, Math.round(PAGE.h * PX), (c, W, H) => {
  c.fillStyle = "#F7F5EF"; c.fillRect(0, 0, W, H);
  const ink = PAL.INK, grey = "#4A5462", L = 170, R = W - 170, maxW = R - L;
  c.textAlign = "center"; c.textBaseline = "middle";
  const line = (s, y, weight, px, col = ink, track = 0) => { if ("letterSpacing" in c) c.letterSpacing = track + "px"; fitLine(c, s, weight, px, maxW); c.fillStyle = col; c.fillText(s, W / 2, y); if ("letterSpacing" in c) c.letterSpacing = "0px"; };
  const rule = (y, t = 4) => { c.fillStyle = ink; c.fillRect(L, y - t / 2, maxW, t); };
  line("UNITED STATES", 190, 700, 46, grey, 6);
  line("SECURITIES AND EXCHANGE COMMISSION", 250, 700, 46, grey, 6);
  line("Washington, D.C. 20549", 310, 500, 40, grey);
  rule(380, 5);
  line("FORM 10-Q", 500, 800, 150, ink, 4);
  line("QUARTERLY REPORT PURSUANT TO SECTION 13 OR 15(d)", 615, 600, 38, grey);
  line("For the quarterly period ended", 680, 500, 48, grey);
  line("SEPTEMBER 30, 2026", ROW.date + 20, 800, 100, ink, 2);
  rule(900, 3);
  line("OR", 990, 600, 40, grey);
  line("TRANSITION REPORT PURSUANT TO SECTION 13 OR 15(d)", 1060, 600, 38, grey);
  line("For the transition period from ______ to ______", 1120, 500, 40, grey);
  rule(1230, 3);
  // (integrator 2026-12-21: file number left off — not in FACTCHECK)
  //   line("Commission file number 001-14905", 1310, 500, 40, grey);
  rule(1760, 5);
  line("BERKSHIRE HATHAWAY INC.", ROW.name + 8, 800, 100, ink, 1);
  line("(Exact name of registrant as specified in its charter)", 1985, 500, 38, grey);
  rule(2060, 5);
  line("Delaware", 2160, 600, 44, ink);
  line("3555 Farnam Street, Omaha, Nebraska 68131", 2225, 500, 42, ink);
  // a faint paper grain (deterministic)
  let s = 977; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(80,70,50,${0.015 + r() * 0.02})`; c.fillRect(r() * W, r() * H, 2, 2); }
});
const edgeTex = (key, base, line) => canvasTex("g49_edge_" + key, 256, 64, (c, W, H) => {
  c.fillStyle = base; c.fillRect(0, 0, W, H);
  for (let y = 1; y < H; y += 3) { c.fillStyle = line; c.fillRect(0, y, W, 1); }
});
// a $100 note's face, simplified and clean (green line work on pale paper; no portrait — no faces); long side along canvas y
const noteTex = () => canvasTex("g49_note", 280, 660, (c, W, H) => {
  c.fillStyle = "#E9EDE0"; c.fillRect(0, 0, W, H);
  c.strokeStyle = "#7FA06A"; c.lineWidth = 6; c.strokeRect(14, 14, W - 28, H - 28);
  c.lineWidth = 2; c.strokeRect(26, 26, W - 52, H - 52);
  c.fillStyle = "#C9D8BE"; c.beginPath(); c.ellipse(W / 2, H / 2, W * 0.27, H * 0.2, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#7FA06A"; c.lineWidth = 3; c.stroke();
  c.save(); c.translate(W / 2, H / 2); c.rotate(-Math.PI / 2);
  c.fillStyle = "#5F7F4C"; c.font = `800 64px ${JAKARTA}`; c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText("100", -H * 0.36, -W * 0.28); c.fillText("100", H * 0.36, W * 0.28);
  c.restore();
});
// a cash brick's side (2 bundles across: paper edges, a strap on each) and a T-bill brick's side (the one blue)
const brickSide = (kind) => canvasTex("g49_bs_" + kind, 512, 192, (c, W, H) => {
  const cash = kind === "cash";
  c.fillStyle = cash ? "#E6EADB" : PAL.TBILL; c.fillRect(0, 0, W, H);
  for (let y = 2; y < H; y += 4) { c.fillStyle = cash ? "rgba(70,90,60,0.10)" : "rgba(255,255,255,0.10)"; c.fillRect(0, y, W, 1); }
  c.fillStyle = cash ? "rgba(60,80,50,0.35)" : "rgba(0,0,0,0.30)"; c.fillRect(W / 2 - 2, 0, 4, H);
  c.fillStyle = cash ? PAL.CASH : "rgba(244,241,234,0.55)"; [W * 0.25, W * 0.75].forEach((x) => c.fillRect(x - 24, 0, 48, H));
  c.fillStyle = cash ? "rgba(40,50,40,0.28)" : "rgba(0,0,0,0.35)"; c.fillRect(0, 0, W, 3); c.fillRect(0, H - 3, W, 3);
});
const brickTop = (kind) => canvasTex("g49_bt_" + kind, 512, 540, (c, W, H) => {
  const cash = kind === "cash";
  c.fillStyle = cash ? "#E9EDE0" : PAL.TBILL; c.fillRect(0, 0, W, H);
  [0, 1].forEach((k) => {
    const x0 = k * W / 2;
    c.strokeStyle = cash ? "#7FA06A" : "rgba(255,255,255,0.45)"; c.lineWidth = 4; c.strokeRect(x0 + 16, 16, W / 2 - 32, H - 32);
    c.fillStyle = cash ? PAL.CASH : "rgba(244,241,234,0.55)"; c.fillRect(x0 + W / 4 - 24, 0, 48, H);
  });
  c.fillStyle = cash ? "rgba(60,80,50,0.35)" : "rgba(0,0,0,0.3)"; c.fillRect(W / 2 - 2, 0, 4, H);
});

// ── materials (module-level, built once) ────────────────────────────────────────────────────────────────────────────────
let MM = null;
const M = () => {
  if (MM) return MM;
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, envMapIntensity: 0.5, ...o });
  const edge = std({ map: edgeTex("cash", "#E3E7D8", "rgba(80,100,70,0.12)"), roughness: 0.9 });
  const face = std({ map: noteTex(), roughness: 0.85 });
  const bs = (k) => std({ map: brickSide(k), roughness: 0.85 }), bt = (k) => std({ map: brickTop(k), roughness: 0.8 });
  MM = {
    page: std({ map: pageTex(), roughness: 0.92, envMapIntensity: 0.35 }),
    pageEdge: std({ color: "#ECE9E1", roughness: 0.95 }),
    bundle: [edge, edge, face, face, edge, edge],
    strap: std({ color: PAL.CASH, roughness: 0.7 }),
    cash: [bs("cash"), bs("cash"), bt("cash"), bt("cash"), bs("cash"), bs("cash")],
    tbill: [bs("tbill"), bs("tbill"), bt("tbill"), bt("tbill"), bs("tbill"), bs("tbill")],
  };
  return MM;
};

// ── objects ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const BUN = { w: 0.066, h: 0.0109, d: 0.156 };   // one $100 bundle (100 notes), long side along z
const Bundle = ({ position }) => {
  const m = M();
  return (
    <group position={position}>
      <mesh material={m.bundle}><boxGeometry args={[BUN.w, BUN.h, BUN.d]} /></mesh>
      <mesh material={m.strap}><boxGeometry args={[BUN.w + 0.0016, BUN.h + 0.0012, 0.032]} /></mesh>
    </group>
  );
};
// a neat pile of n bundles lying flat (each 1 mm above the one under it — a sheet of air, never coplanar)
const Pile = ({ x, z, n, y0 }) => (
  <group>{Array.from({ length: n }, (_, i) => <Bundle key={i} position={[x, y0 + BUN.h / 2 + 0.0008 + i * (BUN.h + 0.001), z]} />)}</group>
);
const Filing = () => {
  const m = M();
  return (
    <group>
      <Desk w={DESK.w} d={DESK.d} h={DESK.h} position={[DESK.x, 0, DESK.z]} top={PAL.BLUE_DESK} />
      {/* the 10-Q: a thin sheet stack (2 mm), square to the desk edge */}
      <mesh position={[PAGE.x, PAGE.y - 0.001, PAGE.z]} material={[m.pageEdge, m.pageEdge, m.page, m.pageEdge, m.pageEdge, m.pageEdge]}>
        <boxGeometry args={[PAGE.w, 0.002, PAGE.h]} />
      </mesh>
      {/* the cash, lying flat beside it, symmetric */}
      <Pile x={PAGE.x - 0.15} z={PAGE.z + 0.02} n={3} y0={DESK.h} />
      <Pile x={PAGE.x - 0.15 - BUN.w - 0.012} z={PAGE.z + 0.02} n={2} y0={DESK.h} />
      <Pile x={PAGE.x + 0.15} z={PAGE.z + 0.02} n={3} y0={DESK.h} />
      <Pile x={PAGE.x + 0.15 + BUN.w + 0.012} z={PAGE.z + 0.02} n={2} y0={DESK.h} />
    </group>
  );
};

// the grid: 5 columns × 2 rows of cash bricks on the floor
export const BRICK = { w: 0.312, h: 0.109, d: 0.33, gap: 0.004, n: 6 };
export const GRID = { cx: 1.8, pitch: 0.4, zBack: -0.5, zFront: 0.12 };
export const stackPos = (i) => [GRID.cx + ((i % 5) - 2) * GRID.pitch, i < 5 ? GRID.zBack : GRID.zFront];
const STACK_H = BRICK.n * (BRICK.h + BRICK.gap);
export const TURN = { gap: 4, dur: 8, lead: 2 };
// the wipe level of stack i at frame f (the sleeve's lower edge, from above the top down to the floor); stack 9 stays cash
export const wipeY = (f, i) => {
  if (i === 9) return 99;
  const t = GT49(), a = t.nine + TURN.lead + i * TURN.gap;
  return STACK_H + 0.004 - (STACK_H + 0.01) * ease(f, a, a + TURN.dur);
};
const Stack = ({ i, f }) => {
  const m = M();
  const [x, z] = stackPos(i), L = wipeY(f, i);
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: BRICK.n }, (_, b) => {
        const yb = 0.001 + b * (BRICK.h + BRICK.gap), yt = yb + BRICK.h;
        const c = clamp01((yt - L) / BRICK.h);   // how much of this brick the blue sleeve covers (top down)
        return (
          <group key={b}>
            {c < 1 && <mesh position={[0, (yb + yt) / 2, 0]} material={m.cash}><boxGeometry args={[BRICK.w, BRICK.h, BRICK.d]} /></mesh>}
            {c > 0.001 && (
              <mesh position={[0, yt + 0.0012 - (c * BRICK.h + 0.0024) / 2, 0]} material={m.tbill}>
                <boxGeometry args={[BRICK.w + 0.005, c * BRICK.h + 0.0024, BRICK.d + 0.005]} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};
// the wall lettering: extruded Jakarta, mounted 6 mm off the steel, fading/rising in over 10 f on its word
export const LETTER = { size: 0.135, depth: 0.03, y1: 1.42, y2: 1.2 };
const WallLine = ({ f, at, text, y, color }) => {
  if (f < at) return null;
  const k = ease(f, at, at + 10);
  return <Text3D text={text} size={LETTER.size} depth={LETTER.depth} bevel={0.003} weight={800} color={color} opacity={Math.min(1, 0.02 + k)}
    position={[GRID.cx, y - 0.04 * (1 - k), WALL_Z + LETTER.depth / 2 + 0.006]} />;
};

// soft neutral fill of our own (the house hemisphere is blue; it is turned nearly off in LIGHT49)
const Fill = () => (
  <>
    <hemisphereLight args={["#F3F1EC", "#7E7A74", 0.6]} />
    <directionalLight position={[4, 3, 6]} intensity={0.35} color="#FFFFFF" />
  </>
);

/** the whole room at story frame f (drawn by FILING up to its hand-over, by GRID after it — never twice) */
export const Room49 = ({ f }) => {
  const t = GT49();
  return (
    <group>
      <Fill />
      <CleanFloor w={30} d={30} color="#7A7E84" />
      <MetalWall w={18} h={7} position={[0, 3.5, WALL_Z]} color={PAL.BLUE_WALL} />
      <Filing />
      {Array.from({ length: 10 }, (_, i) => <Stack key={i} i={i} f={f} />)}
      <WallLine f={f} at={t.nine} text="9 OF 10 DOLLARS" y={LETTER.y1} color={PAL.INK} />
      <WallLine f={f} at={t.treas} text="IN TREASURY BILLS" y={LETTER.y2} color={PAL.TBILL} />
    </group>
  );
};

// ── the camera: one shot per frame, authored exactly (kit.makeCam adds a slow idle drift to pos; it is subtracted here so a
//   "single axis" move stays on its line), then smoothed by Main's smoothCam in aim/direction/log-distance space — a straight move
//   along one of those stays straight ──────────────────────────────────────────────────────────────────────────────────────────
const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const O_G = [800, 0, 0];
export const Wg = (p) => [p[0] + O_G[0], p[1] + O_G[1], p[2] + O_G[2]];
/** pose(f) → { target (local), dir (unit, target → camera), dist, fov }; frames [f0, f1]; the first one a cut */
export const perFrameShots = (pose, f0, f1) => {
  const out = [];
  for (let f = f0; f <= f1; f++) {
    const p = pose(f), d = drift(f);
    const pos = [p.target[0] + p.dir[0] * p.dist - d[0], p.target[1] + p.dir[1] * p.dist - d[1], p.target[2] + p.dir[2] * p.dist - d[2]];
    out.push(f === f0 ? { a: f, b: f, cut: true, pos: Wg(pos), target: Wg(p.target), fov: p.fov } : { a: f - 1, b: f, pos: Wg(pos), target: Wg(p.target), fov: p.fov });
  }
  return out;
};
export const dirAt = (elevDeg, yawDeg = 0) => { const e = (elevDeg * Math.PI) / 180, y = (yawDeg * Math.PI) / 180; return [Math.cos(e) * Math.sin(y), Math.sin(e), Math.cos(e) * Math.cos(y)]; };
/** expoOut with a soft first few frames (no jolt at the start): monotonic, 0 → 1 */
export const softExpo = (x) => { x = clamp01(x); const w = ease(x, 0, 0.12); return (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x)) * w; };
/** THE move curve (both shots): speed rises from rest for the first quarter, then a long exponential-like settle — the speed is
 *  20 t (1 − t)^3 (peak 2.1 × the mean at t = 0.25; zero at both ends: no jolt after the cut, no stop-and-go at the landing) */
export const glide = (x) => { x = clamp01(x); return 1 - Math.pow(1 - x, 4) * (1 + 4 * x); };
