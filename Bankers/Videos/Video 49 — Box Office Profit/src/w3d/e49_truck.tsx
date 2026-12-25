// @ts-nocheck
// ★ V49 builder E — THE OPEN BOX TRUCK, seen from its loading end. Own frame: the rear opening in the plane z = 0 facing +z, the body behind it (−z), y = 0 the bed,
//   clear opening 2.30 × 2.25 m, box 2.52 m wide, 6.2 m deep. Steel rear frame with clearance lamps and tape, plywood lining over steel posts, two E-track rails with
//   slots a side, oak floor boards, a white ribbed roof with an LED strip, the roll-up door parked on its curved tracks, bumper, tail lamps, flaps, twin tyres.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Batch, T, TN, S, Glo, canvasTex, cap, rnd, Halo, mUV, mat4, sm } from "./e49_kit";
export const TR = { hw: 1.15, H: 2.25, W: 2.52, L: 6.2, zDoor: -0.10 };

const tapeT = () => canvasTex("e49_reflt", 1024, 64, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#E8E9E6" : "#B3161B"; c.fillRect((w * i) / 8, 0, w / 8, h); } c.strokeStyle = "rgba(255,255,255,0.25)"; c.lineWidth = 1; for (let x = -64; x < w; x += 9) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + h, 0); c.moveTo(x, 0); c.lineTo(x + h, h); c.stroke(); } for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(30,30,34,${0.25 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 3 + 22 * rnd(i * 7), 1 + 3 * rnd(i)); } });
// a painted door leaf / side sheet with road film running down it
export const sheetT = (col, key) => canvasTex("e49_sheet_" + key, 1024, 1024, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); for (let i = 0; i < 170; i++) { const x = rnd(i * 3 + 1) * w, y = rnd(i * 5) * h * 0.7, l = 60 + 520 * rnd(i * 7), g = c.createLinearGradient(0, y, 0, y + l), d = rnd(i * 11) > 0.35; g.addColorStop(0, d ? "rgba(20,24,32,0)" : "rgba(255,255,255,0)"); g.addColorStop(0.4, d ? `rgba(20,24,32,${0.04 + 0.13 * rnd(i)})` : `rgba(230,238,248,${0.03 + 0.06 * rnd(i)})`); g.addColorStop(1, "rgba(20,24,32,0)"); c.fillStyle = g; c.fillRect(x, y, 2 + 13 * rnd(i * 13), l); } for (let i = 0; i < 90; i++) { c.strokeStyle = `rgba(236,240,246,${0.06 + 0.25 * rnd(i * 17)})`; c.lineWidth = 0.8 + 1.4 * rnd(i); const x = rnd(i * 19) * w, y = rnd(i * 23) * h, a = rnd(i * 29) * 6.28, l = 12 + 90 * Math.pow(rnd(i * 31), 2); c.beginPath(); c.moveTo(x, y); c.lineTo(x + l * Math.cos(a), y + l * Math.sin(a) * 0.5); c.stroke(); } });
const sheetM = (col, key, o = {}) => { const t = sheetT(col, key).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.42, 0.42); t.needsUpdate = true; return TN("rusty_painted_metal", 1.1, "#FFFFFF", { map: t, rough: o.rough ?? 0.62, metal: o.metal ?? 0.25, ns: 0.45, env: o.env ?? 0.9 }); };
const plateT = () => canvasTex("e49_plate", 512, 256, (c, w, h) => { c.fillStyle = "#EDEFF2"; c.beginPath(); c.roundRect(0, 0, w, h, 26); c.fill(); c.fillStyle = "#123A70"; c.fillRect(0, 0, w, 66); cap(c, "FREIGHT", w / 2, 50, 32, { color: "#FFFFFF", track: 0.1 }); cap(c, "DOCK C", w / 2, 196, 88, { color: "#123A70", track: 0.05 }); });
const cartonT = (k) => canvasTex("e49_carton" + k, 768, 768, (c, w, h) => { c.fillStyle = ["#A97C4C", "#B58A58", "#9C7144"][k]; c.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "70,44,20" : "240,214,170"},${0.05 + 0.08 * rnd(i * 3)})`; c.fillRect(rnd(i * 5 + k) * w, rnd(i * 7) * h, 10 + 60 * rnd(i * 9), 1 + rnd(i)); } c.fillStyle = "rgba(214,186,140,0.75)"; c.fillRect(0, h * 0.46, w, 62); cap(c, k === 1 ? "POPCORN BAGS" : k === 2 ? "PAPER CUPS" : "THEATER SUPPLY", w / 2, h * 0.32, 52, { color: "#33210F", maxW: w - 90 }); cap(c, "KEEP DRY", w / 2, h * 0.8, 60, { color: "#33210F", track: 0.06 }); });

let _M = null;
// polyester webbing, one repeat = 5 cm: diagonal weave, two stitch lines near the edges
const webT = () => canvasTex("e49_web", 256, 256, (c, w, h) => { c.fillStyle = "#C9C9C9"; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const k = ((x + y) / 8) % 8; c.fillStyle = k < 4 ? "#EDEDED" : "#B4B4B4"; c.fillRect(x, y, 8, 8); } });
const web = (col) => { const t = webT().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 40); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ color: col, map: t, bumpMap: t, bumpScale: 1.2, roughness: 0.82, envMapIntensity: 0.7 }); };
export const truckMats = () => (_M ??= {
  frame: sheetM("#C9D1DA", "frame", { rough: 0.55, metal: 0.4 }), side: sheetM("#DCE3EB", "side"), navy: sheetM("#173A6B", "navyside"),
  ply: T("grey_oak_veneer_01", 1.3, { color: "#FFE9C6", env: 0.9 }), boards: T("plank_flooring_04", 1.6, { color: "#B7A58F", env: 0.7 }), track: T("Metal009", 0.5, { color: "#C2CBD5", metal: 0.95, rough: 0.6, env: 1.2 }), steel: T("Metal009", 0.7, { color: "#8D98A5", metal: 0.9, rough: 0.7 }),
  slot: S("#0A0C10", 0.9), roof: TN("box_profile_metal_sheet", 1.4, "#E6ECF2", { rough: 0.7, ns: 0.8, env: 0.8 }), rubber: S("#121316", 0.94), led: Glo("#DCEBFF", 2.2), red: Glo("#FF2A1A", 1.5), amber: Glo("#FF9A2C", 1.3), white: Glo("#EAF2FF", 0.9), redD: S("#5E0C0E", 0.35),
  c0: new THREE.MeshStandardMaterial({ map: cartonT(0), roughness: 0.92 }), c1: new THREE.MeshStandardMaterial({ map: cartonT(1), roughness: 0.92 }), c2: new THREE.MeshStandardMaterial({ map: cartonT(2), roughness: 0.92 }),
  strapO: web("#E2661C"), strapB: web("#2360B4"), reflt: new THREE.MeshStandardMaterial({ map: tapeT(), roughness: 0.35, emissive: "#ffffff", emissiveMap: tapeT(), emissiveIntensity: 0.10 }), plate: new THREE.MeshStandardMaterial({ map: plateT(), roughness: 0.4, metalness: 0.2 }),
  pallet: T("rough_wood", 0.9, { color: "#B89468" }), wrap: new THREE.MeshStandardMaterial({ color: "#DDE9F5", roughness: 0.14, metalness: 0, transparent: true, opacity: 0.16, depthWrite: false, envMapIntensity: 1.6 }),
});
/** kind: 0 cartons on pallets, 1 mixed, 2 the receiving truck (clear floor, a roller track down the middle, cases strapped at the bulkhead) */
export const truckGroup = (kind = 0) => {
  const B = new Batch(), { hw, H, W, L } = TR, z1 = -L;
  // body shell
  for (const s of [-1, 1]) { B.box("side", [s * (W / 2 - 0.012), H / 2 + 0.05, z1 / 2 - 0.06], [0.024, H + 0.34, L - 0.12]); for (let i = 0; i < 15; i++) B.rbox("side", [s * (W / 2 + 0.006), H / 2 + 0.05, -0.32 - i * 0.415], [0.018, H + 0.26, 0.045], 0.006); B.box("frame", [s * (W / 2 + 0.008), -0.10, z1 / 2], [0.05, 0.12, L]); B.box("frame", [s * (W / 2 + 0.008), H + 0.24, z1 / 2], [0.05, 0.10, L]); }
  B.box("side", [0, H + 0.27, z1 / 2], [W, 0.03, L]);
  // rear frame
  for (const s of [-1, 1]) { B.rbox("frame", [s * (hw + 0.055), H / 2 + 0.06, -0.05], [0.11, H + 0.46, 0.11], 0.01); B.box("steel", [s * (hw + 0.002), H / 2, -0.115], [0.012, H, 0.05]); B.rbox("frame", [s * (hw + 0.055), 0.6, 0.012], [0.05, 0.10, 0.02], 0.004); }
  B.rbox("frame", [0, H + 0.145, -0.05], [W, 0.27, 0.11], 0.012); B.rbox("steel", [0, -0.055, -0.05], [W, 0.11, 0.13], 0.01);
  for (const x of [-1.12, -0.16, 0, 0.16, 1.12]) { B.rbox("redD", [x, H + 0.20, 0.012], [0.10, 0.045, 0.022], 0.008); B.rbox("red", [x, H + 0.20, 0.0235], [0.074, 0.026, 0.008], 0.003); }
  B.print("reflt", [0, -0.055, 0.0165], W - 0.1, 0.06); for (const s of [-1, 1]) B.print("reflt", [s * (hw + 0.055), 1.55, 0.0065], 0.075, 0.9, [0, 0, 0]);
  // bumper, lamps, plate, flaps, tyres
  B.rbox("steel", [0, -0.36, 0.03], [W - 0.06, 0.13, 0.09], 0.014); for (const s of [-1, 1]) { B.box("steel", [s * 0.7, -0.2, -0.04], [0.08, 0.24, 0.08]); B.rbox("rubber", [s * 0.98, -0.21, 0.0], [0.42, 0.15, 0.06], 0.02); B.rbox("red", [s * 1.08, -0.21, 0.032], [0.13, 0.10, 0.012], 0.01); B.rbox("amber", [s * 0.93, -0.21, 0.032], [0.11, 0.10, 0.012], 0.01); B.rbox("white", [s * 0.82, -0.21, 0.032], [0.07, 0.10, 0.012], 0.01); B.box("rubber", [s * 0.86, -0.78, -0.32], [0.62, 0.62, 0.012]); for (const x of [0.72, 1.0]) { B.cyl("rubber", [s * x, -0.62, -0.95], 0.47, 0.47, 0.25, [0, 0, Math.PI / 2], 36); B.cyl("steel", [s * (x + 0.02), -0.62, -0.95], 0.25, 0.25, 0.254, [0, 0, Math.PI / 2], 24); } }
  B.print("plate", [0, -0.21, 0.02], 0.31, 0.155); B.box("steel", [0, -0.21, 0.008], [0.33, 0.175, 0.012]);
  // inside: floor boards, plywood lining on posts, E-track, roof ribs, LED strip, bulkhead
  B.box("boards", [0, -0.012, z1 / 2 - 0.06], [hw * 2, 0.024, L - 0.12]); for (let i = 0; i < 4; i++) B.box("steel", [-0.84 + i * 0.56, 0.0015, z1 / 2 - 0.1], [0.02, 0.003, L - 0.2]);
  for (const s of [-1, 1]) {
    B.box("ply", [s * (hw + 0.028), H / 2 - 0.02, z1 / 2 - 0.1], [0.024, H, L - 0.2]); for (let i = 0; i < 6; i++) B.box("steel", [s * (hw + 0.012), H / 2 - 0.02, -0.75 - i * 1.0], [0.012, H, 0.05]); B.rbox("steel", [s * (hw + 0.004), 0.14, z1 / 2 - 0.1], [0.022, 0.26, L - 0.22], 0.004);
    for (const y of [0.72, 1.32]) { B.box("track", [s * (hw + 0.008), y, z1 / 2 - 0.12], [0.016, 0.115, L - 0.3]); for (let i = 0; i < 38; i++) { B.box("slot", [s * (hw - 0.0005), y, -0.32 - i * 0.152], [0.004, 0.062, 0.016]); B.box("slot", [s * (hw - 0.0005), y, -0.38 - i * 0.152], [0.004, 0.022, 0.04]); } }
  }
  B.box("roof", [0, H + 0.225, z1 / 2 - 0.06], [hw * 2 + 0.03, 0.012, L - 0.14]); for (let i = 0; i < 12; i++) B.box("frame", [0, H + 0.205, -0.42 - i * 0.5], [hw * 2, 0.03, 0.045]);
  B.rbox("frame", [-0.82, H + 0.172, z1 / 2 - 0.3], [0.075, 0.03, L - 1.1], 0.008); B.box("led", [-0.82, H + 0.1545, z1 / 2 - 0.3], [0.036, 0.005, L - 1.2]); B.box("roof", [0, H / 2, z1 + 0.05], [hw * 2, H + 0.1, 0.03]);
  // door tracks: up the posts and back under the roof
  for (const s of [-1, 1]) B.tube("track", [[s * (hw - 0.012), 0.02, TR.zDoor], [s * (hw - 0.012), H - 0.5, TR.zDoor], [s * (hw - 0.012), H - 0.14, TR.zDoor - 0.02], [s * (hw - 0.012), H + 0.03, TR.zDoor - 0.16], [s * (hw - 0.012), H + 0.075, TR.zDoor - 0.5], [s * (hw - 0.012), H + 0.075, TR.zDoor - 2.5]], 0.016, 60, 8);
  // cargo
  const strapX = (k, z, y) => { for (const s of [-1, 1]) B.box(k, [s * hw * 0.5, y, z + 0.004], [hw, 0.05, 0.005]); B.rbox("steel", [0.22, y, z + 0.016], [0.10, 0.07, 0.03], 0.006); };
  if (kind < 2) {
    for (const [px, pz, n, d] of kind === 0 ? [[-0.55, -1.15, 4, 0], [0.56, -1.3, 3, 1], [-0.55, -2.4, 5, 2], [0.56, -2.55, 4, 0]] : [[0.55, -1.2, 5, 1], [-0.56, -1.9, 3, 2], [0.55, -2.5, 4, 0], [-0.56, -3.1, 5, 1]]) {
      for (let i = 0; i < 5; i++) B.box("pallet", [px, 0.135, pz - 0.44 + i * 0.22], [1.0, 0.02, 0.10]); for (const x of [-0.45, 0, 0.45]) B.box("pallet", [px + x, 0.066, pz], [0.09, 0.115, 0.96]);
      for (let j = 0; j < n; j++) for (const x of [-0.25, 0.25]) for (const z of [-0.24, 0.24]) B.add("c" + ((d + j) % 3), new THREE.BoxGeometry(0.485, 0.365, 0.465), mat4([px + x + 0.006 * (rnd(j * 7 + x * 9) - 0.5), 0.329 + j * 0.368, pz + z], [0, 0.02 * (rnd(j * 5 + z * 7 + px) - 0.5), 0]), false);
      B.box("wrap", [px, 0.145 + n * 0.184, pz], [1.012, n * 0.369, 0.97]);
    }
    strapX(kind ? "strapB" : "strapO", kind ? -0.66 : -0.62, 0.95);
  } else {
    // the roller track lying on the floor (the case rolls on from the conveyor)
    for (const s of [-1, 1]) B.rbox("steel", [s * 0.20, 0.022, -2.6], [0.022, 0.044, 4.8], 0.004); for (let i = 0; i < 62; i++) B.cyl("track", [0, 0.034, -0.24 - i * 0.077], 0.016, 0.016, 0.38, [0, 0, Math.PI / 2], 12);
    for (let j = 0; j < 3; j++) for (const [x, k] of [[-0.86, 0], [0.86, 1]]) B.add("c" + ((j + k) % 3), new THREE.BoxGeometry(0.485, 0.365, 0.465), mat4([x, 0.185 + j * 0.368, -4.6]), false);
  }
  const g = B.group(truckMats()); return g;
};
export const Truck = ({ p, ry = 0, kind = 0 }) => { const g = useMemo(() => truckGroup(kind), [kind]); return <group position={p} rotation={[0, ry, 0]}><primitive object={g} />{[-1.12, -0.16, 0, 0.16, 1.12].map((x) => <Halo key={x} p={[x, TR.H + 0.20, 0.06]} s={0.34} color="#FF3A22" k={0.5} />)}{[-1.08, 1.08].map((x) => <Halo key={x} p={[x, -0.21, 0.07]} s={0.6} color="#FF3A22" k={0.45} />)}</group>; };

// ── the roll-up door: seven hinged leaves that ride the track. h = the height of its foot over the sill (0 = shut) ──────────────
const LEAF = 0.325, N = 7, R = 0.17;
const onTrack = (s) => { const yT = TR.H - 0.14; if (s <= yT) return [s, 0, 0]; const q = s - yT, A = (Math.PI / 2) * R; if (q < A) { const a = q / R; return [yT + R * Math.sin(a), -R * (1 - Math.cos(a)), a]; } return [yT + R, -R - (q - A), Math.PI / 2]; };
const leafG = () => { const B = new Batch(), w = TR.hw * 2 - 0.05; B.rbox("navy", [0, 0, 0], [w, LEAF - 0.006, 0.022], 0.004); for (const y of [-LEAF * 0.28, 0, LEAF * 0.28]) B.rbox("navy", [0, y, 0.012], [w - 0.05, 0.05, 0.012], 0.005); for (const x of [-0.95, -0.32, 0.32, 0.95]) { B.rbox("track", [x, LEAF / 2, -0.016], [0.07, 0.09, 0.008], 0.002); } B.box("rubber", [0, LEAF / 2, -0.0135], [w, 0.05, 0.004]); for (const s of [-1, 1]) B.cyl("rubber", [s * (w / 2 + 0.008), LEAF / 2 - 0.02, -0.01], 0.018, 0.018, 0.02, [0, 0, Math.PI / 2], 14); return B; };
const keepT = () => canvasTex("e49_keep", 1600, 400, (c, w, h) => { c.clearRect(0, 0, w, h); cap(c, "FREIGHT", w / 2, 320, 230, { color: "#DDE5EF", track: 0.05, maxW: w - 60 }); c.globalCompositeOperation = "destination-out"; for (let i = 0; i < 420; i++) { c.fillStyle = `rgba(0,0,0,${0.25 + 0.6 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 2 + 24 * rnd(i * 7), 1 + 3 * rnd(i * 9)); } });
export const RollDoor = ({ h }) => {
  const { leaf, foot, word } = useMemo(() => { const M = truckMats(); const l = leafG().group(M); const f = new Batch(), w = TR.hw * 2 - 0.05; f.rbox("rubber", [0, 0.012, 0], [w, 0.034, 0.03], 0.008); f.rbox("steel", [0, 0.075, 0.018], [0.34, 0.055, 0.014], 0.004); f.rbox("steel", [0, 0.075, 0.034], [0.12, 0.022, 0.03], 0.006); f.box("strapO", [0.42, -0.10, 0.024], [0.03, 0.26, 0.004]); f.box("strapO", [0.42, -0.205, 0.0285], [0.03, 0.05, 0.004]); f.rbox("steel", [0.42, 0.012, 0.0275], [0.045, 0.03, 0.006], 0.002); return { leaf: l, foot: f.group(M), word: new THREE.MeshStandardMaterial({ map: keepT(), transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }) }; }, []);
  const leaves = useMemo(() => Array.from({ length: N }, () => leaf.clone()), [leaf]);
  return <group position={[0, 0, TR.zDoor]}>
    {leaves.map((l, i) => { const s = h + 0.03 + LEAF * (i + 0.5), [y, z, a] = onTrack(s); return <group key={i} position={[0, y, z]} rotation={[-a, 0, 0]}><primitive object={l} />{i === 2 && <mesh position={[0.24, 0.0, 0.0215]} material={word} renderOrder={4}><planeGeometry args={[0.62, 0.155]} /></mesh>}</group>; })}
    <group position={[0, onTrack(h)[0], onTrack(h)[1]]} rotation={[-onTrack(h)[2], 0, 0]}><primitive object={foot} /></group>
  </group>;
};
