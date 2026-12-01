// @ts-nocheck
// ★ V40 builder C — THE BYTE SHOP (station `order`, at [1100, 0, 0]): a small 1970s computer store at night (FACTCHECK: the Byte Shop,
//   Paul Terrell's store, ordered 50 assembled Apple-1 computers at $500 each, paid on delivery). Metres; floor y 0; the customer side of
//   the counter (and the camera) toward +z; the back wall's inner face at z BACKW. The ceiling is drawn but neither casts nor receives (the
//   station key, cool and steep, is the fluorescent "overhead" light: every prop on the counter casts a real shadow).
//   · the front counter (walnut laminate top, panelled front) with THE PURCHASE ORDER (printed form: THE BYTE SHOP letterhead, TO: Apple
//     Computer Company) and a ballpoint; the order line WRITES ON on "50 computers." — 50 / Apple-1 computers / $500.00 / assembled — pay
//     on delivery; a cash register, a stack of manuals, a gooseneck lamp (the one warm light)
//   · THE PARTS INVOICE ($15,000.00, the same slip that is pinned in the garage in `debt`) slides onto the counter on "$15,000"
//   · the back wall: the sign THE BYTE SHOP / COMPUTER STORE (plain type) over a low back counter (a terminal glowing, kit boxes),
//     shelves of boxed kits and manuals, side shelving
import React, { useMemo } from "react";
import * as THREE from "three";
import { Glow, rnd, canvasTex, easeOut, ease, Sky } from "./kit";
import { Mesher, townMats } from "./town_parts";
import { tileTex, woodTex, noiseTex, speckTex, brushedTex, usePropFonts, SANSF } from "./c_tex";
import { poTex, PO_PX, PO_INK, slipTex, SLIP, shopSignTex, goodsTex, goodsRect, termTex } from "./c_print";
import { LETTER } from "./p_props";
import { ShadeLayer } from "./c_shade";
import { LocalSky } from "./c_garage";
import * as BT from "./b_tex";
import { sheetEdgeTex } from "./c_tex";

export const TOP = 0.95, BACKW = -2.0, SIDE = 2.6;
export const COUNTER = { x0: -1.25, x1: 1.25, z0: -1.0, z1: -0.3 };
export const PO_AT = [0.0, TOP + 0.0012, -0.47], PO_RY = -0.03;
// rev 1: the APPLE-1 manual lies behind the order (the landing of the mark → order match); its cover is B's manualCoverTex()
export const MAN = { x: -0.07, z: -0.82, ry: 0.06, t: 0.004 };
export const onMan = (u, v) => { const lx = (u - 0.5) * LETTER.w, lz = (v - 0.5) * LETTER.h, a = MAN.ry; return [MAN.x + lx * Math.cos(a) + lz * Math.sin(a), TOP + MAN.t + 0.0006, MAN.z - lx * Math.sin(a) + lz * Math.cos(a)]; };
export const SLIP_REST = [0.34, TOP + 0.0016, -0.5], SLIP_RY = -0.035;   // where the slip comes to rest (yaw matches `debt`'s pinned slip)
export const SIGN = { x: 0, y: 1.62, w: 1.32, h: 0.33 };
export const KEY = [-3.0, 11, 6];
/** a point on the slip at rest (u, v from its printed top-left) → station-local */
export const onSlip = (u, v) => { const lx = (u - 0.5) * SLIP.w, lz = (v - 0.5) * SLIP.h, a = SLIP_RY; return [SLIP_REST[0] + lx * Math.cos(a) + lz * Math.sin(a), SLIP_REST[1] + 0.0002, SLIP_REST[2] - lx * Math.sin(a) + lz * Math.cos(a)]; };
/** a point on the PO (u, v in 0..1 from its printed top-left) → station-local */
export const onPO = (u, v) => { const lx = (u - 0.5) * LETTER.w, lz = (v - 0.5) * LETTER.h, a = PO_RY; return [PO_AT[0] + lx * Math.cos(a) + lz * Math.sin(a), PO_AT[1], PO_AT[2] - lx * Math.sin(a) + lz * Math.cos(a)]; };

let MATS = null;
const sMats = () => {
  if (MATS) return MATS;
  const S = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const paneling = tileTex("c40_panel", 512, 512, (c, w, h) => {   // 1970s grooved wall paneling: random-width planks, V-grooves, grain
    c.fillStyle = "#6E5038"; c.fillRect(0, 0, w, h);
    let x = 0, k = 0; while (x < w) { const pw = 40 + rnd(k) * 50; c.fillStyle = `hsl(28, ${30 + rnd(k + 1) * 10}%, ${24 + rnd(k + 2) * 8}%)`; c.fillRect(x, 0, pw, h);
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(30,18,8,${0.08 + rnd(k * 40 + i) * 0.12})`; c.fillRect(x + rnd(k * 40 + i + 1) * pw, 0, 1 + rnd(i) * 2, h); }
      c.fillStyle = "#24180E"; c.fillRect(x, 0, 3, h); x += pw; k++; }
  }, true, [1, 1]);
  const tiles = tileTex("c40_vinyl", 512, 512, (c, w, h) => {   // 12" vinyl tiles: two tones in a checker, speckled, dark joints
    for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) { c.fillStyle = (r + q) % 2 ? "#C9CED6" : "#AEB6C2"; c.fillRect(q * 128, r * 128, 128, 128); }
    for (let i = 0; i < 9000; i++) { c.fillStyle = ["rgba(60,70,90,0.35)", "rgba(255,255,255,0.4)", "rgba(120,100,80,0.3)"][i % 3]; c.fillRect(rnd(i) * w, rnd(i + 1) * h, 2 + rnd(i + 2) * 3, 1.5); }
    c.fillStyle = "rgba(30,36,46,0.5)"; for (let k = 0; k <= 4; k++) { c.fillRect(k * 128 - 1, 0, 2, h); c.fillRect(0, k * 128 - 1, w, 2); }
  }, true, [0.8, 0.8]);
  const T = townMats();
  MATS = {
    panel: S({ map: paneling, roughness: 0.6 }),
    tiles: S({ map: tiles, roughness: 0.35, metalness: 0.0 }),
    lam: S({ map: woodTex("c40_lam", "#7A5A3E", "#3A2414", [1.4, 5], 11), roughness: 0.35, metalness: 0.02 }),
    wall: S({ map: noiseTex("c40_wall", "#D9DEE6", 8, [0.5, 0.5]), roughness: 0.85 }),
    steel: S({ map: brushedTex("c40_steel2", "#9AA4B0", [2, 2]), roughness: 0.4, metalness: 0.55 }),
    paint: S({ roughness: 0.55, metalness: 0.12 }),
    plastic: S({ roughness: 0.45 }),
    goods: S({ map: goodsTex(true), roughness: 0.5 }),
    win: T.win,
  };
  return MATS;
};
const goodsBox = (m, p, s, i, ry = 0) => {   // a boxed product: the label on the front, plain sides
  m.box("paint", p, s, ["#D8D4C8", "#2C3E5A", "#C9D6E6", "#3A4A62"][i % 4], { ry });
  m.push(p, ry); m.quad("goods", [0, 0, s[2] / 2 + 0.002], s[0] * 0.98, s[1] * 0.98, "#FFFFFF", goodsRect(i)); m.pop();
};
const buildShop = (m) => {
  // the floor and walls
  m.box("tiles", [0, -0.05, 0.75], [2 * SIDE + 0.2, 0.1, 5.7], "#FFFFFF", { metric: true });
  m.box("panel", [0, 1.4, BACKW - 0.06], [2 * SIDE + 0.24, 2.8, 0.12], "#FFFFFF", { metric: true });
  for (const s of [-1, 1]) m.box("wall", [s * (SIDE + 0.06), 1.4, 0.75], [0.12, 2.8, 5.7], "#FFFFFF", { metric: true });
  for (const s of [-1, 1]) m.box("paint", [s * (SIDE - 0.01), 0.05, 0.75], [0.02, 0.1, 5.6], "#2A3240");   // vinyl cove base
  m.box("paint", [0, 0.05, BACKW + 0.01], [2 * SIDE, 0.1, 0.02], "#2A3240");
  // the front counter: a panelled front, a kick recess, the laminate top with a bullnose
  const C = COUNTER, cx = (C.x0 + C.x1) / 2, cz = (C.z0 + C.z1) / 2;
  m.box("panel", [cx, (TOP - 0.03 + 0.1) / 2, C.z1 - 0.03], [C.x1 - C.x0 - 0.04, TOP - 0.13, 0.03], "#FFFFFF", { metric: true });
  m.box("paint", [cx, 0.05, C.z1 - 0.1], [C.x1 - C.x0 - 0.08, 0.1, 0.03], "#1A2230");
  for (const s of [-1, 1]) m.box("panel", [s * (C.x1 - 0.015), (TOP - 0.03) / 2, cz], [0.03, TOP - 0.03, C.z1 - C.z0 - 0.02], "#FFFFFF", { metric: true });
  m.box("lam", [cx, TOP - 0.015, cz], [C.x1 - C.x0 + 0.06, 0.03, C.z1 - C.z0 + 0.04], "#FFFFFF", { metric: true });
  m.box("paint", [cx, TOP - 0.015, C.z1 + 0.024], [C.x1 - C.x0 + 0.064, 0.034, 0.012], "#2A2018");   // the dark edge band
  m.box("paint", [cx, 0.49, C.z0 + 0.02], [C.x1 - C.x0 - 0.04, 0.88, 0.02], "#3A2E24");             // the clerk side (open shelves) — its top 2 cm under the laminate's top (render v1: it sat AT the counter top and z-fought behind the manual, 824–833)
  // the cash register at the counter's left end (a 70s mechanical register: body, key bank, the drawer, the readout window)
  m.box("paint", [-0.92, TOP + 0.09, -0.62], [0.36, 0.18, 0.4], "#4A5466");
  m.box("paint", [-0.92, TOP + 0.24, -0.72], [0.3, 0.14, 0.18], "#4A5466", { r: [-0.35, 0, 0] });
  for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) m.box("plastic", [-1.04 + k * 0.045, TOP + 0.185 + r * 0.004, -0.5 - r * 0.035], [0.03, 0.012, 0.026], k > 3 ? "#C23A3A" : "#E8E4DA");
  m.box("plastic", [-0.92, TOP + 0.33, -0.76], [0.2, 0.05, 0.02], "#1A2230");
  // a stack of manuals at the right end; a desk calendar pad? (no) — a wire tray of forms
  for (let k = 0; k < 4; k++) m.box("paint", [0.92, TOP + 0.012 + k * 0.024, -0.6], [0.22, 0.022, 0.28], ["#E8E2D2", "#1F4E8C", "#D9DEE6", "#2C3E5A"][k], { ry: 0.05 * (k - 1.5) });
  m.box("steel", [0.95, TOP + 0.13, -0.6], [0.24, 0.006, 0.3], "#FFFFFF");
  // the gooseneck lamp (base, neck, shade), left of the order
  m.cyl("paint", [-0.55, TOP + 0.012, -0.74], 0.07, 0.024, "#1E2633", { seg: 20 });
  m.cyl("steel", [-0.55, TOP + 0.18, -0.72], 0.008, 0.33, "#2A3240", { seg: 6, r: [0.15, 0, 0] });
  // the back counter (low cabinet), the sign over it, shelves of goods
  m.box("panel", [0, 0.42, BACKW + 0.25], [2 * SIDE - 0.4, 0.84, 0.46], "#FFFFFF", { metric: true });
  m.box("lam", [0, 0.855, BACKW + 0.25], [2 * SIDE - 0.36, 0.03, 0.5], "#FFFFFF", { metric: true });
  goodsBox(m, [0.62, 0.87 + 0.11, BACKW + 0.25], [0.38, 0.22, 0.3], 0, -0.05);
  goodsBox(m, [1.08, 0.87 + 0.08, BACKW + 0.24], [0.3, 0.16, 0.26], 2, 0.06);
  goodsBox(m, [0.66, 0.87 + 0.22 + 0.06, BACKW + 0.26], [0.3, 0.12, 0.24], 3, 0.04);
  // shelves on the back wall either side of / above the sign, laden with boxed kits and manuals
  for (const y of [2.15, 2.5]) {
    m.box("lam", [0, y, BACKW + 0.15], [2 * SIDE - 0.3, 0.025, 0.3], "#FFFFFF", { metric: true });
    for (let k = 0; k < 9; k++) { const x = -2.1 + k * 0.52 + rnd(k + y * 10) * 0.06, i = (k + Math.round(y * 3)) % 8; goodsBox(m, [x, y + 0.0125 + 0.14, BACKW + 0.16], [0.4, 0.28, 0.26], i, (rnd(k * 3 + y) - 0.5) * 0.08); }
  }
  for (const s of [-1, 1]) for (const y of [1.25, 1.65]) {
    m.box("lam", [s * 1.6, y, BACKW + 0.15], [1.4, 0.025, 0.3], "#FFFFFF", { metric: true });
    for (let k = 0; k < 3; k++) goodsBox(m, [s * (1.15 + k * 0.42), y + 0.0125 + 0.12, BACKW + 0.16], [0.34, 0.24, 0.24], (k + (s > 0 ? 4 : 1) + Math.round(y * 5)) % 8, (rnd(k + y) - 0.5) * 0.06);
  }
  // side shelving with more goods
  for (const s of [-1, 1]) for (const y of [0.4, 0.9, 1.4, 1.9]) {
    m.box("steel", [s * (SIDE - 0.2), y, 1.0], [0.36, 0.02, 2.2], "#8A94A2");
    for (let k = 0; k < 5; k++) goodsBox(m, [s * (SIDE - 0.21), y + 0.01 + 0.13, 0.2 + k * 0.42], [0.3, 0.26, 0.36], (k * 3 + Math.round(y * 7)) % 8, s > 0 ? -Math.PI / 2 : Math.PI / 2);
  }
  for (const s of [-1, 1]) for (const z of [-0.1, 2.1]) m.box("steel", [s * (SIDE - 0.02), 1.0, z], [0.03, 2.0, 0.03], "#7E8896");
  // the ceiling (drywall tiles) with two fluorescent troffers' frames
  m.box("wall", [0, 2.81, 0.75], [2 * SIDE, 0.02, 5.7], "#FFFFFF", { metric: true });
};
const Merged = ({ build }) => {
  const ready = usePropFonts();   // the goods' printed labels need the house face loaded before their texture is drawn
  const grp = useMemo(() => { if (!ready) return null; const m = new Mesher(); build(m); return m.build(sMats()); }, [ready]);
  return grp ? <primitive object={grp} /> : null;
};
// a flat printed sheet lying on the counter (+y up; the print's top toward −z)
const Sheet = ({ tex, w, d, position, ry = 0, edge = "#E6E0D0", rough = 0.82, fade = undefined }) => {
  const mats = useMemo(() => { const h = fade !== undefined; const t = new THREE.MeshStandardMaterial({ map: tex, roughness: rough, transparent: h }); const e = new THREE.MeshStandardMaterial({ color: edge, roughness: 0.9, transparent: h }); return [e, e, t, e, e, e]; }, [tex]);
  if (fade !== undefined) for (const m of mats) m.opacity = Math.max(0, Math.min(1, fade));   // a smooth opacity dissolve (an alpha-hash one speckled on the clean paper)
  return <mesh position={position} rotation={[0, ry, 0]} material={mats}><boxGeometry args={[w, 0.0004, d]} /></mesh>;
};
/** the handwriting on the PO that appears left → right as k goes 0 → 1 (a wipe through its own texture — no per-frame rebuild) */
const Ink = ({ id, k, ready }) => {
  const d = PO_INK[id], [rx, ry, rw, rh] = d.r;
  const tex = useMemo(() => { if (!ready) return null; const t = canvasTex("c40_poink_" + id, rw, rh, (c) => { c.clearRect(0, 0, rw, rh); d.draw(c); }).clone(); t.wrapS = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; }, [ready]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }), [tex]);
  if (!tex || k <= 0.001) return null;
  const pw = (rw / PO_PX.w) * LETTER.w, pd = (rh / PO_PX.h) * LETTER.h;
  const cx = ((rx + rw / 2) / PO_PX.w - 0.5) * LETTER.w, cz = ((ry + rh / 2) / PO_PX.h - 0.5) * LETTER.h;
  const kk = Math.min(1, k);
  tex.repeat.set(kk, 1); tex.offset.set(0, 0);
  return (
    <mesh position={[cx - (1 - kk) * pw / 2, 0.0006, cz]} rotation-x={-Math.PI / 2} scale={[kk, 1, 1]} material={mat} renderOrder={2} userData={{ noShadow: true }}>
      <planeGeometry args={[pw, pd]} />
    </mesh>
  );
};
const PurchaseOrder = ({ ink }) => {
  const ready = usePropFonts();
  const tex = useMemo(() => poTex(ready), [ready]);
  return (
    <group position={PO_AT} rotation={[0, PO_RY, 0]}>
      <Sheet tex={tex} w={LETTER.w} d={LETTER.h} position={[0, 0, 0]} />
      {Object.keys(PO_INK).map((id) => <Ink key={id} id={id} k={ink[id] ?? 0} ready={ready} />)}
    </group>
  );
};

// the APPLE-1 OPERATION MANUAL: a stapled booklet (cover + pages), B's cover texture (b_tex manualCoverTex, or its manualTex until exported)
const Manual = () => {
  const cover = useMemo(() => (BT.manualCoverTex ?? BT.manualTex)(), []);
  const mats = useMemo(() => { const t = new THREE.MeshStandardMaterial({ map: cover, roughness: 0.82 }); const e = new THREE.MeshStandardMaterial({ map: sheetEdgeTex("c40_man", 64), roughness: 0.9 }); return [e, e, t, e, e, e]; }, [cover]);
  return (
    <group position={[MAN.x, TOP, MAN.z]} rotation={[0, MAN.ry, 0]}>
      <mesh position={[0, MAN.t / 2 + 0.0002, 0]} material={mats}><boxGeometry args={[LETTER.w, MAN.t, LETTER.h]} /></mesh>
      {[-1, 1].map((sd) => <mesh key={sd} position={[-LETTER.w / 2 + 0.014, MAN.t + 0.0006, sd * 0.09]}><boxGeometry args={[0.0018, 0.0009, 0.018]} /><meshStandardMaterial color="#C8CDD4" metalness={0.9} roughness={0.25} /></mesh>)}
    </group>
  );
};
// rev 1: posters on the side walls (generic period store posters, plain type)
const posterTex = (k, ready) => canvasTex("c40_poster_" + k + (ready ? 1 : 0), 768, 1024, (c, w, h) => {
  const P = [["#0E2F5C", "#F2F4F8", "#7FB4F2", "COMPUTERS", "FOR THE HOME", "kits · assembled systems · terminals"], ["#E8E2D2", "#7A2E2E", "#123E73", "LEARN BASIC", "IN ONE EVENING", "classes every Saturday · ask at the counter"]][k];
  c.fillStyle = P[0]; c.fillRect(0, 0, w, h); c.fillStyle = P[2]; c.fillRect(0, h * 0.62, w, 14);
  c.textAlign = "center"; c.fillStyle = P[1]; c.font = `800 96px ${SANSF}`; c.fillText(P[3], w / 2, 200); c.font = `700 56px ${SANSF}`; c.fillText(P[4], w / 2, 280);
  // a line drawing: a terminal on a desk (k 0) / a program listing (k 1)
  c.strokeStyle = P[1]; c.lineWidth = 8; c.lineJoin = "round";
  if (k === 0) { c.strokeRect(220, 360, 330, 240); c.strokeRect(250, 390, 270, 180); c.strokeRect(180, 620, 410, 50); for (let i = 0; i < 9; i++) c.strokeRect(200 + i * 42, 632, 30, 26); c.font = `700 34px "Liberation Mono", monospace`; c.fillStyle = P[1]; c.fillText("READY", 385, 470); c.fillText("_", 300, 520); }
  else { c.font = `700 40px "Liberation Mono", monospace`; c.fillStyle = P[1]; c.textAlign = "left"; ["10 PRINT \"HELLO\"", "20 LET A = A + 1", "30 PRINT A", "40 GOTO 10", "RUN"].forEach((t, i) => c.fillText(t, 120, 400 + i * 56)); }
  c.textAlign = "center"; c.fillStyle = P[1]; c.font = `500 32px ${SANSF}`; c.fillText(P[5], w / 2, h * 0.62 + 90);
  c.font = `800 52px ${SANSF}`; c.fillText("THE BYTE SHOP", w / 2, h - 90);
});
const Posters = () => {
  const ready = usePropFonts();
  const t = useMemo(() => [posterTex(0, ready), posterTex(1, ready)], [ready]);
  return <>{[[-SIDE + 0.006, 1.75, -1.0, Math.PI / 2, 0], [SIDE - 0.006, 1.75, -1.0, -Math.PI / 2, 1]].map(([x, y, z, ry, k]) => <mesh key={k} position={[x, y, z]} rotation={[0, ry, 0]}><planeGeometry args={[0.6, 0.8]} /><meshStandardMaterial map={t[k]} roughness={0.6} /></mesh>)}</>;
};
const Pen = () => (
  <group position={[0.24, TOP + 0.006, -0.8]} rotation={[0, 0.5, Math.PI / 2]}>
    <mesh><cylinderGeometry args={[0.0045, 0.0045, 0.13, 10]} /><meshStandardMaterial color="#1E3A6E" roughness={0.35} /></mesh>
    <mesh position={[0, -0.072, 0]}><coneGeometry args={[0.0045, 0.014, 10]} /><meshStandardMaterial color="#C8CCD2" metalness={0.8} roughness={0.3} /></mesh>
    <mesh position={[0.005, 0.045, 0]}><boxGeometry args={[0.003, 0.04, 0.003]} /><meshStandardMaterial color="#C8CCD2" metalness={0.8} roughness={0.3} /></mesh>
  </group>
);
const Slip = ({ k, fade = 1 }) => {
  const ready = usePropFonts();
  const tex = useMemo(() => slipTex(ready), [ready]);
  if (k <= 0) return null;
  // slides in from the right along the counter (eased out), lifting off the laminate by a hair as it glides
  // rev 1 (Timur: "make sure it doesn't slide off the table"): a short slide that starts and ends fully ON the counter top
  const x = SLIP_REST[0] + (1 - k) * 0.22, y = SLIP_REST[1] + 0.003 * (1 - k), ry = SLIP_RY + (1 - k) * 0.15;
  // render v1: it APPEARED mid-counter in one frame (930) — it now dissolves in over the first frames of its slide
  return <Sheet tex={tex} w={SLIP.w} d={SLIP.h} position={[x, y, SLIP_REST[2] - (1 - k) * 0.02]} ry={ry} edge="#E8E0C4" fade={fade} />;
};
const SignBoard = () => {
  const ready = usePropFonts();
  const tex = useMemo(() => shopSignTex(ready), [ready]);
  const mats = useMemo(() => { const f = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.35, roughness: 0.5 }); const e = new THREE.MeshStandardMaterial({ color: "#0A2448", roughness: 0.5 }); return [e, e, e, e, f, e]; }, [tex]);
  return <mesh position={[SIGN.x, SIGN.y, BACKW + 0.035]} material={mats}><boxGeometry args={[SIGN.w, SIGN.h, 0.06]} /></mesh>;
};
// rev 1 (Timur: "the computer more realistic"): a 1970s video terminal — a beige moulded cabinet with a tapered back, a bevelled bezel, a
// curved CRT face showing BASIC, a detached keyboard with sculpted key rows and legends, its coiled cable, a cassette recorder beside it
const Terminal = () => {
  const t = useMemo(termTex, []);
  const crt = useMemo(() => new THREE.SphereGeometry(0.5, 32, 16, Math.PI / 2 - 0.27, 0.54, Math.PI / 2 - 0.2, 0.4), []);
  const beige = useMemo(() => new THREE.MeshStandardMaterial({ color: "#D9D3C2", roughness: 0.45 }), []);
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2C2F36", roughness: 0.5 }), []);
  const keys = useMemo(() => { const g = new THREE.BoxGeometry(0.021, 0.012, 0.021); const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#E6E0D0", roughness: 0.45 }), 58); let n = 0;
    for (let r = 0; r < 4; r++) for (let k = 0; k < (r === 3 ? 10 : 12) + (r === 0 ? 2 : 0); k++) { if (n >= 58) break; m.setMatrixAt(n++, new THREE.Matrix4().makeTranslation(-0.17 + k * 0.025 + r * 0.006, 0.05 + r * 0.004, 0.31 - r * 0.026)); }
    m.count = n; m.instanceMatrix.needsUpdate = true; return m; }, []);
  const coil = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.14, 0.04, 0.24], [-0.2, 0.02, 0.2], [-0.22, 0.02, 0.1], [-0.16, 0.06, -0.02]].map((p) => new THREE.Vector3(...p))), 40, 0.004, 6), []);
  return (
    <group position={[-0.55, 0.87, BACKW + 0.3]} rotation={[0, 0.16, 0]}>
      <mesh position={[0, 0.2, 0]} material={beige}><boxGeometry args={[0.42, 0.34, 0.12]} /></mesh>
      <mesh position={[0, 0.19, -0.14]} rotation={[0, 0, 0]} material={beige}><boxGeometry args={[0.36, 0.3, 0.18]} /></mesh>
      <mesh position={[0, 0.03, -0.05]} material={beige}><boxGeometry args={[0.44, 0.05, 0.36]} /></mesh>
      <mesh position={[0, 0.21, 0.061]} material={dark}><planeGeometry args={[0.32, 0.25]} /></mesh>
      <mesh geometry={crt} position={[0, 0.21, 0.07 - 0.49]}><meshBasicMaterial map={t} toneMapped={false} /></mesh>
      {[[-0.13, 0.055], [0.0, 0.055], [0.13, 0.055]].map(([x, y], i) => <mesh key={i} position={[x, y, 0.13]} rotation={[Math.PI / 2, 0, 0]} material={dark}><cylinderGeometry args={[0.008, 0.008, 0.012, 12]} /></mesh>)}
      {/* the keyboard */}
      <mesh position={[0, 0.025, 0.27]} rotation={[0.08, 0, 0]} material={beige}><boxGeometry args={[0.44, 0.04, 0.15]} /></mesh>
      <primitive object={keys} />
      <mesh geometry={coil} material={dark} />
      {/* a cassette recorder (program storage) beside it */}
      <group position={[0.38, 0.0, 0.08]} rotation={[0, -0.2, 0]}>
        <mesh position={[0, 0.03, 0]} material={dark}><boxGeometry args={[0.16, 0.06, 0.24]} /></mesh>
        <mesh position={[0, 0.061, -0.03]}><boxGeometry args={[0.1, 0.002, 0.065]} /><meshStandardMaterial color="#8A929E" metalness={0.6} roughness={0.3} /></mesh>
        {[0, 1, 2, 3, 4].map((k) => <mesh key={k} position={[-0.05 + k * 0.025, 0.063, 0.08]}><boxGeometry args={[0.02, 0.008, 0.03]} /><meshStandardMaterial color="#C8CDD4" metalness={0.7} roughness={0.3} /></mesh>)}
      </group>
    </group>
  );
};
const LampHead = () => (
  <group position={[-0.5, TOP + 0.34, -0.66]} rotation={[0.9, 0, -0.5]}>
    <mesh><cylinderGeometry args={[0.025, 0.07, 0.1, 20, 1, true]} /><meshStandardMaterial color="#2A3240" metalness={0.5} roughness={0.4} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0, -0.01, 0]}><sphereGeometry args={[0.022, 12, 8]} /><meshBasicMaterial color="#FFE6BE" toneMapped={false} /></mesh>
  </group>
);
const Troffers = () => (
  <group>
    {[[-0.9, 0.2], [0.9, 0.2], [0, -1.2], [0, 1.6]].map(([x, z], i) => <mesh key={i} position={[x, 2.795, z]} rotation={[Math.PI / 2, 0, 0]} userData={{ noShadow: true }}><planeGeometry args={[0.6, 1.2]} /><meshBasicMaterial color="#E6EEFA" toneMapped={false} side={THREE.DoubleSide} /></mesh>)}
  </group>
);
const shades = (s) => {
  s.floor("rect", [0, 0.003, (COUNTER.z0 + COUNTER.z1) / 2 + 0.05], COUNTER.x1 - COUNTER.x0 + 0.2, 0.9, 0, 0.55);
  s.floor("rect", [0, 0.003, BACKW + 0.3], 2 * SIDE - 0.2, 0.75, 0, 0.5);
  s.edge([0, 0.004, BACKW + 0.01], [1, 0, 0], [0, 0, 1], 2 * SIDE, 0.3, 0.35);
  s.floor("rect", [-0.92, TOP + 0.002, -0.62], 0.42, 0.46, 0, 0.45);
  s.floor("rect", [0.92, TOP + 0.002, -0.6], 0.28, 0.34, 0, 0.35);
  for (const sd of [-1, 1]) s.floor("rect", [sd * (SIDE - 0.2), 0.003, 1.0], 0.5, 2.4, 0, 0.45);
};
/** <ShopSet f ink={{qty,desc,price,each}} slip={0..1} origin /> */
export const ShopSet = ({ ink, slip, slipFade = 1, origin }) => (
  <group>
    <LocalSky origin={origin} />
    <Merged build={buildShop} />
    <ShadeLayer build={shades} />
    <Troffers />
    <SignBoard /><Terminal /><LampHead /><Pen /><Manual /><Posters />
    <PurchaseOrder ink={ink} />
    <Slip k={slip} fade={slipFade} />
    {/* the fluorescent troffers' cool light, the lamp's small warm pool on the counter, the terminal's glow */}
    <pointLight position={[0, 2.5, -0.4]} intensity={2.2} distance={8} decay={1.4} color="#DCE8FA" />
    <pointLight position={[0, 2.4, 1.6]} intensity={1.2} distance={7} decay={1.4} color="#D0E0F6" />
    <pointLight position={[-0.4, TOP + 0.3, -0.55]} intensity={0.55} distance={1.6} decay={2} color="#FFC98A" />
    <Glow position={[-0.48, TOP + 0.31, -0.62]} size={0.22} color="#FFD49A" opacity={0.6} />
    <Glow position={[-0.53, 1.05, BACKW + 0.45]} size={0.5} color="#9CCBFF" opacity={0.25} />
  </group>
);
