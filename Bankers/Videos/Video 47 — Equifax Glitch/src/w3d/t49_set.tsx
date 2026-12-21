// @ts-nocheck
// ★ V46 v2 (2026-12-21) builder T — THE LOAN DESK, shared by LOAN and STEPS (CLAUDE.md "CLEAN MINIMAL STYLE"; scratchpad/REBUILD49.md).
//   ONE plain light-oak desk against a brushed-steel wall, polished concrete floor, soft even light. Every sign is clean46's Plate,
//   every figure clean46's Text3D (Plus Jakarta Sans), cash = green/white bundles, the Treasury bill = PAL.TBILL. No gold, no stamps.
//   Layout (local metres, desk top at y = T): the LEFT zone (x = XL) is "you", the RIGHT zone (x = XR) is the U.S. Treasury (a wall
//   plate over it). Two lanes on the desk: FRONT (z > 0) and BACK (z < 0). A dark steel desk ruler along the front is engraved
//   MONTH 1 / MONTH 2 / MONTH 3 at the month marks of the bill's trip.
//   LOAN:  the cash bundle sits in the back lane at XL; "A Treasury bill" — a T-bill tumbles down into the front lane; "short loan" —
//          the cash slides right along the back lane to the Treasury side; "US government" — the U.S. TREASURY plate on the wall.
//   STEPS: "$9,894" over the bill, "three-month" — the 3-MONTH BILL plate; "Three months later," — the bill slides right along the front
//          lane, each MONTH mark on the steel desk ruler lighting as it passes; "pays you" — the bill slides on into the
//          Treasury side and the cash comes forward to you in its place;
//          "$10,000." — one more note tumbles onto the stack, the figure counts $9,894 → $10,000, +$106 INTEREST stands up.
//   EVERYTHING is a pure function of the frame (no state), so both stations draw the identical set and the film renders in chunks.
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { canvasTex, ease } from "./kit";
import { JAKARTA } from "../bnx/fonts";
import { PAL, Text3D, Plate, MetalWall, CleanFloor, Desk, expoOut, clamp01 } from "./clean46";

export const O_T = [1600, 0, 0];
export const T = 0.76;                       // desk top
export const DESK = { w: 2.6, d: 1.0 };
export const WALL_Z = -0.85;
export const XL = -0.75, XR = 0.6, FRONT = 0.14, BACK = -0.14;   // the two zones' centre lines; the two lanes
export const BUN = { w: 0.30, h: 0.06, d: 0.13 };      // one $100 bundle, a little larger than life so it reads
export const BILL = { w: 0.30, t: 0.004, d: 0.17 };    // the Treasury bill (a printed certificate)
export const NOTE_T = 0.0016;

// ---------- the clock: every action keyed to its word ----------
let KC = null;
export const K = () => {
  if (KC) return KC;
  const w = WIN(), L = w.loan, S = w.steps;
  const treasury = wAt("treasury", L.start), bill = wAt("bill", treasury), loan = wAt("loan", bill), us = wAt("us", loan);
  const buy = wAt("$9,894", S.start), month = wAt("three-month", buy), three = wAt("three", month + 5), later = wAt("later,", three);
  const pays = wAt("pays", later), par = wAt("$10,000.", pays);
  KC = {
    L0: L.start, L1: L.end, S0: S.start, S1: S.end,
    billDrop: bill - 13,                          // falls 13 f, lands on "bill"
    cashA: loan - 2, cashB: loan + 34,            // the loan: the cash slides to the Treasury side
    gov: us + 2,                                  // the U.S. TREASURY plate
    buy, month, three, later,
    tripA: three - 18, tripB: three + 32,         // "Three months later,": the bill's trip along the months
    paysA: pays - 2, paysB: pays + 14,            // the bill on to the Treasury, the cash forward to you (6 f later)
    noteStart: par - 4, par,                      // the extra note starts falling as the cash settles; lands ~par + 6
  };
  return KC;
};
const smooth = (x) => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- physical drop: closed-form fall + spin, ground contact, two damped bounces, a settling wobble, rest ----------
//   returns null before f0; else { y (above rest), rx, ry, rz }. Corners never dip below the surface (lifted by the tilt).
const G = 9.8 / 900;   // m / frame²
export const dropPose = (f, f0, h0, half = [0.15, 0.085], spin = [0.5, 0.9, 0.35]) => {
  const t = f - f0; if (t < 0) return null;
  const tf = Math.sqrt((2 * h0) / G);
  let y, rx, ry, rz;
  if (t < tf) {
    const p = t / tf, k = (1 - p) * (1 - p);
    y = h0 - 0.5 * G * t * t;
    rx = spin[0] * k * Math.sin(1.7 + t * 0.35); ry = spin[1] * k; rz = spin[2] * k * Math.cos(t * 0.42);
  } else {
    const u = t - tf;
    y = 0.012 * Math.exp(-u / 3.2) * Math.abs(Math.sin((Math.PI * u) / 4.5));   // two small hops, gone in ~10 f
    const wob = Math.exp(-u / 3.5) * Math.sin((Math.PI * u) / 3.6);
    rx = 0.05 * wob; ry = 0; rz = -0.07 * wob;
  }
  const lift = half[0] * Math.abs(Math.sin(rz)) + half[1] * Math.abs(Math.sin(rx));
  return { y: Math.max(y, 0) + lift, rx, ry, rz };
};

// ---------- the state of the set at frame f ----------
const tripRaw = (f) => lerp(XL, XR, smooth((f - K().tripA) / (K().tripB - K().tripA)));
// the camera's slide is this same ease, low-passed by Main's smoothCam (Gaussian, σ 14 f); the bill gets the same low-pass so it stays
// centred in the frame for the whole trip instead of leading/lagging the camera by up to 0.17 m
const TRIP_SIG = 13;
export const tripX = (f) => {
  let a = 0, ws = 0;
  for (let j = -3 * TRIP_SIG; j <= 3 * TRIP_SIG; j++) { const w = Math.exp(-(j * j) / (2 * TRIP_SIG * TRIP_SIG)); a += w * tripRaw(f + j); ws += w; }
  return a / ws;
};
// the month marks: the bill's centre passes them at 1/3, 2/3 and the end of its trip
export const MONTH_X = [1, 2, 3].map((i) => lerp(XL, XR, i / 3));
const monthLit = (f, i) => {
  // the first frame the bill's centre reaches mark i (searched, deterministic)
  const k = K(); let at = k.tripB;
  for (let g = k.tripA; g <= k.tripB; g++) if (tripX(g) >= MONTH_X[i] - 1e-4) { at = g; break; }
  return clamp01((f - at + 1) / 6);
};
export const state = (f) => {
  const k = K();
  // the cash bundle: back lane at XL → (loan) back lane at XR → (pays) front lane at XR
  const cx = lerp(XL, XR, smooth((f - k.cashA) / (k.cashB - k.cashA)));
  const cz = lerp(BACK, FRONT, smooth((f - k.paysA - 6) / (k.paysB - k.paysA)));
  // the bill: tumbles into the front lane at XL → (trip) front lane at XR → (pays) on to the right, out of frame
  const bd = dropPose(f, k.billDrop, 0.95, [BILL.w / 2, BILL.d / 2], [0.55, 1.1, 0.4]);
    // "pays you": the matured bill slides on, to the right (the Treasury side) and out of frame, as the cash comes forward into its place
  const bx = tripX(f) + 0.5 * smooth((f - k.paysA) / (k.paysB - k.paysA)), bz = FRONT;
  const nd = dropPose(f, k.noteStart, 0.55, [BUN.w / 2, BUN.d / 2], [0.35, 0.8, 0.3]);
  return { cash: [cx, cz], bill: bd && { x: bx, z: bz, ...bd }, note: nd, months: [0, 1, 2].map((i) => monthLit(f, i)) };
};

// ---------- prints (Plus Jakarta Sans, canvas: font-race safe through kit.canvasTex) ----------
const noteFace = (band) => canvasTex("t49_note_" + (band ? "b" : "n"), 1024, 444, (c, w, h) => {
  c.fillStyle = "#e3eadb"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#7fa06a"; c.lineWidth = 10; c.strokeRect(22, 22, w - 44, h - 44);
  c.lineWidth = 3; c.strokeRect(44, 44, w - 88, h - 88);
  c.beginPath(); c.ellipse(w / 2, h / 2, 92, 120, 0, 0, Math.PI * 2); c.lineWidth = 6; c.stroke();
  c.fillStyle = "#5f8450"; c.font = `800 74px ${JAKARTA}`; c.textBaseline = "middle";
  c.textAlign = "left"; c.fillText("100", 70, 104); c.fillText("100", 70, h - 100);
  c.textAlign = "right"; c.fillText("100", w - 70, 104); c.fillText("100", w - 70, h - 100);
  if (band) {
    const sw = w * 0.2, sx = (w - sw) / 2;
    c.fillStyle = "#f6f4ee"; c.fillRect(sx, 0, sw, h);
    c.fillStyle = "rgba(0,0,0,0.08)"; c.fillRect(sx, 0, 3, h); c.fillRect(sx + sw - 3, 0, 3, h);
  }
});
const edgeTex = (band, key) => canvasTex("t49_edge_" + key, 512, 96, (c, w, h) => {
  c.fillStyle = "#eeede6"; c.fillRect(0, 0, w, h);
  for (let y = 4; y < h - 2; y += 3) { c.fillStyle = (y / 3) % 2 ? "rgba(110,140,95,0.22)" : "rgba(255,255,255,0.5)"; c.fillRect(0, y, w, 1); }
  if (band) { const sw = w * 0.2, sx = (w - sw) / 2; c.fillStyle = "#f7f5ef"; c.fillRect(sx, 0, sw, h); }
});
const billFace = () => canvasTex("t49_tbill", 1536, 870, (c, w, h) => {
  c.fillStyle = "#fbfcfe"; c.fillRect(0, 0, w, h);   // ★ 2026-12-21: the bill is white, navy print
  c.strokeStyle = PAL.BILL_INK; c.lineWidth = 6; c.strokeRect(46, 46, w - 92, h - 92);
  c.lineWidth = 2; c.strokeRect(66, 66, w - 132, h - 132);
  c.fillStyle = PAL.BILL_INK; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = `600 64px ${JAKARTA}`; if ("letterSpacing" in c) c.letterSpacing = "14px"; c.fillText("UNITED STATES", w / 2, h * 0.3);
  if ("letterSpacing" in c) c.letterSpacing = "4px";
  c.font = `800 168px ${JAKARTA}`; c.fillText("TREASURY BILL", w / 2, h * 0.56);
  c.fillStyle = "rgba(13,47,92,0.55)"; c.fillRect(w / 2 - 260, h * 0.76, 520, 4);
});

let MATS = null;
const mats = () => {
  if (MATS) return MATS;
  const m = (map, r = 0.8) => new THREE.MeshStandardMaterial({ map, roughness: r, metalness: 0 });
  const longB = m(edgeTex(true, "lb")), shortE = m(edgeTex(false, "s")), faceB = m(noteFace(true), 0.7);
  const faceN = m(noteFace(false), 0.7), longN = new THREE.MeshStandardMaterial({ color: "#eeede6", roughness: 0.8 });
  const bill = m(billFace(), 0.55), billEdge = new THREE.MeshStandardMaterial({ color: "#eef1f5", roughness: 0.6 });
  MATS = {
    bundle: [shortE, shortE, faceB, faceB, longB, longB],
    note: [longN, longN, faceN, faceN, longN, longN],
    bill: [billEdge, billEdge, bill, billEdge, billEdge, billEdge],
    steel: new THREE.MeshStandardMaterial({ color: "#2b333d", metalness: 0.25, roughness: 0.55 }),   // dark steel, the ink plates' family
  };
  return MATS;
};
const GEO = {
  bundle: new THREE.BoxGeometry(BUN.w, BUN.h, BUN.d),
  note: new THREE.BoxGeometry(BUN.w * 0.995, NOTE_T, BUN.d * 0.995),
  bill: new THREE.BoxGeometry(BILL.w, BILL.t, BILL.d),
};

/** one banded bundle, underside at y = 0 */
export const Bundle = ({ position = [0, 0, 0] }) => (
  <mesh geometry={GEO.bundle} material={mats().bundle} position={[position[0], position[1] + BUN.h / 2, position[2]]} castShadow receiveShadow />
);
/** an object posed by dropPose over its rest point (underside at y = base) */
const Dropped = ({ x, z, base, half, p, children }) => (
  <group position={[x, base + half + p.y, z]} rotation={[p.rx, p.ry, p.rz]}>{children}</group>
);

// a plain pop (things appear on their word): scale from the anchor 0 → 1, expoOut over n frames
const pop = (f, a, n = 10) => (f < a ? 0 : Math.max(0.001, expoOut((f - a) / n)));

// ---------- the light: soft even key from the upper left + a neutral sky fill (no blue, nothing in frame) ----------
export const Lights49 = () => {
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, T, 0); return o; }, []);
  return (
    <>
      <primitive object={tgt} />
      <hemisphereLight args={["#f3f3f2", "#85827c", 0.85]} />
      <directionalLight castShadow position={[-1.7, T + 3.0, 2.4]} target={tgt} intensity={2.1} color="#ffffff"
        shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.0004} shadow-normalBias={0.02}
        shadow-camera-left={-1.8} shadow-camera-right={1.8} shadow-camera-top={1.8} shadow-camera-bottom={-1.8} shadow-camera-near={0.5} shadow-camera-far={10} />
      <directionalLight position={[2.2, T + 1.4, 2.6]} target={tgt} intensity={0.45} color="#eef1f6" />
    </>
  );
};

// ---------- the engraved month ruler: a steel desk ruler (triangular section) along the front of the desk ----------
//   Its front face leans back 60° (facing the camera), MONTH 1 / 2 / 3 engraved on it at the month marks of the bill's trip; each mark
//   brightens from a faint engraving to paper-white as the bill's centre reaches it (dark steel, like the ink plates).
export const RULER = { z: 0.40, run: 0.04, rise: 0.07, x0: -1.2, x1: 1.2 };
const rulerGeo = (() => {
  const { run, rise } = RULER, len = RULER.x1 - RULER.x0;
  const sh = new THREE.Shape();           // profile in (u = -z, v = y): front-bottom edge at u = 0
  sh.moveTo(0, 0); sh.lineTo(run, rise); sh.lineTo(run + 0.006, rise); sh.lineTo(run + 0.006, 0); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false });
  g.rotateY(Math.PI / 2); g.translate(-len / 2, 0, 0);
  return g;
})();
const INK_FAINT = new THREE.Color("#353e49"), INK = new THREE.Color(PAL.PAPER);   // engraved: faint cut → bright paper-white, like the dark plates
const MonthRuler = ({ lit }) => {
  const { z, run, rise } = RULER, ang = Math.atan2(rise, run);            // the face's lean from the horizontal
  const tilt = -(Math.PI / 2 - ang);                                      // upright text leant back onto the face
  const nz = Math.sin(ang), ny = Math.cos(ang);                           // the face's normal (towards +z, up)
  const at = (s, off) => [0, s * rise + ny * off, z - s * run + nz * off];  // a point on the face at height fraction s, off it by off
  const tick = (x, col, key) => (
    <mesh key={key} position={[x, ...at(0.8, 0.0008).slice(1)]} rotation={[tilt, 0, 0]}>
      <boxGeometry args={[0.004, rise / Math.sin(ang) * 0.3, 0.001]} /><meshStandardMaterial color={col} roughness={0.6} />
    </mesh>
  );
  return (
    <group position={[(RULER.x0 + RULER.x1) / 2, T, 0]}>
      <group position={[-(RULER.x0 + RULER.x1) / 2, 0, 0]}>
        <mesh geometry={rulerGeo} material={mats().steel} position={[(RULER.x0 + RULER.x1) / 2, 0.0005, z]} castShadow receiveShadow />
        {tick(XL, PAL.PAPER, "s")}
        {MONTH_X.map((x, i) => {
          const col = "#" + INK_FAINT.clone().lerp(INK, lit[i]).getHexString();
          return (
            <group key={i}>
              {tick(x, col, "t" + i)}
              <Text3D text={`MONTH ${i + 1}`} size={0.034} depth={0.0012} bevel={0} weight={700} color={col} roughness={0.6} castShadow={false}
                position={[x, ...at(0.36, 0.0007).slice(1)]} rotation={[tilt, 0, 0]} />
            </group>
          );
        })}
      </group>
    </group>
  );
};
// a group whose meshes never cast a shadow (the floating figures: their soft shadow on the desk read as a ghost copy of the type)
const NoShadow = ({ children }) => (
  <group ref={(g) => { if (g) g.traverse((o) => { o.userData.noShadow = true; o.castShadow = false; }); }}>{children}</group>
);

// ---------- the whole set at frame f ----------
export const Set49 = ({ f }) => {
  const k = K(), s = state(f);
  const govS = pop(f, k.gov, 12);
  const buyA = clamp01((f - k.buy) / 8), buyY = 0.02 * (1 - expoOut((f - k.buy) / 12));
  const plateS = pop(f, k.month + 2, 10);
  const parA = clamp01((f - k.par) / 6), parY = 0.02 * (1 - expoOut((f - k.par) / 12));
  const intS = pop(f, k.par + 10, 10);
  // the payoff figure counts up as the extra note lands: $9,894 → $10,000
  const land = k.noteStart + Math.sqrt((2 * 0.55) / G);
  const parVal = Math.round(9894 + 106 * expoOut((f - land) / 10));
  const LBL = 0.08, PLH = 0.085;     // label figure size; plate height
  return (
    <group>
      <MetalWall w={12} h={5} position={[0, 2.5, WALL_Z]} />
      <CleanFloor w={14} d={10} />
      <Desk w={DESK.w} d={DESK.d} h={T} top={PAL.BLUE_DESK} />
      <MonthRuler lit={s.months} />

      {/* the U.S. Treasury: one plate on the wall over the right zone, on "US government" */}
      {govS > 0 && (
        <group position={[XR, T + 0.22, WALL_Z + 0.02]} scale={[govS, govS, 1]}>
          <Plate id="t49_ust" dark size={[0.5, 0.13]} lines={[{ t: "U.S. TREASURY", px: 470, weight: 800, track: 18 }]} />
        </group>
      )}

      {/* the cash */}
      <Bundle position={[s.cash[0], T, s.cash[1]]} />
      {s.note && (
        <Dropped x={XR} z={FRONT} base={T + BUN.h + 0.0005} half={NOTE_T / 2} p={s.note}>
          <mesh geometry={GEO.note} material={mats().note} castShadow receiveShadow />
        </Dropped>
      )}

      {/* the Treasury bill */}
      {s.bill && (
        <Dropped x={s.bill.x} z={s.bill.z} base={T + 0.0005} half={BILL.t / 2} p={s.bill}>
          <mesh geometry={GEO.bill} material={mats().bill} castShadow receiveShadow />
        </Dropped>
      )}

      {/* LEFT labels (behind the bill, in the back lane the cash has left): $9,894 over 3-MONTH BILL */}
      {f >= k.buy && (<NoShadow>
        <Text3D text="$9,894" size={LBL} depth={0.018} bevel={0.0012} weight={800} color={PAL.INK} opacity={buyA} castShadow={false}
          position={[XL, T + PLH + 0.012 + LBL * 0.62 + 0.015 + buyY, BACK]} />
      </NoShadow>)}
      {plateS > 0 && (
        <group position={[XL, T, BACK]} scale={[plateS, plateS, plateS]}>
          <Plate id="t49_3m" size={[0.36, PLH]} position={[0, PLH / 2, 0]} lines={[{ t: "3-MONTH BILL", px: 460, weight: 800, track: 6 }]} />
        </group>
      )}

      {/* RIGHT labels (behind the cash, in the back lane it has left): $10,000 over +$106 INTEREST */}
      {f >= k.par && (<NoShadow>
        <Text3D text={"$" + parVal.toLocaleString("en-US")} size={LBL} depth={0.018} bevel={0.0012} weight={800} color={PAL.INK} opacity={parA} castShadow={false}
          position={[XR, T + PLH + 0.012 + LBL * 0.62 + 0.015 + parY, BACK]} />
      </NoShadow>)}
      {intS > 0 && (
        <group position={[XR, T, BACK]} scale={[intS, intS, intS]}>
          <Plate id="t49_int" size={[0.38, PLH]} position={[0, PLH / 2, 0]}
            lines={[{ t: "+$106 INTEREST", px: 450, weight: 800, track: 4, color: "#4f7a3e" }]} />
        </group>
      )}
    </group>
  );
};
