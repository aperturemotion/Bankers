// @ts-nocheck
// ★ V41 rev 1, builder A — THE LINE's panelled wall (line only; the hook's vault wall is untouched).
//   Timur (1:01, f 1820–1840): "there's a glitch on the wall … in the blue wall one part is a bit grey" + "make the blue wall a lot more detailed".
//   CAUSE: the vault's painted wall (a_vault wallTex: per-pixel high-contrast speckle, tiled 11.67 × on the 6-m slab) is sampled at a grazing
//   angle with anisotropic filtering during the glide; SwiftShader picks a wrong mip/footprint for one screen band of tiles and that band
//   renders as a grey, cross-hatched column that slides with the camera. FIX (line only): the wall left of the dock door is LINED in front of
//   the slab (6 mm proud, the old texture is never seen) with a soft blue silk-plaster lining whose texture has no single-pixel speckle and
//   is filtered isotropically, and carries real joinery: painted blue raised-and-fielded panels in stiles and rails, bolection mouldings,
//   a frieze row, a picture rail with a brass bead. Every piece abuts (rails between stiles, short mouldings between long ones) — no two
//   faces overlap in the same plane; every step ≥ 5 mm.
//   The bays are laid out so the year cabinet (a_years CAB, x −2.19) sits centred in one bay and the sconce at x −4.6 on a stile.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { ShadeLayer } from "./a_shade";
import { vaultMats, ROOM, DOOR } from "./a_vault";

// depths (z, the wall face is z = 0): lining 0.006–0.012, raised fields 0.012–0.026, stiles/rails 0.012–0.032, mouldings 0.022–0.040
export const LW = { x0: ROOM.x0 + 0.01, x1: DOOR.x0 - 0.2, y0: 1.076, pitch: 0.689, sw: 0.09, cx: -2.19,
  yRail0: [1.076, 1.17], yPanel: [1.17, 2.4], yRail1: [2.4, 2.49], yFrieze: [2.49, 2.8], yRail2: [2.8, 2.88], yPic: 2.92, top: ROOM.h - 0.02 };
export const LW_FACE = 0.032;   // the stiles' front face (the sconce on its stile mounts here)
// stile centres: one every `pitch` from the bay centred on the cabinet, plus the two ends
const stiles = () => {
  const out = [];
  for (let x = LW.cx + LW.pitch / 2; x <= LW.x1 - LW.sw / 2 + 1e-6; x += LW.pitch) out.push(x);
  for (let x = LW.cx - LW.pitch / 2; x >= LW.x0 + LW.sw / 2; x -= LW.pitch) out.unshift(x);
  out.unshift(LW.x0 + LW.sw / 2); out.push(LW.x1 - LW.sw / 2);
  return out.filter((x, i, a) => i === 0 || x - a[i - 1] > LW.sw * 1.6);   // drop a stile that would crowd the end stile
};
export const LW_STILES = stiles();

// silk-plaster lining (above the picture rail): a slow cloud and a faint woven grain of 4-px cells
const liningTex = () => canvasTex("a41l_lining", 512, 512, (c, w, h) => {
  c.fillStyle = "#2D4C77"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const x = rnd(i * 5 + 11) * w, y = rnd(i * 5 + 12) * h, r = 50 + rnd(i * 5 + 13) * 150;
    const g = c.createRadialGradient(x, y, 0, x, y, r); const a = 0.04 + rnd(i + 170) * 0.05;
    g.addColorStop(0, rnd(i + 190) < 0.5 ? `rgba(10,22,46,${a})` : `rgba(140,170,215,${a})`); g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  c.fillStyle = "rgba(170,195,235,0.035)"; for (let x = 0; x < w; x += 8) c.fillRect(x, 0, 4, h);
  c.fillStyle = "rgba(8,16,34,0.035)"; for (let y = 0; y < h; y += 8) c.fillRect(0, y, w, 4);
});
const iso = (t, rx, ry) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 1; t.needsUpdate = true; return t; };
let LM = null;
const lineMats = () => {
  if (LM) return LM;
  LM = {
    // the same blue family as the vault (MORE BLUE), panel fields a touch lighter than the frame so the relief reads
    // smooth eggshell paint: no map (a per-face 0..1 map stretched along a 1.8-m stile streaked like blinds); the relief carries the detail
    frame: new THREE.MeshStandardMaterial({ color: "#284470", roughness: 0.5, envMapIntensity: 0.5 }),
    // the fields carry the silk-plaster grain at its true scale (one texture tile ≈ 0.3 m; a separate repeat for each field size)
    field: new THREE.MeshStandardMaterial({ map: iso(liningTex().clone(), 2, 4), color: "#C4D2E8", roughness: 0.55, envMapIntensity: 0.45 }),
    fieldF: new THREE.MeshStandardMaterial({ map: iso(liningTex().clone(), 2, 1), color: "#C4D2E8", roughness: 0.55, envMapIntensity: 0.45 }),
    mould: new THREE.MeshStandardMaterial({ color: "#3E6091", roughness: 0.42, envMapIntensity: 0.55 }),
    lining: new THREE.MeshStandardMaterial({ map: iso(liningTex().clone(), 3, 2), color: "#B4C3DA", roughness: 0.85 }),
  };
  return LM;
};

export const LineWall = () => {
  const M = vaultMats(), L = lineMats();
  const P = useMemo(() => {
    const S = LW_STILES, items = [];   // { g: geometry key, m, p, s }
    const box = (m, x0, x1, y0, y1, z0, z1, r = 0.003) => items.push({ m, p: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], s: [x1 - x0, y1 - y0, z1 - z0], r });
    // stiles: full height of the panelling (y0 … top rail)
    S.forEach((x) => box(L.frame, x - LW.sw / 2, x + LW.sw / 2, LW.y0, LW.yRail2[1], 0.012, LW_FACE));
    for (let i = 0; i + 1 < S.length; i++) {
      const a = S[i] + LW.sw / 2, b = S[i + 1] - LW.sw / 2;   // the bay's opening between two stiles
      // rails butt between the stiles
      [LW.yRail0, LW.yRail1, LW.yRail2].forEach(([y0, y1]) => box(L.frame, a, b, y0, y1, 0.012, LW_FACE));
      // the raised-and-fielded panels (a broad bevel), set back from the frame
      [LW.yPanel, LW.yFrieze].forEach(([y0, y1], fi) => {
        box(fi ? L.fieldF : L.field, a + 0.012, b - 0.012, y0 + 0.012, y1 - 0.012, 0.012, 0.026, 0.0065);
        // bolection moulding round the opening: long top/bottom pieces, short sides between them (they abut, never overlap)
        const mw = 0.018;
        box(L.mould, a - 0.004, b + 0.004, y1 - mw + 0.004, y1 + 0.004, 0.022, 0.04, 0.005);
        box(L.mould, a - 0.004, b + 0.004, y0 - 0.004, y0 + mw - 0.004, 0.022, 0.04, 0.005);
        box(L.mould, a - 0.004, a + mw - 0.004, y0 + mw - 0.004, y1 - mw + 0.004, 0.022, 0.04, 0.005);
        box(L.mould, b - mw + 0.004, b + 0.004, y0 + mw - 0.004, y1 - mw + 0.004, 0.022, 0.04, 0.005);
      });
    }
    // the picture rail: a painted moulding with a brass bead, along the whole run
    box(L.mould, LW.x0, LW.x1, LW.yRail2[1], LW.yPic + 0.024, 0.012, 0.046, 0.008);
    return items;
  }, []);
  const geos = useMemo(() => P.map((it) => new RoundedBoxGeometry(it.s[0], it.s[1], it.s[2], 2, Math.min(it.r, it.s[0] / 2 - 1e-4, it.s[1] / 2 - 1e-4, it.s[2] / 2 - 1e-4))), [P]);
  const W = LW.x1 - LW.x0;
  return (
    <group>
      {/* the lining over the whole wall left of the door, from the dado's cap to the ceiling (hides the vault slab's paint) */}
      <mesh material={L.lining} position={[(LW.x0 + LW.x1) / 2, (LW.y0 + LW.top) / 2, 0.009]} receiveShadow userData={{ noShadow: true }}>
        <boxGeometry args={[W, LW.top - LW.y0, 0.006]} />
      </mesh>
      {P.map((it, i) => <mesh key={i} geometry={geos[i]} material={it.m} position={it.p} />)}
      {/* the brass bead on the picture rail */}
      <mesh material={M.brass} position={[(LW.x0 + LW.x1) / 2, LW.yPic + 0.012, 0.052]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.007, 0.007, W, 12]} /></mesh>
      {/* contact darkness: under the picture rail, under each rail onto the panels, in the stiles' inner corners */}
      <ShadeLayer build={(s) => {
        s.edge([(LW.x0 + LW.x1) / 2, LW.yRail2[1] - 0.002, LW_FACE + 0.002], [1, 0, 0], [0, -1, 0], W, 0.06, 0.35);
        s.edge([(LW.x0 + LW.x1) / 2, LW.yPic + 0.026, 0.014], [1, 0, 0], [0, 1, 0], W, 0.1, 0.3);
        s.edge([(LW.x0 + LW.x1) / 2, LW.y0 + 0.002, 0.014], [1, 0, 0], [0, 1, 0], W, 0.05, 0.3);
        // inside every bay: the moulding's shadow on the field (top and left, the key is upper left), a lighter dark along the bottom and right
        for (let i = 0; i + 1 < LW_STILES.length; i++) {
          const a = LW_STILES[i] + LW.sw / 2 + 0.014, b = LW_STILES[i + 1] - LW.sw / 2 - 0.014, xm = (a + b) / 2, bw = b - a;
          [LW.yPanel, LW.yFrieze].forEach(([y0, y1]) => {
            const t = y1 - 0.014, u = y0 + 0.014, ym = (y0 + y1) / 2, hh = t - u, z = 0.0275;
            s.edge([xm, t, z], [1, 0, 0], [0, -1, 0], bw, 0.05, 0.5);
            s.edge([a, ym, z], [0, 1, 0], [1, 0, 0], hh, 0.04, 0.4);
            s.edge([xm, u, z], [1, 0, 0], [0, 1, 0], bw, 0.025, 0.25);
            s.edge([b, ym, z], [0, 1, 0], [-1, 0, 0], hh, 0.025, 0.25);
          });
        }
      }} />
    </group>
  );
};
