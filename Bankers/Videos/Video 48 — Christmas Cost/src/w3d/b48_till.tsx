// @ts-nocheck
// ★ V48 builder B — THE TILL LANE: a checkout counter with a running rubber belt, steel side rails, a scanner (flat glass + upright tower), the
//   customer's screen, a card reader on its stand and two receipt printers side by side. The two receipts print on ONE scale (b48_lay UNIT =
//   mm of paper per percent, marked by the same tick rule on both edges): CHRISTMAS +9.1% and ALL PRICES +3.7%, NOV 2025 TO NOV 2026.
//   Local metres (the store's frame): the lane runs along x, the customer (camera) on +z.
import React from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { bevelBox } from "./mx";
import { T, TN, S, once, merge, at, lathe, fit, flake, fir, garland, Bow, velvet, curveTube, CAP, FIG } from "./b48_kit";
import { boxG, planeG, mergeBoxes, Blob } from "./req_kit";
import { Basket } from "./b48_basket";
import { TB, BT, PX, PITCH, PTOP, PZ, UNIT, PW, L91, L37, basketX, feeds } from "./b48_lay";

const X0 = -2.6, X1 = 2.0, BX0 = -2.4, BX1 = 0.17;        // counter ends, belt ends
const steel = (o = {}) => TN("Metal009", 0.35, "#C2CBD6", { metal: 0.95, rough: 0.55, env: 1.1, ns: 0.6, ...o });
const dark = () => TN("brown_leather", 0.09, "#262B34", { rough: 0.75, ns: 0.45 });       // textured ABS plastic
const M = (g, m, p, r, s) => <mesh geometry={g} material={m} position={p} rotation={r} scale={s} />;

// ── the belt: fine-ribbed black rubber with scuffs and one vulcanised splice, moving with the basket ──────────────────────────
const beltTex = () => canvasTex("b48belt", 2048, 768, (c, w, h) => {
  c.fillStyle = "#24272D"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 8) { c.fillStyle = "rgba(255,255,255,0.045)"; c.fillRect(x, 0, 3, h); c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(x + 5, 0, 2, h); }
  for (let i = 0; i < 900; i++) { c.strokeStyle = `rgba(200,208,220,${0.03 + 0.09 * rnd(i)})`; c.lineWidth = 0.6 + 2 * rnd(i * 3); const x = rnd(i * 5) * w, y = rnd(i * 7) * h, l = 10 + 90 * rnd(i * 9); c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y + (rnd(i * 11) - 0.5) * 16); c.stroke(); }
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(0,0,0,${0.1 + 0.1 * rnd(i)})`; c.beginPath(); c.ellipse(rnd(i * 5) * w, rnd(i * 7) * h, 20 + 80 * rnd(i * 9), 10 + 30 * rnd(i), 0, 0, 7); c.fill(); }
  c.save(); c.translate(w * 0.5, 0); c.transform(1, 0, 0.28, 1, 0, 0); c.fillStyle = "#3A3F48"; c.fillRect(0, 0, 26, h); c.fillStyle = "rgba(0,0,0,0.6)"; c.fillRect(-4, 0, 4, h); c.fillRect(26, 0, 4, h); c.restore();
});
const Belt = ({ f }) => {
  const L = BX1 - BX0, m = once("beltM", () => { const t = beltTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(L / 1.25, 1); return new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 0.6, roughness: 0.62, metalness: 0.05 }); });
  m.map.offset.x = -((basketX(f) - basketX(0)) / 1.25) % 1;
  return (
    <group>
      <mesh position={[(BX0 + BX1) / 2, BT, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={once("beltG", () => new THREE.PlaneGeometry(L, 0.47))} material={m} />
      {M(once("roll", () => { const g = new THREE.CylinderGeometry(0.02, 0.02, 0.47, 28); g.rotateX(Math.PI / 2); return g; }), S("#24272D", 0.6), [BX1, BT - 0.02, 0])}
    </group>
  );
};

// ── the counter ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const Counter = () => {
  const W = X1 - X0, xc = (X0 + X1) / 2, oak = T("wood_floor", 0.9, { color: "#D9BE98", rough: 0.85 }), lam = T("granite_tile", 1.4, { color: "#8FA0BA", rough: 0.8, ns: 0.3 });
  const xr = BX1 + 0.022;
  return (
    <group>
      {M(boxG(W, 0.68, 0.5), T("white_planks_clean", 0.8, { color: "#1F4F93", rough: 0.9 }), [xc, 0.44, -0.02])}
      {M(boxG(W, 0.1, 0.44), S("#12161D", 0.8), [xc, 0.05, -0.04])}
      <mesh geometry={once("slats", () => mergeBoxes(Array.from({ length: Math.floor(W / 0.07) }, (_, i) => [X0 + 0.035 + i * 0.07, 0.43, 0.243, 0.058, 0.6, 0.022])))} material={oak} />
      {M(bevelBox(W, 0.05, 0.03, 0.008, 3), steel(), [xc, 0.22, 0.272])}
      {/* the deck: steel rails beside the belt, granite-look laminate past the scanner */}
      {M(bevelBox(BX1 - X0, 0.05, 0.062, 0.008, 3), steel(), [(BX1 + X0) / 2, BT - 0.028, 0.268])}{M(bevelBox(BX1 - X0, 0.05, 0.062, 0.008, 3), steel(), [(BX1 + X0) / 2, BT - 0.028, -0.268])}
      {M(boxG(BX1 - X0 - 0.03, 0.04, 0.47), S("#15181E", 0.8), [(BX1 + X0) / 2 - 0.015, BT - 0.045, 0])}
      {M(boxG(X1 - xr, 0.045, 0.6), lam, [(X1 + xr) / 2, BT - 0.0255, 0])}
      {M(bevelBox(X1 - xr, 0.05, 0.016, 0.005, 2), steel(), [(X1 + xr) / 2, BT - 0.022, 0.308])}
      <primitive object={garland("till", Array.from({ length: 6 }, (_, i) => { const a = X0 + 0.15 + i * 0.8; return [[a, 0.795, 0.325], [a + 0.2, 0.735, 0.335], [a + 0.4, 0.712, 0.338], [a + 0.6, 0.735, 0.335], [a + 0.8, 0.795, 0.325]]; }), { R: 0.042, dens: 230, s: 1.05, bulbEvery: 0.13, bulbR: 0.0075 })} />
      {Array.from({ length: 5 }, (_, i) => <Bow key={i} p={[X0 + 0.95 + i * 0.8, 0.79, 0.372]} s={0.62} />)}
    </group>
  );
};
const Scanner = () => {
  const x = 0.2, gl = once("sgl", () => new THREE.MeshPhysicalMaterial({ color: "#0A0D12", roughness: 0.06, clearcoat: 1, envMapIntensity: 1.6 })), red = once("slas", () => new THREE.MeshStandardMaterial({ color: "#3A0508", emissive: "#FF2418", emissiveIntensity: 1.6 }));
  return (
    <group>
      {M(bevelBox(0.216, 0.012, 0.4, 0.004, 3), steel(), [x, BT + 0.004, 0.02])}{M(boxG(0.14, 0.003, 0.15), gl, [x, BT + 0.0115, 0.04])}
      {[0, 1, 2].map((i) => <mesh key={i} geometry={boxG(0.12, 0.0008, 0.0014)} material={red} position={[x, BT + 0.0142, 0.04]} rotation={[0, (i * Math.PI) / 3 + 0.2, 0]} />)}
      {M(bevelBox(0.216, 0.19, 0.07, 0.012, 4), steel(), [x, BT + 0.1, -0.235])}{M(bevelBox(0.16, 0.12, 0.006, 0.004, 3), gl, [x, BT + 0.108, -0.198])}
      {[0, 1].map((i) => <mesh key={i} geometry={boxG(0.13, 0.0014, 0.0008)} material={red} position={[x, BT + 0.108, -0.1935]} rotation={[0, 0, i ? 0.5 : -0.5]} />)}
      {/* the customer's screen on its post */}
      {M(once("post", () => new THREE.CylinderGeometry(0.014, 0.014, 0.36, 24)), steel(), [x - 0.02, BT + 0.17, -0.33])}
      <group position={[x - 0.02, BT + 0.42, -0.31]} rotation={[-0.08, 0, 0]}>
        {M(bevelBox(0.31, 0.2, 0.024, 0.008, 4), dark())}
        <mesh position={[0, 0, 0.0135]} geometry={once("csG", () => new THREE.PlaneGeometry(0.288, 0.176))} material={once("csM", () => new THREE.MeshBasicMaterial({ map: canvasTex("b48cust", 2048, 1252, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0E3A79"); g.addColorStop(1, "#0A2752"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#005DC8"; c.fillRect(0, 0, w, 210); fit(c, "WELCOME", 90, 150, 130, 900, { color: "#FFFFFF", align: "left" }); fit(c, "LANE OPEN", w - 90, 142, 96, 700, { color: "#CFE0FA", align: "right" }); flake(c, 260, 720, 170, "#B3CEEF"); fit(c, "HAPPY", 520, 680, 270, 1360, { color: "#FFFFFF", align: "left" }); fit(c, "HOLIDAYS", 520, 960, 270, 1360, { color: "#FFFFFF", align: "left" }); fit(c, "PLEASE PLACE ITEMS ON THE BELT", w / 2, 1160, 90, w * 0.88, { color: "#B3CEEF", w: 600 }); }), color: "#D5DCE6" }))} />
      </group>
    </group>
  );
};
const CardReader = () => {
  const x = 0.35, pad = once("padT", () => canvasTex("b48pad", 1024, 1500, (c, w, h) => {
    c.fillStyle = "#1C2129"; c.fillRect(0, 0, w, h); c.fillStyle = "#DCE9F8"; c.beginPath(); c.roundRect(80, 90, w - 160, 480, 26); c.fill();
    fit(c, "INSERT", w / 2, 300, 200, 760, { color: "#0E3A79" }); fit(c, "OR TAP CARD", w / 2, 460, 120, 760, { color: "#0E3A79" });
    const K = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "CANCEL", "0", "ENTER"];
    K.forEach((k, i) => { const cx = 100 + (i % 3) * 285, cy = 660 + Math.floor(i / 3) * 195; c.fillStyle = k === "CANCEL" ? "#B9252F" : k === "ENTER" ? "#1F7A46" : "#3B434F"; c.beginPath(); c.roundRect(cx, cy, 254, 164, 26); c.fill(); fit(c, k, cx + 127, cy + (k.length > 1 ? 100 : 122), k.length > 1 ? 58 : 112, 220, { color: "#FFFFFF" }); });
  }));
  return (
    <group position={[x, BT, 0.12]}>
      {M(once("crb", () => new THREE.CylinderGeometry(0.036, 0.042, 0.012, 32)), dark(), [0, 0.006, 0])}{M(once("crp", () => new THREE.CylinderGeometry(0.01, 0.01, 0.05, 20)), steel(), [0, 0.03, -0.004])}
      <group position={[0, 0.082, 0.004]} rotation={[-0.75, 0, 0]}>{M(bevelBox(0.078, 0.13, 0.024, 0.009, 4), dark())}<mesh position={[0, 0.002, 0.0135]} geometry={once("crf", () => new THREE.PlaneGeometry(0.068, 0.0996))} material={once("crm", () => new THREE.MeshStandardMaterial({ map: pad, roughness: 0.45, emissive: "#FFFFFF", emissiveMap: pad, emissiveIntensity: 0.25 }))} /></group>
    </group>
  );
};

// ── the receipts ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const PXM = 12308, INK = "#1B2432";                         // canvas px per metre of paper: 1280 px across the 104 mm
// one type size for both receipts: the largest px at which every string of the set fits maxW
const same = (c, set, maxW) => { c.font = `800 1000px ${FIG}`; return (1000 * maxW) / Math.max(...set.map((t) => c.measureText(t).width)); };
const recTex = (key, L, label, fig, long) => canvasTex("b48rec" + key, Math.round(PW * PXM), Math.round(L * PXM), (c, w, h) => {
  c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,130,150,${0.015 + 0.03 * rnd(i * 3)})`; c.fillRect(rnd(i) * w, rnd(i * 5) * h, 2 + 60 * rnd(i * 7), 1.5); }
  // the shared rule: one tick per percent down both edges, counted from the printed foot, the same millimetres on both receipts
  const u = UNIT * PXM; for (let k = 0; k * u < h; k++) for (const x of [0, w - 32]) { c.fillStyle = "#5C6B84"; c.fillRect(x, h - k * u - 4, 32, 7); }
  const X = w / 2, W = w * 0.88;
  fit(c, "NOV 2025", X, 176, 178, W, { color: INK }); fit(c, "TO NOV 2026", X, 340, 178, W, { color: INK });
  // the total at the foot, the last thing to leave the printer
  const fy = h - 66; const px = fit(c, fig, X, fy, same(c, ["+9.1%", "+3.7%"], w * 0.945), w, { color: INK });
  const ly = fy - px * CAP - 62; fit(c, label, X, ly, same(c, ["CHRISTMAS", "ALL PRICES"], W), w, { color: INK });
  if (!long) return;
  const dash = (y) => { c.fillStyle = INK; for (let x = 90; x < w - 100; x += 46) c.fillRect(x, y, 28, 7); };
  dash(410);
  const top = 440, bot = ly - 214 * CAP - 60, H = bot - top;
  fir(c, X, top + H * 0.47, H * 0.42, INK); flake(c, X - 400, top + H * 0.15, 78, INK); flake(c, X + 400, top + H * 0.15, 78, INK); flake(c, X - 330, top + H * 0.37, 52, INK); flake(c, X + 330, top + H * 0.37, 52, INK);
  fit(c, "HAPPY HOLIDAYS", X, top + H * 0.61, 134, W, { color: INK }); fit(c, "THANK YOU FOR SHOPPING", X, top + H * 0.73, 84, W, { color: INK, w: 600 }); fit(c, "PLEASE KEEP THIS RECEIPT", X, top + H * 0.83, 84, W, { color: INK, w: 600 });
  dash(bot - 6);
});
// paper of length L with `out` metres above the slot: it rises, leans back a little, its free end curls, its width bows (how paper stands)
const NR = 60, NC = 8;
const Receipt = ({ k, L, out, tex, x }) => {
  const geo = once("rgeo" + k, () => { const g = new THREE.PlaneGeometry(PW, L, NC, NR); g.userData.src = g.attributes.position.array.slice(); return g; });
  const p = geo.attributes.position, s = geo.userData.src;
  for (let i = 0; i < p.count; i++) {
    const d = L / 2 - s[i * 3 + 1], hh = out - d, h = Math.max(0, hh), u = s[i * 3] / (PW / 2);
    const curl = 0.0035 * Math.exp(-d / 0.02) * Math.min(1, out / 0.05);
    p.setXYZ(i, s[i * 3], Math.max(hh, -0.05), -0.42 * h * h + curl + 0.0016 * u * u * Math.min(1, h / 0.02));
  }
  p.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
  const m = once("rmat" + k, () => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, side: THREE.DoubleSide, normalMap: T("painted_plaster_wall", 1).normalMap, normalScale: new THREE.Vector2(0.06, 0.06), emissive: "#FFFFFF", emissiveMap: tex, emissiveIntensity: 0.06 }));
  return <mesh geometry={geo} material={m} position={[x, PTOP + 0.002, PZ]} frustumCulled={false} />;
};
const Printer = ({ x }) => {
  const w = 0.111, h = PTOP - BT, st = steel();
  const teeth = once("teeth", () => { const s = new THREE.Shape(); s.moveTo(-0.054, 0); for (let i = 0; i < 54; i++) { s.lineTo(-0.054 + i * 0.002 + 0.001, 0.0022); s.lineTo(-0.054 + (i + 1) * 0.002, 0.0008); } s.lineTo(0.054, 0); return new THREE.ExtrudeGeometry(s, { depth: 0.0012, bevelEnabled: false }); });
  return (
    <group position={[x, BT, 0]}>
      {/* the base, and the lid in two halves with the paper slot between them */}
      {M(bevelBox(w, h * 0.6, 0.132, 0.006, 4), dark(), [0, h * 0.3 + 0.002, -0.012])}
      {M(bevelBox(w, h * 0.39, 0.024, 0.005, 4), dark(), [0, h * 0.8 + 0.001, PZ + 0.016])}{M(bevelBox(w, h * 0.39, 0.1, 0.006, 4), dark(), [0, h * 0.8 + 0.001, PZ - 0.056])}
      {M(boxG(w - 0.004, h * 0.3, 0.02), S("#07090C", 0.9), [0, h * 0.8 - 0.008, PZ])}
      {M(boxG(0.108, 0.004, 0.008), st, [0, h - 0.001, PZ + 0.0095])}{M(teeth, st, [0, h + 0.001, PZ + 0.0062])}
      {/* the lid: a smoked window onto the paper roll, the release tab, cooling slots; a pale trim line at the seam */}
      <mesh position={[-0.0155, h * 0.83, PZ + 0.0284]} geometry={once("npG", () => new THREE.PlaneGeometry(0.07, 0.018))} material={once("npM", () => new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.5, map: canvasTex("b48np", 1400, 360, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#C3CDDA"); g.addColorStop(1, "#8E9BAD"); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(255,255,255,${0.05 + 0.12 * rnd(i)})`; c.fillRect(0, rnd(i * 3) * H, W, 1); } c.strokeStyle = "#5C6B80"; c.lineWidth = 10; c.strokeRect(18, 18, W - 36, H - 36); fit(c, "RECEIPT", W / 2, 258, 220, W * 0.84, { color: "#142640", track: 0.08 }); }) }))} />
      {M(bevelBox(0.024, 0.018, 0.005, 0.0022, 3), TN("Metal009", 0.1, "#2F74C6", { metal: 0.3, rough: 0.6 }), [0.0385, h * 0.83, PZ + 0.028])}
      <mesh position={[0.0385, h * 0.83, PZ + 0.0309]} geometry={once("opG", () => new THREE.PlaneGeometry(0.02, 0.009))} material={once("opM", () => new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.5, map: canvasTex("b48open", 640, 288, (c, W, H) => fit(c, "OPEN", W / 2, 210, 200, W * 0.92, { color: "#FFFFFF" })) }))} />
      {Array.from({ length: 11 }, (_, i) => <mesh key={i} geometry={boxG(0.0035, 0.009, 0.0016)} material={S("#07090C", 0.9)} position={[-0.0405 + i * 0.0081, h * 0.665, PZ + 0.0278]} />)}
      {M(boxG(w - 0.006, 0.0016, 0.002), S("#8FA0B8", 0.4, 0.6), [0, h * 0.592, 0.0538])}
      {/* the front: a seam, a status light, the FEED key, the words */}
      {M(boxG(w - 0.002, 0.0012, 0.002), S("#0A0C10", 0.9), [0, h * 0.602, 0.0535])}
      <mesh position={[0, h * 0.35, 0.0545]} geometry={once("prf", () => new THREE.PlaneGeometry(0.104, 0.0483))} material={once("prm", () => new THREE.MeshStandardMaterial({ roughness: 0.5, transparent: true, map: canvasTex("b48prt", 2048, 952, (c, W, H) => { c.fillStyle = "#39424F"; c.beginPath(); c.roundRect(110, 520, 640, 290, 60); c.fill(); fit(c, "FEED", 430, 722, 170, 560, { color: "#FFFFFF" }); [["POWER", "#6FB2FF"], ["PAPER", "#5B6675"]].forEach(([s, k], i) => { c.fillStyle = k; c.beginPath(); c.arc(980 + i * 500, 590, 42, 0, 7); c.fill(); fit(c, s, 980 + i * 500, 780, 100, 420, { color: "#B7C4D6", w: 600 }); }); }) }))} />
    </group>
  );
};
const Printers = ({ f }) => {
  const [a, b] = feeds(f), z = -0.17, pt = 1.315;
  return (
    <group>
      {/* the upstand behind the printers: blue painted boards with an oak cap, a garland along it */}
      {M(boxG(0.8, pt - BT, 0.022), T("white_planks_clean", 0.42, { color: "#2B62AE", rough: 0.95, ns: 1.3 }), [PX + 0.02, (pt + BT) / 2, z])}
      {M(bevelBox(0.84, 0.02, 0.05, 0.005, 3), T("wood_floor", 0.5, { color: "#E3C79E" }), [PX + 0.02, pt + 0.01, z + 0.004])}
      <primitive object={garland("ups", [[[PX - 0.36, pt + 0.012, z + 0.045], [PX - 0.2, pt - 0.022, z + 0.05], [PX, pt - 0.05, z + 0.052], [PX + 0.2, pt - 0.022, z + 0.05], [PX + 0.4, pt + 0.012, z + 0.045]]], { R: 0.03, dens: 850, s: 0.85, bulbEvery: 0.05, bulbR: 0.0044 })} />
      {/* a small wreath on a velvet ribbon from the cap */}
      <primitive object={garland("wreath", [Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI * 2 - 0.4; return [0.262 + Math.cos(a) * 0.062, 1.12 + Math.sin(a) * 0.062, z + 0.036]; })], { R: 0.024, dens: 1100, s: 0.95, bulbEvery: 0.05, bulbR: 0.004 })} />
      {M(boxG(0.016, pt - 1.18, 0.0015), velvet(), [0.262, (pt + 1.18) / 2, z + 0.0135])}
      <Bow p={[0.262, 1.055, z + 0.066]} s={0.5} />
      <Printer x={PX - PITCH / 2} /><Printer x={PX + PITCH / 2} />
      <Blob p={[PX, BT - 0.0015, 0.0]} w={0.4} d={0.26} k={0.6} />
      <Receipt k="a" L={L91} out={a} x={PX - PITCH / 2} tex={recTex("a", L91, "CHRISTMAS", "+9.1%", true)} />
      <Receipt k="b" L={L37} out={b} x={PX + PITCH / 2} tex={recTex("b", L37, "ALL PRICES", "+3.7%", false)} />
    </group>
  );
};
const Bags = () => (                                       // kraft carrier bags waiting at the end of the lane
  <group position={[1.22, BT - 0.002, -0.05]} rotation={[0, -0.12, 0]}>
    <mesh position={[0, 0.16, 0]} geometry={once("bagG", () => boxG(0.25, 0.32, 0.12))} material={T("rough_linen", 0.7, { color: "#E0A765", rough: 0.95, ns: 0.25 })} />
    <mesh position={[0, 0.15, 0.0608]} geometry={once("bagL", () => new THREE.PlaneGeometry(0.19, 0.12))} material={once("bagM", () => new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.9, map: canvasTex("b48bag", 1024, 640, (c, w, h) => { fit(c, "THANK", w / 2, 270, 260, w * 0.9, { color: "#0E3A79" }); fit(c, "YOU", w / 2, 540, 260, w * 0.9, { color: "#0E3A79" }); }) }))} />
    {[0.05, -0.05].map((z) => <mesh key={z} position={[0, 0.315, z]} geometry={once("bagH", () => curveTube([[-0.055, -0.02, 0], [-0.052, 0.05, 0], [0, 0.085, 0], [0.052, 0.05, 0], [0.055, -0.02, 0]], 0.0035, 40, 8))} material={S("#C89050", 0.9)} />)}
  </group>
);
export const Till = ({ f }) => {
  const x = basketX(f), { land } = TB();
  return (
    <group>
      <Counter /><Belt f={f} /><Scanner /><CardReader /><Printers f={f} /><Bags />
      <group position={[x, BT + 0.002, 0]}><Basket f={f} land={land} /></group>
      <Blob p={[x, BT + 0.003, 0.01]} w={0.72} d={0.5} k={0.6} />
      <Blob p={[-0.4, 0.004, 0.15]} w={5.6} d={1.5} k={0.55} />
    </group>
  );
};
