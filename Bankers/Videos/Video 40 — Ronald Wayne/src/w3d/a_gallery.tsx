// @ts-nocheck
// ★ V40 builder A — THE APPLE GALLERY (hook + line): a dark museum hall at night in the Bankers blues — a polished stone floor running into
//   the blue fog and, on stepped podiums down both sides of the aisle behind the counter, Apple's products in order, each under its own
//   museum spot (a soft beam, a pool of light on the podium top, a glow) with a small brass placard (plain type: NAME · YEAR):
//     APPLE I 1976 · APPLE II 1977 · MACINTOSH 1984 · iMAC 1998 · iPOD 2001 · iPHONE 2007 · iPAD 2010 · APPLE WATCH 2015
//   Plain shapes with their recognisable details at real size — NO Apple logo artwork anywhere; generic screen content only.
//   lit(i) 0..1: product i's spot comes on and it rises 6 cm into its light (the hook keys it to the year drum passing its year).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01, Glow, Sky } from "./kit";
import { BODY } from "./fonts3d";
import { Shade } from "./a_shade";

// ── shared bits ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const rbox = (w, h, d, r, seg = 3) => {   // a box with rounded vertical edges and bevelled faces (extruded rounded rect), centred
  const s = new THREE.Shape(), x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2, rr = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4);
  s.moveTo(x0 + rr, y0); s.lineTo(x1 - rr, y0); s.quadraticCurveTo(x1, y0, x1, y0 + rr); s.lineTo(x1, y1 - rr); s.quadraticCurveTo(x1, y1, x1 - rr, y1);
  s.lineTo(x0 + rr, y1); s.quadraticCurveTo(x0, y1, x0, y1 - rr); s.lineTo(x0, y0 + rr); s.quadraticCurveTo(x0, y0, x0 + rr, y0);
  const b = Math.min(rr * 0.5, d * 0.25);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b * 0.9, bevelSegments: seg, curveSegments: 8 });
  g.translate(0, 0, -(d - 2 * b) / 2); g.computeVertexNormals();
  return g;
};
const M = {};
const mat = (k, f) => M[k] ??= f();
const std = (color, rough = 0.5, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
const keysTex = (key, cols, rows, keyCol, gapCol, legend = false) => canvasTex(key, 1024, 512, (c, w, h) => {
  c.fillStyle = gapCol; c.fillRect(0, 0, w, h);
  const kw = w / cols, kh = h / rows;
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
    const off = (r % 2) * kw * 0.35, x = k * kw + off + kw * 0.08, y = r * kh + kh * 0.1;
    if (x + kw * 0.84 > w) continue;
    const big = r === rows - 1 && k > cols * 0.3 && k < cols * 0.7;
    if (r === rows - 1 && k > cols * 0.3 && k < cols * 0.7 && k !== Math.floor(cols * 0.3) + 1) continue;
    const ww = big ? kw * (cols * 0.4) : kw * 0.84;
    const g = c.createLinearGradient(0, y, 0, y + kh * 0.8); g.addColorStop(0, keyCol[0]); g.addColorStop(1, keyCol[1]);
    c.fillStyle = g; c.fillRect(x, y, ww, kh * 0.8);
    c.fillStyle = "rgba(255,255,255,0.12)"; c.fillRect(x, y, ww, 3);
    if (legend && !big) { c.fillStyle = "rgba(255,255,255,0.75)"; c.font = `700 ${Math.round(kh * 0.32)}px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("QWERTYUIOPASDFGHJKLZXCVBNM1234567890"[(r * cols + k) % 36], x + kw * 0.42, y + kh * 0.4); }
  }
});
// a generic app-icon grid screen (rounded squares in many colours, a dock row) — no logos, no real icons
const phoneScreen = (key, cols, rows, dock) => canvasTex(key, 512, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#1C3E7A"); g.addColorStop(1, "#0D1E3E"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const cw = w / cols, sz = cw * 0.62, pal = ["#4FB0F0", "#6CD46C", "#F2C14E", "#F07A5A", "#9C7CF0", "#E9EEF5", "#3CC4B4", "#F05A8C"];
  c.fillStyle = "rgba(255,255,255,0.8)"; c.fillRect(w * 0.08, h * 0.02, w * 0.12, h * 0.01); c.fillRect(w * 0.8, h * 0.02, w * 0.12, h * 0.01);
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
    const x = k * cw + (cw - sz) / 2, y = h * 0.07 + r * cw * 1.15, col = pal[(r * 3 + k * 5) % pal.length];
    c.fillStyle = col; c.beginPath(); c.roundRect ? c.roundRect(x, y, sz, sz, sz * 0.22) : c.rect(x, y, sz, sz); c.fill();
    c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(x + sz * 0.2, y + sz * 0.2, sz * 0.6, sz * 0.12);
  }
  if (dock) { c.fillStyle = "rgba(255,255,255,0.18)"; c.fillRect(0, h * 0.86, w, h * 0.14); for (let k = 0; k < cols; k++) { const x = k * cw + (cw - sz) / 2; c.fillStyle = pal[(k * 3 + 1) % pal.length]; c.beginPath(); c.roundRect ? c.roundRect(x, h * 0.88, sz, sz, sz * 0.22) : c.rect(x, h * 0.88, sz, sz); c.fill(); } }
});
const scr = (tex, k = 0.85) => new THREE.MeshStandardMaterial({ map: tex, color: "#FFFFFF", roughness: 0.15, metalness: 0.1, emissive: new THREE.Color("#FFFFFF"), emissiveMap: tex, emissiveIntensity: k });
const B = ({ s, p = [0, 0, 0], r = [0, 0, 0], m }) => <mesh position={p} rotation={r} material={m}><boxGeometry args={s} /></mesh>;

// ── 1976 APPLE I: the bare green board on brass standoffs (rows of black DIP chips, a gold edge, two big filter caps, a heat sink) and, in
//    front, its separate keyboard in a koa-wood frame ────────────────────────────────────────────────────────────────────────────
const boardTex = () => canvasTex("g_a1_board", 1024, 640, (c, w, h) => {
  c.fillStyle = "#1F6B3C"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(190,220,140,0.35)"; c.lineWidth = 2;
  for (let i = 0; i < 160; i++) { const x = rnd(i) * w, y = rnd(i + 1) * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd(i + 2) - 0.5) * 300, y); c.lineTo(x + (rnd(i + 2) - 0.5) * 300, y + (rnd(i + 3) - 0.5) * 200); c.stroke(); }
  c.fillStyle = "rgba(230,230,200,0.75)"; c.font = `700 22px ${BODY}`;
  for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) c.fillText(`${"ABCD"[r]}${k + 1}`, 70 + k * 100, 120 + r * 130);
});
const AppleI = () => {
  const m = {
    board: mat("a1b", () => std("#FFFFFF", 0.6, 0, { map: boardTex() })), chip: mat("chip", () => std("#141416", 0.4, 0.1)), pin: mat("pin", () => std("#C8C8C8", 0.3, 0.9)),
    koa: mat("koa", () => std("#8A5530", 0.45, 0)), keys: mat("a1k", () => std("#FFFFFF", 0.55, 0, { map: keysTex("g_a1_keys", 14, 5, ["#2A2A2E", "#121214"], "#5B3A22", true) })),
    cap: mat("capB", () => std("#2C4FA0", 0.35, 0.2)), sink: mat("sink", () => std("#9AA3AE", 0.35, 0.8)), brass: mat("brassG", () => std("#C9A24E", 0.28, 0.9)),
  };
  const chips = useMemo(() => { const o = []; for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) o.push([-0.16 + k * 0.04, -0.07 + r * 0.05, k % 3 === 0 ? 0.034 : 0.022]); return o; }, []);
  return (
    <group>
      {[[-0.17, -0.11], [0.17, -0.11], [-0.17, 0.11], [0.17, 0.11]].map(([x, z], i) => <B key={i} s={[0.012, 0.03, 0.012]} p={[x, 0.015, z]} m={m.brass} />)}
      <B s={[0.38, 0.0025, 0.25]} p={[0, 0.031, -0.01]} m={m.board} />
      {chips.map(([x, z, l], i) => <B key={i} s={[0.012, 0.006, l]} p={[x, 0.0355, z]} m={m.chip} />)}
      <mesh position={[0.15, 0.06, -0.09]} material={m.cap}><cylinderGeometry args={[0.022, 0.022, 0.055, 18]} /></mesh>
      <mesh position={[0.1, 0.05, -0.09]} material={m.cap}><cylinderGeometry args={[0.016, 0.016, 0.035, 18]} /></mesh>
      <B s={[0.05, 0.03, 0.045]} p={[-0.13, 0.048, -0.085]} m={m.sink} />
      <B s={[0.12, 0.008, 0.012]} p={[0.05, 0.036, 0.11]} m={m.pin} />
      <group position={[0, 0, 0.24]} rotation-x={0.06}>
        <B s={[0.33, 0.04, 0.13]} p={[0, 0.02, 0]} m={m.koa} />
        <B s={[0.3, 0.006, 0.1]} p={[0, 0.043, 0]} m={m.keys} />
      </group>
    </group>
  );
};
// ── 1977 APPLE II: the beige wedge case with its built-in brown keyboard, the lid with its vent slots, the reset key ────────────────
const ventTex = (key, col) => canvasTex(key, 512, 512, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(0,0,0,0.55)"; for (let i = 0; i < 9; i++) c.fillRect(w * 0.3, h * 0.08 + i * h * 0.03, w * 0.4, h * 0.012); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${rnd(i) * 0.05})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); } });
const AppleII = () => {
  const m = { beige: mat("beigeII", () => std("#D8C8A2", 0.55, 0, { map: ventTex("g_a2_vent", "#DCCDA8") })), beige2: mat("beige2", () => std("#CDBC94", 0.6, 0)),
    keys: mat("a2k", () => std("#FFFFFF", 0.55, 0, { map: keysTex("g_a2_keys", 13, 4, ["#5A3E2A", "#3E2A1C"], "#2A1E14", true) })), dark: mat("dk", () => std("#1A1A1C", 0.6, 0)) };
  return (
    <group>
      <mesh geometry={useMemo(() => rbox(0.38, 0.08, 0.44, 0.012), [])} rotation-x={-Math.PI / 2} position={[0, 0.04, 0]} material={m.beige2} />
      {/* the lid (top rear) and the sloped keyboard deck at the front */}
      <B s={[0.37, 0.03, 0.25]} p={[0, 0.093, -0.09]} m={m.beige} />
      <group position={[0, 0.088, 0.12]} rotation-x={0.16}>
        <B s={[0.37, 0.022, 0.2]} p={[0, 0, 0]} m={m.beige2} />
        <B s={[0.31, 0.006, 0.12]} p={[0, 0.013, 0.005]} m={m.keys} />
      </group>
      <B s={[0.37, 0.01, 0.006]} p={[0, 0.012, 0.222]} m={m.dark} />
    </group>
  );
};
// ── 1984 MACINTOSH 128K: the beige all-in-one (tall, slightly tapered), its small screen (a generic grey desktop with a window), the floppy
//    slot under it, the chin's vents, and the keyboard in front ─────────────────────────────────────────────────────────────────────────
const macScreen = () => canvasTex("g_mac_scr", 512, 384, (c, w, h) => {
  c.fillStyle = "#C9CCD0"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) for (let x = (y / 2) % 2; x < w; x += 2) { c.fillStyle = "rgba(0,0,0,0.12)"; c.fillRect(x, y, 1, 1); }
  c.fillStyle = "#F4F4F4"; c.fillRect(0, 0, w, 22); c.fillStyle = "#111"; c.fillRect(0, 22, w, 2);
  c.fillStyle = "#111"; c.font = `700 15px ${BODY}`; ["File", "Edit", "View", "Special"].forEach((t, i) => c.fillText(t, 40 + i * 70, 16));
  c.fillStyle = "#FFFFFF"; c.fillRect(90, 80, 300, 200); c.strokeStyle = "#111"; c.lineWidth = 2; c.strokeRect(90, 80, 300, 200);
  c.fillStyle = "#111"; c.fillRect(90, 80, 300, 24); c.fillStyle = "#FFF"; c.fillText("Disk", 220, 98);
  for (let i = 0; i < 4; i++) { c.strokeStyle = "#111"; c.strokeRect(120 + i * 65, 130, 36, 30); }
});
const Mac = () => {
  const m = { beige: mat("beigeM", () => std("#D9CDAE", 0.5, 0)), screen: mat("macS", () => scr(macScreen(), 0.6)), dark: mat("dk", () => std("#1A1A1C", 0.6, 0)), bez: mat("macB", () => std("#C8BC9C", 0.5, 0)),
    keys: mat("mk", () => std("#FFFFFF", 0.55, 0, { map: keysTex("g_mac_keys", 13, 4, ["#DED3B6", "#C2B693"], "#8C826A", true) })) };
  return (
    <group>
      <mesh geometry={useMemo(() => rbox(0.246, 0.345, 0.276, 0.018), [])} position={[0, 0.1725, 0]} material={m.beige} />
      <B s={[0.2, 0.17, 0.01]} p={[0, 0.23, 0.137]} m={m.bez} />
      <B s={[0.17, 0.13, 0.004]} p={[0, 0.232, 0.1435]} m={m.screen} />
      <B s={[0.06, 0.006, 0.006]} p={[0.05, 0.1, 0.139]} m={m.dark} />
      {[0, 1, 2, 3].map((i) => <B key={i} s={[0.16, 0.003, 0.004]} p={[0, 0.03 + i * 0.01, 0.1395]} m={m.dark} />)}
      <B s={[0.12, 0.01, 0.012]} p={[0, 0.005, 0.12]} m={m.bez} />
      <group position={[0, 0, 0.28]} rotation-x={0.05}><B s={[0.33, 0.025, 0.14]} p={[0, 0.0125, 0]} m={m.beige} /><B s={[0.3, 0.005, 0.11]} p={[0, 0.0275, 0]} m={m.keys} /></group>
    </group>
  );
};
// ── 1998 iMAC G3: the Bondi-blue translucent body (a rounded front with the ice-white bezel round the 15-inch screen, a bulbous back), the
//    carry handle on top, the speaker grilles ───────────────────────────────────────────────────────────────────────────────────────
const imacScreen = () => canvasTex("g_imac_scr", 512, 400, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2F7FD0"); g.addColorStop(1, "#174C92"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#EDEDED"; c.fillRect(0, 0, w, 20);
  for (let i = 0; i < 5; i++) { c.fillStyle = "rgba(255,255,255,0.85)"; c.fillRect(w - 70, 50 + i * 60, 40, 32); }
  c.fillStyle = "rgba(255,255,255,0.9)"; c.fillRect(60, 90, 260, 180); c.fillStyle = "#3A6FB0"; c.fillRect(60, 90, 260, 18);
});
const IMac = () => {
  const m = { bondi: mat("bondi", () => std("#1E9AC0", 0.12, 0.05, { emissive: new THREE.Color("#0E6E92"), emissiveIntensity: 0.35, envMapIntensity: 1.4 })),
    ice: mat("ice", () => std("#E6EEF2", 0.2, 0.0, { envMapIntensity: 1.2 })), screen: mat("imS", () => scr(imacScreen(), 0.7)), dark: mat("dk", () => std("#1A1A1C", 0.6, 0)) };
  return (
    <group>
      <mesh geometry={useMemo(() => rbox(0.38, 0.36, 0.2, 0.06, 4), [])} position={[0, 0.2, 0.06]} material={m.ice} />
      <mesh position={[0, 0.2, -0.07]} scale={[0.19, 0.17, 0.2]} material={m.bondi}><sphereGeometry args={[1, 36, 24]} /></mesh>
      <mesh position={[0, 0.39, -0.05]} rotation-z={Math.PI / 2} material={m.bondi}><torusGeometry args={[0.05, 0.012, 10, 24, Math.PI]} /></mesh>
      <B s={[0.29, 0.22, 0.006]} p={[0, 0.225, 0.158]} m={m.dark} />
      <B s={[0.27, 0.2, 0.004]} p={[0, 0.226, 0.1625]} m={m.screen} />
      <B s={[0.38, 0.05, 0.16]} p={[0, 0.03, 0.06]} m={m.bondi} />
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.12, 0.075, 0.161]} rotation-x={Math.PI / 2} material={m.dark}><cylinderGeometry args={[0.018, 0.018, 0.003, 20]} /></mesh>)}
    </group>
  );
};
// ── 2001 iPOD: the white face, the grey-green screen with a menu list, the click wheel and its centre button, the mirror back; on a clear stand
const ipodScreen = () => canvasTex("g_ipod_scr", 256, 200, (c, w, h) => {
  c.fillStyle = "#AFC1B4"; c.fillRect(0, 0, w, h); c.fillStyle = "#1E2A22"; c.font = `700 20px ${BODY}`;
  ["Playlists", "Artists", "Songs", "Settings"].forEach((t, i) => { if (i === 0) { c.fillRect(0, 34, w, 30); c.fillStyle = "#AFC1B4"; } c.fillText(t, 14, 56 + i * 36); c.fillStyle = "#1E2A22"; });
  c.fillRect(0, 22, w, 2);
});
const IPod = () => {
  const m = { white: mat("wht", () => std("#F2F3F4", 0.25, 0.0, { envMapIntensity: 1.2 })), chrome: mat("chr", () => std("#D6DADF", 0.12, 1.0)), screen: mat("ipS", () => scr(ipodScreen(), 0.5)),
    wheel: mat("whl", () => std("#E2E4E6", 0.35, 0)), stand: mat("acr", () => std("#9FB8D8", 0.05, 0.1, { transparent: true, opacity: 0.35 })) };
  return (
    <group><Easel h={0.102} w={0.062} /><group position={[0, 0.006, 0]} rotation-x={-0.22}>
      <mesh geometry={useMemo(() => rbox(0.062, 0.102, 0.02, 0.008), [])} position={[0, 0.056, 0]} material={m.white} />
      <B s={[0.058, 0.098, 0.006]} p={[0, 0.056, -0.008]} m={m.chrome} />
      <B s={[0.045, 0.034, 0.002]} p={[0, 0.082, 0.0105]} m={m.screen} />
      <mesh position={[0, 0.036, 0.0102]} rotation-x={Math.PI / 2} material={m.wheel}><cylinderGeometry args={[0.019, 0.019, 0.0015, 32]} /></mesh>
      <mesh position={[0, 0.036, 0.0112]} rotation-x={Math.PI / 2} material={m.white}><cylinderGeometry args={[0.0075, 0.0075, 0.0015, 24]} /></mesh>
    </group></group>
  );
};
// ── 2007 iPHONE / 2010 iPAD: a black glass face with the lit icon grid, the round home button, an aluminium back, on a tilted stand ────
const Slab = ({ w, h, d, scrW, scrH, scrY, tex, btnY, btnR, back }) => {
  const m = { glass: mat("glassBk", () => std("#08090C", 0.08, 0.3, { envMapIntensity: 1.4 })), alu: mat("alu" + back, () => std(back, 0.32, 0.9)),
    screen: mat("s_" + tex.uuid, () => scr(tex, 0.95)), btn: mat("btn", () => std("#1A1C20", 0.3, 0.3)), ring: mat("chr", () => std("#D6DADF", 0.12, 1.0)) };
  return (
    <group>
      <mesh geometry={useMemo(() => rbox(w, h, d, w * 0.14), [w, h, d])} position={[0, h / 2, 0]} material={m.alu} />
      <B s={[w * 0.96, h * 0.975, 0.0012]} p={[0, h / 2, d / 2 + 0.0004]} m={m.glass} />
      <B s={[scrW, scrH, 0.0008]} p={[0, scrY, d / 2 + 0.0013]} m={m.screen} />
      <mesh position={[0, btnY, d / 2 + 0.0012]} rotation-x={Math.PI / 2} material={m.btn}><cylinderGeometry args={[btnR, btnR, 0.0008, 24]} /></mesh>
    </group>
  );
};
const Easel = ({ h, w }) => { const m = mat("stnd", () => std("#20262F", 0.4, 0.3)); return <group><B s={[w * 0.5, 0.006, h * 0.45]} p={[0, 0.003, -h * 0.12]} m={m} /><group position={[0, 0, -0.012]} rotation-x={-0.22}><B s={[w * 0.3, h * 0.7, 0.006]} p={[0, h * 0.35, -0.012]} m={m} /></group></group>; };
const IPhone = () => <group><Easel h={0.115} w={0.061} /><group position={[0, 0.006, 0]} rotation-x={-0.22}><Slab w={0.061} h={0.115} d={0.0116} scrW={0.05} scrH={0.075} scrY={0.0595} tex={phoneScreen("g_iph_scr", 4, 4, true)} btnY={0.0105} btnR={0.0055} back="#B9BEC4" /></group></group>;
const IPad = () => <group><Easel h={0.243} w={0.19} /><group position={[0, 0.006, 0]} rotation-x={-0.22}><Slab w={0.19} h={0.243} d={0.0134} scrW={0.148} scrH={0.198} scrY={0.1215} tex={phoneScreen("g_ipad_scr", 5, 5, true)} btnY={0.0105} btnR={0.0055} back="#B9BEC4" /></group></group>;
// ── 2015 APPLE WATCH: the rounded-square case with its dark screen (a lit watch face), the crown and side button, the sport band, on a stand
const watchFace = () => canvasTex("g_watch", 256, 300, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h); c.strokeStyle = "#E9EEF5"; c.lineWidth = 3;
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.beginPath(); c.moveTo(w / 2 + Math.sin(a) * 90, h / 2 - Math.cos(a) * 90); c.lineTo(w / 2 + Math.sin(a) * 110, h / 2 - Math.cos(a) * 110); c.stroke(); }
  c.lineWidth = 6; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + 50, h / 2 - 40); c.stroke(); c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 - 10, h / 2 - 80); c.stroke();
  c.strokeStyle = "#F2A23C"; c.lineWidth = 2; c.beginPath(); c.moveTo(w / 2, h / 2 + 20); c.lineTo(w / 2, h / 2 - 100); c.stroke();
});
const Watch = () => {
  const m = { case: mat("wcase", () => std("#C9CED4", 0.18, 1.0)), face: mat("wface", () => scr(watchFace(), 0.9)), band: mat("wband", () => std("#E9ECEF", 0.6, 0)), crown: mat("wcr", () => std("#B0B6BD", 0.2, 1.0)),
    stand: mat("wst", () => std("#2A2F38", 0.6, 0)) };
  return (
    <group>
      <mesh position={[0, 0.05, -0.01]} rotation-x={Math.PI / 2} material={m.stand}><cylinderGeometry args={[0.035, 0.04, 0.1, 24]} /></mesh>
      <mesh position={[0, 0.05, 0.0]} material={m.band}><torusGeometry args={[0.036, 0.009, 10, 30]} /></mesh>
      <group position={[0, 0.05, 0.047]}>
        <mesh geometry={useMemo(() => rbox(0.034, 0.042, 0.0105, 0.009), [])} material={m.case} />
        <B s={[0.029, 0.036, 0.001]} p={[0, 0, 0.0056]} m={m.face} />
        <mesh position={[0.0185, 0.006, 0]} rotation-z={Math.PI / 2} material={m.crown}><cylinderGeometry args={[0.0035, 0.0035, 0.004, 16]} /></mesh>
      </group>
    </group>
  );
};

// ── the podium, its placard, its museum spot ───────────────────────────────────────────────────────────────────────────────────
const placardTex = (name, year) => canvasTex("g_plac_" + name, 1024, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#D8B66C"); g.addColorStop(1, "#A07834"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(60,40,10,0.55)"; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
  c.fillStyle = "#24180A"; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = `700 92px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = "8px"; c.fillText(name, w / 2, h * 0.4);
  c.font = `700 64px ${BODY}`; c.fillText(year, w / 2, h * 0.78); if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const beamTex = () => canvasTex("g_beam", 64, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.25, "rgba(255,255,255,0.5)"); g.addColorStop(1, "rgba(255,255,255,0.9)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const s = c.createLinearGradient(0, 0, w, 0); s.addColorStop(0, "rgba(0,0,0,1)"); s.addColorStop(0.5, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(0,0,0,1)");
  c.globalCompositeOperation = "destination-out"; c.fillStyle = s; c.fillRect(0, 0, w, h); c.globalCompositeOperation = "source-over";
});
const poolTex = () => canvasTex("g_pool", 128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.6, "rgba(255,255,255,0.35)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const podMats = () => mat("pod", () => ({
  body: std("#1A2232", 0.42, 0.15, { envMapIntensity: 0.8 }), top: std("#232D40", 0.3, 0.2), trim: std("#C9A24E", 0.26, 0.92),
  beam: new THREE.MeshBasicMaterial({ map: beamTex(), color: "#9EC4F4", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: true }),
}));
export const PRODUCTS = [
  { name: "APPLE I", year: 1976, C: AppleI, p: [-1.2, 0, -2.7], h: 0.92, w: 0.5 },
  { name: "APPLE II", year: 1977, C: AppleII, p: [1.25, 0, -3.5], h: 0.95, w: 0.5 },
  { name: "MACINTOSH", year: 1984, C: Mac, p: [-1.4, 0, -4.6], h: 0.9, w: 0.46 },
  { name: "iMAC", year: 1998, C: IMac, p: [1.45, 0, -5.5], h: 0.95, w: 0.5 },
  { name: "iPOD", year: 2001, C: IPod, p: [-1.55, 0, -6.6], h: 1.15, w: 0.3 },
  { name: "iPHONE", year: 2007, C: IPhone, p: [1.6, 0, -7.5], h: 1.15, w: 0.3 },
  { name: "iPAD", year: 2010, C: IPad, p: [-1.7, 0, -8.6], h: 1.05, w: 0.4 },
  { name: "APPLE WATCH", year: 2015, C: Watch, p: [1.75, 0, -9.5], h: 1.15, w: 0.3 },
];
const Podium = ({ P, lit, idx }) => {
  const m = podMats();
  const pool = useMemo(() => new THREE.MeshBasicMaterial({ map: poolTex(), color: "#BFD8FA", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), []);
  const beam = useMemo(() => m.beam.clone(), []);
  const plac = useMemo(() => new THREE.MeshStandardMaterial({ map: placardTex(P.name, String(P.year)), roughness: 0.3, metalness: 0.7 }), []);
  const emi = useMemo(() => new Set(), []);
  pool.opacity = 0.55 * lit; beam.opacity = 0.22 * lit;
  const ry = P.p[0] < 0 ? 0.42 : -0.42;   // each podium turned toward the aisle
  const rise = 0.06 * lit;
  return (
    <group position={P.p} rotation-y={ry}>
      <B s={[P.w + 0.08, 0.06, P.w + 0.08]} p={[0, 0.03, 0]} m={m.body} />
      <B s={[P.w, P.h - 0.06, P.w]} p={[0, 0.06 + (P.h - 0.06) / 2 - 0.005, 0]} m={m.body} />
      <B s={[P.w + 0.02, 0.018, P.w + 0.02]} p={[0, P.h + 0.004, 0]} m={m.top} />
      <B s={[P.w + 0.024, 0.008, P.w + 0.024]} p={[0, P.h - 0.01, 0]} m={m.trim} />
      <group position={[0, P.h - 0.14, P.w / 2 + 0.016]} rotation-x={-0.35}><mesh material={plac}><boxGeometry args={[Math.min(0.26, P.w * 0.7), 0.065, 0.006]} /></mesh></group>
      <mesh position={[0, P.h + 0.0145, 0]} rotation-x={-Math.PI / 2} material={pool} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[P.w * 1.1, P.w * 1.1]} /></mesh>
      <group position={[0, P.h + 0.013 + rise * 0 + 0.0, 0]}><group position={[0, rise * 0.0, 0]}><P.C /></group></group>
      <mesh position={[0, P.h + 1.15, 0]} material={beam} renderOrder={6} userData={{ noShadow: true }}><cylinderGeometry args={[0.05, P.w * 0.55, 2.3, 24, 1, true]} /></mesh>
      {lit > 0.01 && <Glow position={[0, P.h + 0.25, 0.05]} size={0.9} color="#9CC2F5" opacity={0.28 * lit} />}
    </group>
  );
};
// ── the hall: the polished stone floor into the fog, the sky, and faint far columns ────────────────────────────────────────────────
const floorTex = () => canvasTex("g_floor", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#15223A"; c.fillRect(0, 0, w, h);
  for (let t = 0; t < 4; t++) { c.fillStyle = `rgba(${rnd(t) < 0.5 ? "0,0,0" : "60,80,110"},${0.02 + rnd(t + 3) * 0.03})`; c.fillRect((t % 2) * w / 2, Math.floor(t / 2) * h / 2, w / 2, h / 2); }
  for (let i = 0; i < 60000; i++) { const k = rnd(i * 2.1); c.fillStyle = k < 0.6 ? `rgba(0,0,0,${0.12 + rnd(i + 1) * 0.18})` : `rgba(150,170,200,${0.025 + rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 5) * w, rnd(i + 7) * h, 1, 1); }
  c.fillStyle = "rgba(0,4,12,0.55)"; c.fillRect(0, 0, w, 2); c.fillRect(0, h / 2 - 1, w, 2); c.fillRect(0, 0, 2, h); c.fillRect(w / 2 - 1, 0, 2, h);
});
export const Hall = () => {
  const floor = useMemo(() => { const t = floorTex().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(100, 100); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.3, metalness: 0.08, envMapIntensity: 0.18 }); }, []);
  return (
    <group>
      <Sky />
      <mesh rotation-x={-Math.PI / 2} material={floor} receiveShadow><planeGeometry args={[240, 240]} /></mesh>
    </group>
  );
};
/** the products on their podiums; lit = (i) => 0..1 */
export const Gallery = ({ lit }) => {
  const shade = useMemo(() => { const s = new Shade(); for (const P of PRODUCTS) s.floor("rect", [P.p[0], 0.0009, P.p[2]], P.w + 0.3, P.w + 0.3, P.p[0] < 0 ? 0.42 : -0.42, 0.55); return s.meshes(); }, []);
  return (
    <group>
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      {PRODUCTS.map((P, i) => <Podium key={i} P={P} idx={i} lit={clamp01(lit(i))} />)}
    </group>
  );
};
