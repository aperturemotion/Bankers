// @ts-nocheck
// ★ V41 builder B — REV 1: THE EMPTY CHAIR behind the desk (Timur, 46 s: "the texture of the chair is not good enough — make it more
//   textured, detailed and realistic"). A real oxblood leather executive chair: a diamond button-tufted back whose cushion is MODELLED
//   (each diamond puffs out between its buttons, creases run diagonally button to button, the cushion rolls over at its edges), the same
//   tufting in the colour map (creases darker, puffs catching the light, pebble grain, a saddle-stitched seam 12 mm inside the piping)
//   and a matching bump; piping round the back, the seat and the arms; covered buttons sunk in their dimples; brass nailheads along the
//   shell; padded rolled arms; a polished five-star base on twin-wheel casters. Nobody sits in it.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";

const rbox = (w, h, d, r = 0.006, s = 3) => new RoundedBoxGeometry(w, h, d, s, r);
// the back cushion (local: centred, x across, y up, puffing toward +z)
const CW = 0.54, CH = 0.74;
const DX = 0.135, DY = 0.118;                       // diamond pitch
const BUTTONS = (() => {
  const out = [];
  for (let j = 0; j < 6; j++) {
    const y = -CH / 2 + 0.08 + j * DY;
    if (y > CH / 2 - 0.06) break;
    for (let i = -2; i <= 2; i++) {
      const x = i * DX + (j % 2 ? DX / 2 : 0);
      if (Math.abs(x) <= CW / 2 - 0.06) out.push([x, y]);
    }
  }
  return out;
})();
// the diagonal crease segments (each button to its diagonal neighbours)
const CREASES = (() => {
  const out = [];
  for (const a of BUTTONS) for (const b of BUTTONS) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    if (dy > 0.01 && Math.abs(Math.abs(dx) - DX / 2) < 0.01 && Math.abs(dy - DY) < 0.01) out.push([a, b]);
  }
  return out;
})();
const segDist = (p, a, b) => {
  const vx = b[0] - a[0], vy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / (vx * vx + vy * vy)));
  return Math.hypot(p[0] - a[0] - t * vx, p[1] - a[1] - t * vy);
};
/** the cushion's puff at (x, y): 0 in the dimples and creases, up to 1 at a diamond's centre, rolling down to 0 at the edge */
export const puff = (x, y) => {
  let dB = 9; for (const b of BUTTONS) dB = Math.min(dB, Math.hypot(x - b[0], y - b[1]));
  let dC = 9; for (const [a, b] of CREASES) dC = Math.min(dC, segDist([x, y], a, b));
  const dimple = 1 - Math.exp(-Math.pow(dB / 0.022, 2));
  const crease = 0.45 + 0.55 * (1 - Math.exp(-Math.pow(dC / 0.012, 2)));
  const field = Math.min(1, dB / 0.07);
  const ex = Math.min(x + CW / 2, CW / 2 - x), ey = Math.min(y + CH / 2, CH / 2 - y), e = Math.min(ex, ey);
  const edge = Math.sin(Math.min(1, e / 0.045) * Math.PI / 2);
  return dimple * crease * (0.55 + 0.45 * Math.sqrt(field)) * edge;
};
const PUFF = 0.03;   // m

// ── textures: the tufted leather (colour + bump), drawn from the same puff() so the shading follows the modelled cushion ───────────
const tuftDraw = (bump) => (c, w, h) => {
  const img = c.createImageData(w, h), d = img.data;
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
    const x = (px / w - 0.5) * CW, y = (0.5 - py / h) * CH, p = puff(x, y);
    const n = rnd(px * 7 + py * 1031) * 0.5 + rnd(px * 13 + py * 577 + 9) * 0.5;      // pebble grain
    const i = (py * w + px) * 4;
    if (bump) { const v = 70 + p * 120 + (n - 0.5) * 40; d[i] = d[i + 1] = d[i + 2] = v; }
    else {
      const k = 0.55 + 0.6 * p + (n - 0.5) * 0.12;                                      // creases and dimples dark, puffs lit
      d[i] = Math.min(255, 88 * k); d[i + 1] = Math.min(255, 26 * k); d[i + 2] = Math.min(255, 22 * k);
    }
    d[i + 3] = 255;
  }
  c.putImageData(img, 0, 0);
  // creases: a darker hairline fold with a lighter lip
  for (const [a, b] of CREASES) {
    const P = (q) => [(q[0] / CW + 0.5) * w, (0.5 - q[1] / CH) * h];
    const A = P(a), Bq = P(b);
    c.strokeStyle = bump ? "rgba(0,0,0,0.5)" : "rgba(20,4,2,0.45)"; c.lineWidth = 2.2; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(Bq[0], Bq[1]); c.stroke();
    if (!bump) { c.strokeStyle = "rgba(255,190,160,0.10)"; c.lineWidth = 1; c.beginPath(); c.moveTo(A[0] + 2, A[1]); c.lineTo(Bq[0] + 2, Bq[1]); c.stroke(); }
  }
  // mottled patina (colour only)
  if (!bump) for (let i = 0; i < 40; i++) {
    const x = rnd(i * 3 + 5) * w, y = rnd(i * 7 + 1) * h, r = 30 + rnd(i) * 90;
    const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rnd(i + 3) < 0.5 ? "rgba(0,0,0,0.12)" : "rgba(255,160,120,0.05)"); g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // the saddle stitch 12 mm inside the edge
  const m = (0.012 / CW) * w, my = (0.012 / CH) * h;
  c.setLineDash([5, 4]); c.lineWidth = bump ? 2 : 1.6; c.strokeStyle = bump ? "rgba(0,0,0,0.6)" : "rgba(190,140,110,0.55)";
  c.strokeRect(m, my, w - 2 * m, h - 2 * my); c.setLineDash([]);
};
const tuftTex = () => { const t = canvasTex("b41c_tuft", 256, 352, tuftDraw(false)); return t; };
const tuftBump = () => { const t = canvasTex("b41c_tuftbump", 256, 352, tuftDraw(true)); t.colorSpace = THREE.NoColorSpace; return t; };
/** plain oxblood leather (pebble grain, a stitch line along v) for the shell, seat, arms and piping */
const hideTex = (key, stitch) => canvasTex("b41c_hide_" + key, 512, 512, (c, w, h) => {
  c.fillStyle = "#4E1712"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 30; i++) { const x = rnd(i * 3 + 7) * w, y = rnd(i * 5 + 1) * h, r = 40 + rnd(i) * 120; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rnd(i + 2) < 0.5 ? "rgba(0,0,0,0.16)" : "rgba(255,170,130,0.06)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  for (let i = 0; i < 22000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,210,190"},${0.03 + rnd(i + 5) * 0.06})`; c.beginPath(); c.arc(rnd(i * 3 + 1) * w, rnd(i * 7 + 2) * h, 0.8 + rnd(i + 9) * 1.6, 0, 6.283); c.fill(); }
  if (stitch) { c.setLineDash([7, 5]); c.lineWidth = 2; c.strokeStyle = "rgba(200,150,120,0.5)"; for (const y of [20, h - 20]) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.setLineDash([]); }
});
const hideBump = () => { const t = canvasTex("b41c_hidebump", 256, 256, (c, w, h) => { c.fillStyle = "#808080"; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = rnd(i) < 0.5 ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.3)"; c.beginPath(); c.arc(rnd(i * 3 + 11) * w, rnd(i * 7 + 12) * h, 0.8 + rnd(i + 9) * 1.4, 0, 6.283); c.fill(); } }); t.colorSpace = THREE.NoColorSpace; return t; };

// ── geometry ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const cushionGeo = () => {
  const g = new THREE.PlaneGeometry(CW, CH, 90, 124);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, PUFF * puff(p.getX(i), p.getY(i)));
  g.computeVertexNormals();
  return g;
};
/** a piping cord along a rounded rectangle (w × h, corner radius r) in the xy plane at z */
const pipingGeo = (w, h, r, rad, z = 0) => {
  const s = new THREE.Shape(); const x0 = -w / 2, y0 = -h / 2;
  s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r); s.lineTo(x0 + w, y0 + h - r);
  s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h); s.lineTo(x0 + r, y0 + h); s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
  const pts = s.getSpacedPoints(220).map((q) => new THREE.Vector3(q.x, q.y, z));
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 260, rad, 8, true);
};
/** a cord along a polyline */
const cordGeo = (pts, rad) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 80, rad, 8, false);

export const Chair = () => {
  const M = useMemo(() => {
    const hb = hideBump(); hb.wrapS = hb.wrapT = THREE.RepeatWrapping; hb.repeat.set(3, 3);
    return {
      tuft: new THREE.MeshPhysicalMaterial({ map: tuftTex(), bumpMap: tuftBump(), bumpScale: 1.2, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.45, sheen: 0.3, sheenColor: new THREE.Color("#7A3328") }),
      hide: new THREE.MeshPhysicalMaterial({ map: hideTex("plain", false), bumpMap: hb, bumpScale: 0.8, roughness: 0.52, clearcoat: 0.2, clearcoatRoughness: 0.5 }),
      hideStitch: new THREE.MeshPhysicalMaterial({ map: hideTex("stitch", true), bumpMap: hb, bumpScale: 0.8, roughness: 0.5, clearcoat: 0.2, clearcoatRoughness: 0.5 }),
      piping: new THREE.MeshPhysicalMaterial({ color: "#3E110D", roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.35 }),
      button: new THREE.MeshPhysicalMaterial({ color: "#5A1A14", roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.25 }),
      nail: new THREE.MeshStandardMaterial({ color: "#C9A055", roughness: 0.25, metalness: 0.95 }),
      chrome: new THREE.MeshStandardMaterial({ color: "#B8C0CC", roughness: 0.18, metalness: 1.0 }),
      rubber: new THREE.MeshStandardMaterial({ color: "#121418", roughness: 0.6 }),
    };
  }, []);
  const G = useMemo(() => {
    const btn = mergeGeometries(BUTTONS.map(([x, y]) => { const g = new THREE.SphereGeometry(0.0085, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55); g.rotateX(Math.PI / 2); g.translate(x, y, PUFF * puff(x, y) - 0.0035); return g; }));
    // brass nailheads round the shell's front edge (the back) and along the arms' fronts
    const nails = [];
    const SW = CW + 0.07, SH = CH + 0.07;
    for (let t = 0; t <= 1.0001; t += 1 / 34) { nails.push([-SW / 2 + 0.02, -SH / 2 + 0.03 + t * (SH - 0.06)], [SW / 2 - 0.02, -SH / 2 + 0.03 + t * (SH - 0.06)]); }
    for (let t = 0; t <= 1.0001; t += 1 / 26) nails.push([-SW / 2 + 0.03 + t * (SW - 0.06), SH / 2 - 0.02]);
    const nailG = mergeGeometries(nails.map(([x, y]) => { const g = new THREE.SphereGeometry(0.0042, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2); g.rotateX(Math.PI / 2); g.translate(x, y, 0.0405); return g; }));
    return {
      cushion: cushionGeo(), btn, nails: nailG,
      shell: rbox(SW, SH, 0.08, 0.012, 4),
      star: rbox(0.32, 0.03, 0.05, 0.012, 3),
      piping: pipingGeo(CW + 0.004, CH + 0.004, 0.03, 0.0068, 0.0),
      shellPipe: pipingGeo(SW - 0.004, SH - 0.004, 0.03, 0.006, 0.0),
      seat: rbox(0.6, 0.12, 0.56, 0.045, 5),
      seatPipe: cordGeo([[-0.29, 0.06, 0.279], [0, 0.064, 0.284], [0.29, 0.06, 0.279]], 0.0065),
      arm: rbox(0.09, 0.09, 0.5, 0.042, 5),
      armFront: new THREE.CylinderGeometry(0.047, 0.047, 0.012, 32),
      armSide: rbox(0.07, 0.2, 0.46, 0.02, 4),
    };
  }, []);
  return (
    <group position={[0.02, 0, -0.95]} rotation={[0, 0.1, 0]}>
      {/* the seat: a deep cushion with a piped front edge */}
      <mesh geometry={G.seat} material={M.hideStitch} position={[0, 0.5, 0.0]} />
      <mesh geometry={G.seatPipe} material={M.piping} position={[0, 0.5, 0]} />
      {/* the back: the shell (piped, nailheads) and the modelled tufted cushion in front of it */}
      <group position={[0, 0.56, -0.25]} rotation={[-0.12, 0, 0]}>
        <group position={[0, 0.42, 0]}>
          <mesh geometry={G.shell} material={M.hide} />
          <mesh geometry={G.shellPipe} material={M.piping} position={[0, 0, 0.038]} />
          <mesh geometry={G.nails} material={M.nail} />
          <mesh geometry={G.cushion} material={M.tuft} position={[0, 0, 0.046]} />
          <mesh geometry={G.piping} material={M.piping} position={[0, 0, 0.047]} />
          <mesh geometry={G.btn} material={M.button} position={[0, 0, 0.046]} />
        </group>
      </group>
      {/* rolled, padded arms on leather-wrapped sides */}
      {[-0.335, 0.335].map((x, i) => (
        <group key={i} position={[x, 0, -0.02]}>
          <mesh geometry={G.armSide} material={M.hide} position={[0, 0.58, 0]} />
          <mesh geometry={G.arm} material={M.hideStitch} position={[0, 0.69, 0]} />
          <mesh geometry={G.armFront} material={M.piping} position={[0, 0.69, 0.252]} rotation={[Math.PI / 2, 0, 0]} />
        </group>
      ))}
      {/* the polished five-star base, the gas column and twin-wheel casters */}
      <mesh material={M.chrome} position={[0, 0.3, 0]}><cylinderGeometry args={[0.028, 0.034, 0.36, 24]} /></mesh>
      <mesh material={M.rubber} position={[0, 0.43, 0]}><cylinderGeometry args={[0.05, 0.05, 0.05, 24]} /></mesh>
      <mesh material={M.chrome} position={[0, 0.1, 0]}><cylinderGeometry args={[0.055, 0.06, 0.05, 24]} /></mesh>
      {[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; return (
        <group key={i} rotation={[0, a, 0]}>
          <mesh material={M.chrome} position={[0.18, 0.085, 0]} rotation={[0, 0, -0.1]} geometry={G.star} />
          <mesh material={M.chrome} position={[0.33, 0.06, 0]}><cylinderGeometry args={[0.008, 0.008, 0.03, 12]} /></mesh>
          {[-0.014, 0.014].map((dz, k) => <mesh key={k} material={M.rubber} position={[0.33, 0.026, dz]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.025, 0.025, 0.014, 20]} /></mesh>)}
        </group>); })}
    </group>
  );
};
