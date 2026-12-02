// @ts-nocheck
// ★ V41 rev 1 (builder C) — THE 99.5 % PRESENTATION CASE and THE 0.5 % FOLIO (Timur, 2026-12-02: "I don't like the box itself under it …
//   make it a lot more detailed … like a designer's one … put the caption in there so it looks more aesthetic and more realistic").
//   The certificates (the same block, the same top certificate at the same height as before: the news → plan landing is unchanged) now
//   nest in a hand-made document case: a hard case covered in navy hide, welted and saddle-stitched, a moulded brass lip round its open
//   top, the block of certificates standing 13 mm proud of the lip in a midnight-velvet well, L-shaped brass corner guards, brass bun
//   feet, a bail handle on each end, and on its front an ENGRAVED brass plaque in a bevelled frame with four screws: 99.5% · TO CHARITY.
//   It stands on a slim navy leather folio (brass-cornered, stitched, a certificate's edge showing from its mouth) whose top carries a
//   small engraved plaque 0.5%. On "99.5%" the case glides off the folio along the walnut and steps down onto the table.
//   Local frame: the stack's own (x = the slide's direction, +z = the face toward the room/camera), y = world height.
import React, { useMemo } from "react";
import * as THREE from "three";
import { ease, clamp01 } from "./kit";
import { MovingBlob } from "./c_fshade";
import { certTex, edgesTex } from "./c_btex";
import { caseLeatherTex, caseLeatherBump, velvetTex, casePlaqueTex, folioPlaqueTex, hideTex, hideBump } from "./c_tex41";
import { rbox, frameGeo, slabGeo, latheGeo, tubeGeo } from "./c_geo41";

export const CASE = { W: 0.34, D: 0.24, FEET: 0.008, BODY: 0.09, LIP: 0.008 };   // the case
export const FOLIO = { W: 0.32, D: 0.22, H: 0.014 };                              // the folio under it
const CW = 0.3, CD = 0.2;                                                          // the certificates' footprint

const useCaseMats = () => useMemo(() => {
  const side = caseLeatherTex("side", 768, 288), front = caseLeatherTex("front", 1024, 272), top = caseLeatherTex("ftop", 1024, 704);
  const hide = (map, bump) => new THREE.MeshPhysicalMaterial({ map, bumpMap: bump, bumpScale: 0.6, color: "#B4C0D8", roughness: 0.48, sheen: 0.35, sheenColor: new THREE.Color("#5D7AAE"), clearcoat: 0.25, clearcoatRoughness: 0.45, envMapIntensity: 0.45 });
  return {
    side: hide(side, caseLeatherBump("side", 768, 288)), front: hide(front, caseLeatherBump("front", 1024, 272)), ftop: hide(top, caseLeatherBump("ftop", 1024, 704)),
    plain: new THREE.MeshPhysicalMaterial({ map: hideTex(), bumpMap: hideBump(), bumpScale: 0.5, color: "#B4C0D8", roughness: 0.5, envMapIntensity: 0.35 }),
    velvet: new THREE.MeshPhysicalMaterial({ map: velvetTex(), color: "#C8D2F0", roughness: 0.95, sheen: 1.0, sheenRoughness: 0.4, sheenColor: new THREE.Color("#5C78C8"), envMapIntensity: 0.15 }),
    brass: new THREE.MeshStandardMaterial({ color: "#E2C47E", roughness: 0.2, metalness: 1.0, envMapIntensity: 1.25 }),
    brassDk: new THREE.MeshStandardMaterial({ color: "#A9874A", roughness: 0.32, metalness: 1.0, envMapIntensity: 1.0 }),
    plaque: new THREE.MeshStandardMaterial({ map: casePlaqueTex(), roughness: 0.3, metalness: 0.88, envMapIntensity: 1.1 }),
    fplaque: new THREE.MeshStandardMaterial({ map: folioPlaqueTex(), roughness: 0.3, metalness: 0.88, envMapIntensity: 1.1 }),
    cert: new THREE.MeshStandardMaterial({ map: certTex(), roughness: 0.78, envMapIntensity: 0.2 }),
    edges: new THREE.MeshStandardMaterial({ map: edgesTex(), roughness: 0.9, envMapIntensity: 0.1 }),
    paper: new THREE.MeshStandardMaterial({ color: "#EEE8D6", roughness: 0.85 }),
  };
}, []);
const useCaseGeo = () => useMemo(() => {
  const { W, D, BODY, LIP } = CASE;
  // an L corner guard for the (+x, +z) corner at the origin, extruded up (its legs 2 mm proud, 1 mm sunk into the hide)
  const L = (h, leg = 0.028, t = 0.002) => {
    const s = new THREE.Shape();
    // shape (x, y_s) with y_s = −z
    const P = [[t, -t], [t - leg, -t], [t - leg, 0.001], [-0.001, 0.001], [-0.001, -(t - leg)], [t, -(t - leg)]];
    P.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
    const g = new THREE.ExtrudeGeometry(s, { depth: h - 0.002, bevelEnabled: true, bevelThickness: 0.001, bevelSize: 0.0006, bevelSegments: 2 });
    g.rotateX(-Math.PI / 2); g.translate(0, 0.001, 0); g.computeVertexNormals();
    return g;
  };
  return {
    body: rbox(W, BODY, D, 0.006, 3),
    lip: (() => { const g = frameGeo(W + 0.006, D + 0.006, 0.0155, LIP, 0.0018, 0.006); g.rotateX(-Math.PI / 2); return g; })(),
    corner: L(BODY - 0.004),
    foot: latheGeo([[0, 0], [0.009, 0.0005], [0.0125, 0.003], [0.012, 0.006], [0.0085, 0.008], [0, 0.0081]], 32),
    block: new THREE.BoxGeometry(CW, 1, CD),
    pframe: frameGeo(0.25, 0.058, 0.006, 0.005, 0.0012, 0.003),
    pface: slabGeo(0.25 - 0.0124, 0.058 - 0.0124, 0.003, 0.0004, 0.001),
    screw: (() => { const g = new THREE.SphereGeometry(0.0028, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); g.rotateX(Math.PI / 2); return g; })(),
    bail: tubeGeo(Array.from({ length: 13 }, (_, i) => { const a = Math.PI + (i / 12) * Math.PI; return [0.028 * Math.cos(a), 0.022 * Math.sin(a), 0]; }), 0.0028, 40, 10),
    bailPlate: slabGeo(0.016, 0.016, 0.003, 0.0006, 0.004),
    folio: rbox(FOLIO.W, FOLIO.H, FOLIO.D, 0.004, 3),
    fcorner: L(FOLIO.H + 0.001, 0.026),
    fpframe: frameGeo(0.09, 0.05, 0.005, 0.004, 0.001, 0.003),
    fpface: slabGeo(0.09 - 0.01, 0.05 - 0.01, 0.0025, 0.0004, 0.001),
  };
}, []);

/** the certificate block in its case. y0 = the top certificate's height in the case's frame (the block reaches from inside the body). */
const Case = ({ M, G, certTop }) => {
  const { W, D, FEET, BODY, LIP } = CASE;
  const yb = FEET, yt = FEET + BODY;
  const by0 = FEET + 0.05, bh = certTop - by0;
  const blockMats = [M.edges, M.edges, M.cert, M.edges, M.edges, M.edges];
  return (
    <group>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => <mesh key={i} geometry={G.foot} material={M.brass} position={[sx * (W / 2 - 0.03), 0, sz * (D / 2 - 0.03)]} />)}
      {/* the hide-covered body: its top face is the velvet well */}
      <mesh geometry={G.body} material={[M.side, M.side, M.velvet, M.plain, M.front, M.front]} position={[0, yb + BODY / 2, 0]} />
      {/* the moulded brass lip round the open top (3 mm overhang) */}
      <mesh geometry={G.lip} material={M.brass} position={[0, yt + LIP / 2, 0]} />
      {/* the four L corner guards */}
      {[[W / 2, D / 2, 0], [-W / 2, D / 2, -Math.PI / 2], [-W / 2, -D / 2, Math.PI], [W / 2, -D / 2, Math.PI / 2]].map(([x, z, r], i) => (
        <mesh key={"c" + i} geometry={G.corner} material={M.brassDk} position={[x, yb + 0.002, z]} rotation-y={r} />
      ))}
      {/* the certificates in the well: the top certificate at its old height, cream edges standing 13 mm proud of the lip */}
      <mesh geometry={G.block} material={blockMats} position={[0, by0 + bh / 2, 0]} scale={[1, bh, 1]} />
      {/* the front plaque: a bevelled brass frame, the engraved face 2 mm behind its lip, four screws */}
      <group position={[0, yb + BODY * 0.5, D / 2 + 0.0015]}>
        <mesh geometry={G.pframe} material={M.brass} />
        <mesh geometry={G.pface} material={M.plaque} position={[0, 0, 0.0025 - 0.002 - 0.0015]} />
        {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <mesh key={i} geometry={G.screw} material={M.brassDk} position={[sx * (0.125 - 0.003), sy * (0.029 - 0.003), 0.0025]} />)}
      </group>
      {/* a bail handle on each end */}
      {[-1, 1].map((s) => (
        <group key={"h" + s} position={[s * (W / 2 + 0.0015), yb + BODY * 0.62, 0]} rotation-y={s * Math.PI / 2}>
          {[-0.028, 0.028].map((x, i) => <mesh key={i} geometry={G.bailPlate} material={M.brassDk} position={[x, 0, 0]} />)}
          <mesh geometry={G.bail} material={M.brass} position={[0, 0, 0.007]} rotation-x={0.25} />
        </group>
      ))}
    </group>
  );
};
const Folio = ({ M, G }) => {
  const { W, D, H } = FOLIO;
  return (
    <group>
      <mesh geometry={G.folio} material={[M.plain, M.plain, M.ftop, M.plain, M.plain, M.plain]} position={[0, H / 2, 0]} />
      {[[W / 2, D / 2, 0], [-W / 2, D / 2, -Math.PI / 2], [-W / 2, -D / 2, Math.PI], [W / 2, -D / 2, Math.PI / 2]].map(([x, z, r], i) => (
        <mesh key={i} geometry={G.fcorner} material={M.brassDk} position={[x, 0.0004, z]} rotation-y={r} />
      ))}
      {/* a certificate's edge showing from the folio's mouth (the front edge) */}
      <mesh position={[0.05, H * 0.55, D / 2 + 0.002]} material={[M.paper, M.paper, M.cert, M.paper, M.paper, M.paper]}><boxGeometry args={[0.22, 0.0008, 0.016]} /></mesh>
      {/* the 0.5 % plaque on its top, front right */}
      <group position={[0.085, H + 0.0012, 0.05]} rotation-x={-Math.PI / 2}>
        <mesh geometry={G.fpframe} material={M.brass} />
        <mesh geometry={G.fpface} material={M.fplaque} position={[0, 0, 0.002 - 0.0013 - 0.00125]} />
      </group>
    </group>
  );
};

/** the whole object at the stack's place: props { f, x, z, ry, ty (table top), certTop (the top certificate's world height), slide [a, b], dist } */
export const CaseStack = ({ f, x, z, ry, ty, certTop, slide, dist }) => {
  const M = useCaseMats(), G = useCaseGeo();
  const e = ease(f, slide[0], slide[1]);
  const dx = dist * e;
  // it tips over the folio's edge once its centre passes it (dx 0.15 → 0.30) and steps down the folio's 14 mm
  const off = clamp01((dx - 0.15) / 0.15);
  const tip = 0.045 * Math.sin(Math.PI * off);
  const lift = FOLIO.H * (1 - ease(off, 0, 1));
  const y = lift + (CASE.W / 2) * Math.sin(tip);
  const ct = certTop - ty - FOLIO.H;   // the top certificate in the case's own frame (unchanged at rest on the folio)
  return (
    <group position={[x, ty, z]} rotation-y={ry}>
      <Folio M={M} G={G} />
      <group position={[dx, y, 0]} rotation-z={-tip}>
        <Case M={M} G={G} certTop={ct} />
      </group>
      <MovingBlob p={[dx + 0.02, 0.0008, -0.02]} w={CASE.W * 1.3} d={CASE.D * 1.35} k={0.55} kind="rect" />
      <MovingBlob p={[0.012, 0.0007, -0.012]} w={FOLIO.W * 1.15} d={FOLIO.D * 1.2} k={0.4 * clamp01(dx / 0.3)} kind="rect" />
    </group>
  );
};
