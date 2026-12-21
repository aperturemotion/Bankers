// @ts-nocheck
// ★ V47 EquifaxGlitch, builder H — THE EQUIFAX TOWER and its plaza (shared by hook, fund, honest1; SHARED copy for C's skyline).
//   A modern glass office tower: a 36 × 30 m floor plate, a double-height lobby (0–8 m) behind granite-clad columns, thirteen office floors
//   of 4 m (8–60 m) in a unitised curtain wall (vision glass between dark metal spandrel bands at every slab, brushed aluminium mullions every
//   1.5 m, corner fins), a glass crown (60–67 m) carrying the lit EQUIFAX wordmark (3-D channel letters on the front). The glass shows lit
//   office floors at night (ceiling troffers, desks, monitors, blinds) and an overcast sky with faint interiors by day. Around it: the
//   plaza (concrete paving, granite bands and kerbs), the entrance canopy, the monument sign, an outdoor digital display, pole lamps,
//   granite planters, the street, and a city of towers with lit windows closing into the blue fog.
//   mode: "night" | "day".  hole: true leaves the floor-2 front (x −9…9, y 12–16) to the operations room's real glass (heq_ops).
//   Local coords: the tower centred on x = 0, z = 0; its front faces +z (z = 15); ground y = 0.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { canvasTex, rnd } from "./kit";
import { Kit } from "./bld_kit";
import { BODY } from "./fonts3d";
import { pbr, useHeqInvalidate } from "./heq_pbr";
import { Text3D } from "./clean46";

export const TW = { x0: -18, x1: 18, z0: -15, z1: 15, lobby: 8, fl: 4, nf: 13, top: 60, crown: 67 };
export const OPS = { x0: -9, x1: 9, y0: 12, y1: 16, z0: 3, z1: 15 };   // the operations room (floor 2) behind the front facade
export const MONEY = [6.5, 0, 24.5];     // the cash pallet on the plaza (fund)
export const SIGN = [-7.2, 0, 20.2];     // the monument sign (honest1)
export const DISPLAY = [-2.6, 0, 21.4];  // the outdoor digital display (honest1)
export const LAMP = [9.6, 0, 23.2];      // the plaza lamp beside the cash
const EQ_RED = "#C8102E";

// ══ the scene's air: fog density/colour and the sky colour, set every frame while this set is mounted ══════════════════
export const AirAt = ({ mode }) => {
  useFrame(({ scene }) => {
    if (!scene.fog) return;
    if (mode === "day") { scene.fog.density = 0.0052; scene.fog.color.set("#7F9BC2"); if (scene.background?.isColor) scene.background.set("#8EA7CA"); }
    else { scene.fog.density = 0.0045; scene.fog.color.set("#0C2D5C"); if (scene.background?.isColor) scene.background.set("#071D40"); }
  }, -2);
  return null;
};
const skyTex = (mode) => canvasTex("heq_sky_" + mode, 8, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  if (mode === "day") { g.addColorStop(0, "#5C7CAA"); g.addColorStop(0.3, "#7E99C0"); g.addColorStop(0.47, "#A3B6D2"); g.addColorStop(0.52, "#7F9BC2"); g.addColorStop(1, "#7F9BC2"); }
  else { g.addColorStop(0, "#020C1F"); g.addColorStop(0.28, "#06193A"); g.addColorStop(0.44, "#123C74"); g.addColorStop(0.52, "#0C2D5C"); g.addColorStop(1, "#0C2D5C"); }
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  if (mode === "day") { // soft overcast banding
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${0.02 + rnd(i) * 0.03})`; c.fillRect(0, h * (0.08 + rnd(i + 9) * 0.38), w, 3 + rnd(i + 3) * 10); }
  }
});
export const HeqSky = ({ mode }) => {
  const t = useMemo(() => skyTex(mode), [mode]);
  return (<mesh scale={[-1, 1, 1]} userData={{ noShadow: true }}><sphereGeometry args={[420, 48, 32]} /><meshBasicMaterial map={t} side={THREE.BackSide} fog={false} depthWrite={false} toneMapped={false} /></mesh>);
};

// ══ the curtain wall's glass: one big canvas of 16 bays × 8 floors (24 m × 32 m), lit interiors at night, sky by day ═════
const FPX = 512, BPX = 128;   // px per floor (4 m), per bay (1.5 m)
const facadeTex = (mode) => {
  const t = canvasTex("heq_facade_" + mode, 16 * BPX, 8 * FPX, (c, w, h) => {
    const visTop = Math.round(((4 - 3.55) / 4) * FPX), visBot = Math.round(((4 - 0.45) / 4) * FPX);
    c.fillStyle = "#0A1220"; c.fillRect(0, 0, w, h);
    // per floor: how lit it is (night) — whole floors lit, a few partly, a few dark
    const level = [1, 0.85, 0.15, 1, 0.55, 1, 0.0, 0.9];
    for (let fl = 0; fl < 8; fl++) {
      const y0 = (7 - fl) * FPX, vy0 = y0 + visTop, vy1 = y0 + visBot, vh = vy1 - vy0;
      for (let b = 0; b < 16; b++) {
        const x0 = b * BPX, s = fl * 31 + b * 7 + (mode === "day" ? 500 : 0);
        if (mode === "day") {
          // glass reflecting an overcast sky: a vertical gradient, each pane its own slight tint (real unitised panes differ), faint interior
          const k = rnd(s) * 0.08 - 0.04;
          const g = c.createLinearGradient(0, vy0, 0, vy1);
          g.addColorStop(0, `rgb(${160 + k * 300},${178 + k * 280},${203 + k * 200})`); g.addColorStop(0.55, `rgb(${118 + k * 300},${138 + k * 280},${168 + k * 200})`); g.addColorStop(1, `rgb(${86 + k * 300},${103 + k * 280},${130 + k * 200})`);
          c.fillStyle = g; c.fillRect(x0, vy0, BPX, vh);
          // reflections of neighbouring towers (soft dark verticals), a cloud streak
          if (rnd(s + 3) < 0.45) { c.fillStyle = `rgba(40,58,86,${0.12 + rnd(s + 4) * 0.12})`; c.fillRect(x0 + rnd(s + 5) * BPX * 0.6, vy0 + vh * 0.35, BPX * (0.2 + rnd(s + 6) * 0.4), vh * 0.65); }
          // the interior behind: ceiling lights as faint rows, desk band, blinds on some panes
          c.fillStyle = "rgba(230,238,248,0.10)"; for (let r = 0; r < 3; r++) c.fillRect(x0 + 6, vy0 + 8 + r * 12, BPX - 12, 4);
          c.fillStyle = "rgba(20,30,46,0.18)"; c.fillRect(x0, vy0 + vh * 0.62, BPX, vh * 0.18);
          if (rnd(s + 7) < 0.3) { const bl = vh * (0.2 + rnd(s + 8) * 0.5); for (let y = vy0; y < vy0 + bl; y += 7) { c.fillStyle = "rgba(215,222,232,0.55)"; c.fillRect(x0, y, BPX, 5); } }
        } else {
          const lit = rnd(s) < level[fl];
          if (lit) {
            const warm = rnd(s + 1) < 0.25;
            const g = c.createLinearGradient(0, vy0, 0, vy1);
            g.addColorStop(0, warm ? "#F4E3C4" : "#E6EEF8"); g.addColorStop(0.18, warm ? "#D9BE92" : "#BBCBE0"); g.addColorStop(0.55, warm ? "#8F7656" : "#6E85A6"); g.addColorStop(1, warm ? "#4A3C2C" : "#33435E");
            c.fillStyle = g; c.fillRect(x0, vy0, BPX, vh);
            // ceiling troffers in perspective rows (brighter, near the top)
            for (let r = 0; r < 4; r++) { const yy = vy0 + 6 + r * (10 - r * 1.6), ww = BPX * (0.26 - r * 0.04); for (let q = 0; q < 2; q++) { c.fillStyle = `rgba(255,255,255,${0.95 - r * 0.18})`; c.fillRect(x0 + BPX * (0.18 + q * 0.42) + r * 3, yy, ww, 3.5 - r * 0.6); } }
            // the core wall and a door far back
            c.fillStyle = warm ? "rgba(120,92,60,0.35)" : "rgba(70,90,120,0.35)"; c.fillRect(x0, vy0 + vh * 0.3, BPX, vh * 0.32);
            // desks (a dark band), monitors (small glows), chair backs
            const dy = vy0 + vh * 0.66; c.fillStyle = "rgba(18,24,34,0.9)"; c.fillRect(x0, dy, BPX, vh * 0.07);
            c.fillStyle = "rgba(30,36,46,0.95)"; c.fillRect(x0 + 4, dy + vh * 0.07, 6, vh * 0.27); c.fillRect(x0 + BPX - 10, dy + vh * 0.07, 6, vh * 0.27);
            for (let m = 0; m < 3; m++) if (rnd(s + 20 + m) < 0.7) { const mx = x0 + 10 + m * 38 + rnd(s + 30 + m) * 10; c.fillStyle = "#9EC6FF"; c.fillRect(mx, dy - vh * 0.1, 22, vh * 0.085); c.fillStyle = "#20262F"; c.fillRect(mx + 9, dy - vh * 0.015, 4, vh * 0.015); }
            for (let m = 0; m < 2; m++) if (rnd(s + 40 + m) < 0.6) { c.fillStyle = "rgba(12,16,24,0.92)"; const cx = x0 + 22 + m * 60 + rnd(s + 41) * 14; c.fillRect(cx - 13, dy + vh * 0.075, 26, vh * 0.1); c.fillRect(cx - 2, dy + vh * 0.175, 4, vh * 0.08); }   // a chair pushed in under the desk
            if (rnd(s + 9) < 0.25) { const bl = vh * (0.15 + rnd(s + 10) * 0.35); for (let y = vy0; y < vy0 + bl; y += 7) { c.fillStyle = "rgba(240,236,226,0.6)"; c.fillRect(x0, y, BPX, 5); } }
          } else {
            const g = c.createLinearGradient(x0, vy0, x0 + BPX, vy1); g.addColorStop(0, "#14243C"); g.addColorStop(0.5, "#0B1628"); g.addColorStop(1, "#08101E");
            c.fillStyle = g; c.fillRect(x0, vy0, BPX, vh);
            if (rnd(s + 2) < 0.12) { c.fillStyle = "rgba(120,170,255,0.5)"; c.fillRect(x0 + 40, vy0 + vh * 0.6, 20, 9); }   // a screen left on
          }
          // a faint sky reflection on every pane (the glass is a mirror at night too)
          const rg = c.createLinearGradient(x0, vy0, x0 + BPX * 0.7, vy1); rg.addColorStop(0, "rgba(140,170,220,0.10)"); rg.addColorStop(0.4, "rgba(140,170,220,0)"); c.fillStyle = rg; c.fillRect(x0, vy0, BPX, vh);
        }
      }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
// a vertical plane of glass from (a0, y0) to (a1, y1) on one face; u from a (metres along the face) + off, v from y
const glassPlane = (face, a0, a1, y0, y1, off) => {
  const g = new THREE.PlaneGeometry(1, 1);
  const P = g.attributes.position, U = g.attributes.uv;
  for (let i = 0; i < P.count; i++) {
    const a = P.getX(i) + 0.5, b = P.getY(i) + 0.5;
    const A = a0 + (a1 - a0) * a, Y = y0 + (y1 - y0) * b;
    U.setXY(i, (A + off) / 24, (Y - TW.lobby) / 32);
    if (face === "front") P.setXYZ(i, A, Y, TW.z1);
    else if (face === "back") P.setXYZ(i, -A, Y, TW.z0);
    else if (face === "right") P.setXYZ(i, TW.x1, Y, -A);
    else P.setXYZ(i, TW.x0, Y, A);
  }
  g.computeVertexNormals();
  return g;
};

// ══ the tower ════════════════════════════════════════════════════════════════════════════════════════════════════════
export const Tower = ({ mode = "night", hole = false }) => {
  useHeqInvalidate();
  const geo = useMemo(() => {
    const k = new Kit();
    const L = [];
    for (let i = 0; i <= TW.nf; i++) L.push(TW.lobby + i * TW.fl);
    // spandrel bands at every slab line, all four faces (the side bands 4 mm shorter: no coplanar corner tops)
    for (const y of L) {
      k.box("span", 36.24, 0.9, 0.14, 0, y, TW.z1 + 0.07);
      k.box("span", 36.24, 0.9, 0.14, 0, y, TW.z0 - 0.07);
      k.box("span", 0.14, 0.896, 30.0, TW.x1 + 0.07, y, 0);
      k.box("span", 0.14, 0.896, 30.0, TW.x0 - 0.07, y, 0);
      // the spandrel's drip edge (a thin aluminium nose under each band)
      k.box("mull", 36.3, 0.05, 0.2, 0, y - 0.47, TW.z1 + 0.1);
    }
    // mullions every 1.5 m (proud 0.22 m), all faces, 8 → 60 m
    const H = TW.top - TW.lobby, yc = (TW.top + TW.lobby) / 2;
    for (let i = 0; i <= 24; i++) { const x = TW.x0 + i * 1.5; k.box("mull", 0.07, H, 0.22, x, yc, TW.z1 + 0.11); k.box("mull", 0.07, H, 0.22, x, yc, TW.z0 - 0.11); }
    for (let i = 0; i <= 20; i++) { const z = TW.z0 + i * 1.5; k.box("mull", 0.22, H, 0.07, TW.x1 + 0.11, yc, z); k.box("mull", 0.22, H, 0.07, TW.x0 - 0.11, yc, z); }
    // corner fins (dark, 0.5 m), the roof parapet of the office block
    for (const [x, z] of [[TW.x0, TW.z0], [TW.x0, TW.z1], [TW.x1, TW.z0], [TW.x1, TW.z1]]) k.box("span", 0.5, TW.crown - 0.4, 0.5, x, (TW.crown - 0.4) / 2 + 0.2, z);
    // the crown: set back 1 m, its own glass (built below), a dark sign band on the front, the parapet cap
    k.box("span", 34.4, 0.35, 28.4, 0, TW.top + 0.6, 0);      // the crown's floor ledge
    k.box("mull", 34.6, 0.3, 28.6, 0, TW.crown + 0.15, 0);    // the cap
    k.box("span", 30, 5.0, 0.3, 0, TW.top + 3.8, TW.z1 - 0.85);  // the sign band (dark), its face at z 14.3
    k.box("roof", 34, 0.2, 28, 0, TW.crown + 0.4, 0);
    // rooftop plant: a cooling tower, a lift overrun, a window-cleaning gantry rail
    k.box("roof", 8, 3.4, 6, -7, TW.crown + 2.2, -5); k.box("roof", 5, 4.2, 5, 8, TW.crown + 2.6, -6);
    k.box("mull", 30, 0.2, 0.2, 0, TW.crown + 1.2, 12.5); k.box("mull", 0.2, 0.2, 25, 14.5, TW.crown + 1.2, 0); k.box("mull", 0.2, 0.2, 25, -14.5, TW.crown + 1.2, 0);
    // ── the lobby: granite-clad columns on the front line, the glass line set back 1 m, the soffit, the canopy ──
    for (let i = 0; i <= 6; i++) { const x = TW.x0 + 0.3 + i * (35.4 / 6); k.box("gran", 0.7, TW.lobby - 0.45, 0.7, x, (TW.lobby - 0.45) / 2, TW.z1 - 0.35); }
    k.box("span", 36.3, 0.5, 1.2, 0, TW.lobby - 0.25 - 0.45, TW.z1 - 0.5);     // the soffit band over the lobby glass
    for (let i = 0; i <= 12; i++) { const x = TW.x0 + i * 3; k.box("mull", 0.1, TW.lobby - 0.95, 0.16, x, (TW.lobby - 0.95) / 2, TW.z1 - 1.0); }
    k.box("mull", 36, 0.12, 0.16, 0, 3.4, TW.z1 - 1.0);                         // the transom
    k.box("mull", 36, 0.1, 0.2, 0, 0.05, TW.z1 - 1.0);                          // the sill
    // the canopy over the doors (steel, 9 × 3.4 m), its fascia, two steel tie rods to the facade
    k.box("mull", 9.2, 0.26, 3.6, 0, 4.6, TW.z1 + 0.8); k.box("span", 9.24, 0.5, 0.08, 0, 4.6, TW.z1 + 2.62);
    // the entrance: a revolving door drum each side of a pair of swing doors
    for (const x of [-3.0, 3.0]) {
      const drum = new THREE.CylinderGeometry(1.25, 1.25, 0.25, 48); k.add("mull", drum, [x, 2.55, TW.z1 - 1.0]); k.add("mull", drum, [x, 0.06, TW.z1 - 1.0]);
      for (let q = 0; q < 4; q++) k.box("mull", 2.4, 0.05, 0.05, x, 2.4 - q * 0.0, TW.z1 - 1.0, q * Math.PI / 4 + 0.3);
      // the drum's curved-glass frame (16 slim posts round the rim), the central shaft, the wings' outer stiles
      for (let q = 0; q < 16; q++) { const a = (q / 16) * Math.PI * 2; k.box("mull", 0.045, 2.3, 0.045, x + 1.22 * Math.cos(a), 1.3, TW.z1 - 1.0 + 1.22 * Math.sin(a)); }
      k.add("mull", new THREE.CylinderGeometry(0.07, 0.07, 2.3, 48), [x, 1.3, TW.z1 - 1.0]);
      for (let q = 0; q < 8; q++) { const b = q * Math.PI / 4 + 0.3; k.box("mull", 0.05, 2.3, 0.05, x + 1.12 * Math.cos(b), 1.3, TW.z1 - 1.0 - 1.12 * Math.sin(b)); }
    }
    for (const x of [-0.95, 0, 0.95]) k.box("mull", 0.08, 2.5, 0.12, x, 1.25, TW.z1 - 0.98);
    k.box("mull", 1.9, 0.1, 0.12, 0, 2.5, TW.z1 - 0.98);
    return k.build(null, {});
  }, []);
  const mats = useMemo(() => ({
    span: pbr("Metal009", { tile: 2, world: true, tint: "#3A4656", metal: 0.65, rough: 0.7, nScale: 0.6 }),
    mull: pbr("Metal009", { tile: 1.5, world: true, tint: "#B7C2CF", metal: 0.85, rough: 0.55, nScale: 0.5 }),
    gran: pbr("granite_tile", { tile: 1.2, world: true, tint: "#C9CDD3" }),
    roof: pbr("concrete_floor_02", { tile: 3, world: true, tint: "#77808C" }),
  }), []);
  // the glass (one material per mode)
  const glass = useMemo(() => {
    const t = facadeTex(mode);
    return mode === "day"
      ? new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: "#FFFFFF", emissiveIntensity: 0.32, roughness: 0.06, metalness: 0.4, envMapIntensity: 0.7 })
      : new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: "#FFFFFF", emissiveIntensity: 0.95, roughness: 0.1, metalness: 0.3, envMapIntensity: 0.18 });
  }, [mode]);
  const glassGeo = useMemo(() => {
    const gs = [];
    const yA = TW.lobby, yB = TW.top;
    if (hole) {
      gs.push(glassPlane("front", -18, 18, yA, OPS.y0, 0), glassPlane("front", -18, 18, OPS.y1, yB, 0));
      gs.push(glassPlane("front", -18, OPS.x0, OPS.y0, OPS.y1, 0), glassPlane("front", OPS.x1, 18, OPS.y0, OPS.y1, 0));
    } else gs.push(glassPlane("front", -18, 18, yA, yB, 0));
    gs.push(glassPlane("back", -18, 18, yA, yB, 7.5), glassPlane("right", -15, 15, yA, yB, 13.5), glassPlane("left", -15, 15, yA, yB, 4.5));
    // the crown glass (set back 1 m): its own planes, the same canvas
    const cr = (face, a0, a1, d) => { const g = glassPlane(face, a0, a1, TW.top + 0.8, TW.crown, 3); g.translate(0, 0, 0); return { g, d }; };
    const crown = [cr("front", -17, 17), cr("back", -17, 17), cr("right", -14, 14), cr("left", -14, 14)];
    crown[0].g.translate(0, 0, -1); crown[1].g.translate(0, 0, 1); crown[2].g.translate(-1, 0, 0); crown[3].g.translate(1, 0, 0);
    return [...gs, ...crown.map((c) => c.g)];
  }, [hole]);
  return (
    <group>
      {geo.map((b, i) => <mesh key={i} geometry={b.geometry} material={mats[b.key]} userData={{ noShadow: true }} />)}
      {glassGeo.map((g, i) => <mesh key={"g" + i} geometry={g} material={glass} userData={{ noShadow: true }} />)}
      <CrownSign mode={mode} />
      <Lobby mode={mode} />
    </group>
  );
};

// ── the crown wordmark: 3-D channel letters, white faces lit from inside at night, white by day (Equifax red only on white: the monument) ──
const CrownSign = ({ mode }) => {
  const night = mode !== "day";
  return (
    <group position={[0, TW.top + 3.8, TW.z1 - 0.6]}>
      <Text3D text="EQUIFAX" size={4.2} depth={0.35} bevel={0.03} weight={800} color={night ? "#F4F8FF" : "#F2F4F7"} metalness={0.05} roughness={0.4}
        emissive={night ? "#FFFFFF" : "#000000"} emissiveIntensity={night ? 1.25 : 0} castShadow={false} />
    </group>
  );
};

// ── the lobby behind the glass: stone floor, a granite back wall with the wordmark, the reception desk, the ceiling with downlights ──
const lobbyWordTex = () => canvasTex("heq_lobbyword", 2048, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.fillStyle = "#F4F6F8"; c.textAlign = "center"; c.textBaseline = "middle";
  if ("letterSpacing" in c) c.letterSpacing = "18px";
  c.font = `800 300px ${BODY}`; c.fillText("EQUIFAX", w / 2, h / 2 + 10);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const Lobby = ({ mode }) => {
  const night = mode !== "day";
  const m = useMemo(() => ({
    floor: pbr("Marble012", { tile: 2.4, world: true, tint: "#D7DADF", rough: 0.6 }),
    wall: pbr("granite_tile", { tile: 1.6, world: true, tint: "#8B8F97" }),
    ceil: pbr("painted_plaster_wall", { tile: 3, world: true, tint: "#E9ECEF" }),
    desk: pbr("grey_oak_veneer_01", { tile: 1.2, world: true, tint: "#B9A58C" }),
    top: pbr("granite_tile", { tile: 0.9, world: true, tint: "#E2E4E7" }),
    glass: new THREE.MeshStandardMaterial({ color: "#9FB6D2", transparent: true, opacity: night ? 0.16 : 0.42, roughness: 0.05, metalness: 0.6, envMapIntensity: night ? 0.3 : 1.0, depthWrite: false }),
    down: new THREE.MeshBasicMaterial({ color: night ? "#FFF1DC" : "#F5F0E6" }),
    word: new THREE.MeshStandardMaterial({ map: lobbyWordTex(), transparent: false, alphaTest: 0.5, color: "#FFFFFF", emissive: "#FFFFFF", emissiveMap: lobbyWordTex(), emissiveIntensity: night ? 0.9 : 0.25, roughness: 0.4 }),
  }), [night]);
  const downs = useMemo(() => { const o = []; for (let x = -16.5; x <= 16.5; x += 3) for (let z = 5; z <= 12.5; z += 2.5) o.push([x, z]); return o; }, []);
  const zg = TW.z1 - 1.0;
  return (
    <group>
      <mesh material={m.floor} position={[0, 0.012, (3 + zg) / 2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[36, zg - 3]} /></mesh>
      <mesh material={m.wall} position={[0, 3.6, 3]}><planeGeometry args={[36, 7.2]} /></mesh>
      <mesh material={m.ceil} position={[0, 7.2, (3 + zg) / 2]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[36, zg - 3]} /></mesh>
      {downs.map(([x, z], i) => <mesh key={i} material={m.down} position={[x, 7.19, z]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[0.13, 48]} /></mesh>)}
      {/* the wordmark on the back wall (white letters on dark granite), and the reception desk under it */}
      <mesh material={m.word} position={[4.5, 4.6, 3.012]}><planeGeometry args={[6.4, 1.6]} /></mesh>
      <group position={[4.5, 0, 5.2]}>
        <mesh material={m.desk} position={[0, 0.52, 0]}><boxGeometry args={[5.2, 1.04, 0.7]} /></mesh>
        <mesh material={m.top} position={[0, 1.07, 0.04]}><boxGeometry args={[5.3, 0.06, 0.82]} /></mesh>
      </group>
      {/* the lobby glass (one transparent layer, set back 1 m behind the columns) */}
      <mesh material={m.glass} position={[0, 3.7, zg + 0.01]} userData={{ noShadow: true }}><planeGeometry args={[36, 7.4]} /></mesh>
    </group>
  );
};

// ══ the plaza and the street ═════════════════════════════════════════════════════════════════════════════════════════
export const Plaza = ({ mode = "night" }) => {
  useHeqInvalidate();
  const night = mode !== "day";
  const m = useMemo(() => ({
    pave: pbr("concrete_pavement", { tile: 2.4, world: true, tint: night ? "#A6ADB8" : "#C2C7CE" }),
    gran: pbr("granite_tile", { tile: 1.4, world: true, tint: "#9CA1A9" }),
    asph: pbr("asphalt_02", { tile: 4, world: true, tint: "#8A8F99", wet: night ? 0.35 : 0 }),
    pole: pbr("Metal009", { tile: 1, world: true, tint: "#3B434E", metal: 0.8, rough: 0.6 }),
    head: new THREE.MeshBasicMaterial({ color: night ? "#FFE2B0" : "#D8D2C6" }),
    soil: new THREE.MeshStandardMaterial({ color: "#2E2A24", roughness: 1 }),
    paint: new THREE.MeshStandardMaterial({ color: "#D9DCE0", roughness: 0.7 }),
  }), [night]);
  const kit = useMemo(() => {
    const k = new Kit();
    // granite bands across the paving (every 6 m) and a granite kerb round the plaza, the tower's granite plinth course
    for (let z = 18; z <= 42; z += 6) k.box("gran", 60, 0.03, 0.4, 0, 0.015, z);
    for (let x = -24; x <= 24; x += 8) k.box("gran", 0.4, 0.032, 28, x, 0.016, 30);
    k.box("gran", 120, 0.16, 0.35, 0, 0.08, 45.2);   // the kerb
    // granite planters with soil, along the plaza's sides
    for (const [x, z] of [[-13, 26], [-13, 36], [13, 31], [13, 40], [-4, 39], [4, 39]]) {
      k.box("gran", 3.2, 0.62, 0.15, x, 0.31, z - 0.575); k.box("gran", 3.2, 0.62, 0.15, x, 0.31, z + 0.575);
      k.box("gran", 0.15, 0.618, 1.0, x - 1.525, 0.309, z); k.box("gran", 0.15, 0.618, 1.0, x + 1.525, 0.309, z);
      k.box("soil", 2.9, 0.5, 1.0, x, 0.3, z);
    }
    // bollards along the kerb
    for (let x = -22; x <= 22; x += 2.75) k.add("pole", new THREE.CylinderGeometry(0.1, 0.11, 0.9, 32), [x, 0.45, 44.4]);
    // the street's lane paint (dashes) and the far kerb
    for (let x = -100; x <= 100; x += 6) k.box("paint", 3, 0.01, 0.15, x, 0.005, 52);
    k.box("gran", 240, 0.16, 0.35, 0, 0.08, 59);
    return k.build(null, {});
  }, []);
  // pole lamps round the plaza (a slender pole, an arm, a flat LED head with its lit lens)
  const lamps = [[LAMP[0], LAMP[2]], [-11, 23], [-11, 33], [11, 33], [-11, 43], [11, 43]];
  return (
    <group>
      <mesh material={m.pave} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 30]}><planeGeometry args={[400, 30]} /></mesh>
      <mesh material={m.pave} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, -92.5]}><planeGeometry args={[400, 215]} /></mesh>
      <mesh material={m.asph} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.004, 52]}><planeGeometry args={[400, 14]} /></mesh>
      <mesh material={m.pave} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.006, 160]}><planeGeometry args={[400, 202]} /></mesh>
      {kit.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} />)}
      {lamps.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh material={m.pole} position={[0, 0.15, 0]}><cylinderGeometry args={[0.2, 0.24, 0.3, 32]} /></mesh>
          <mesh material={m.pole} position={[0, 3.0, 0]}><cylinderGeometry args={[0.055, 0.075, 5.8, 32]} /></mesh>
          <mesh material={m.pole} position={[x > 0 ? -0.35 : 0.35, 5.86, 0]}><boxGeometry args={[0.8, 0.06, 0.08]} /></mesh>
          <mesh material={m.pole} position={[x > 0 ? -0.75 : 0.75, 5.84, 0]}><boxGeometry args={[0.62, 0.1, 0.32]} /></mesh>
          <mesh material={m.head} position={[x > 0 ? -0.75 : 0.75, 5.785, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[0.52, 0.24]} /></mesh>
        </group>
      ))}
      {night && lamps.map(([x, z], i) => <Pool key={"p" + i} position={[x + (x > 0 ? -0.75 : 0.75), 0.02, z]} r={4.2} opacity={0.32} />)}
      <MonumentSign mode={mode} />
    </group>
  );
};
const poolTex = () => canvasTex("heq_pool", 256, 256, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.3, "rgba(255,255,255,0.5)"); g.addColorStop(0.65, "rgba(255,255,255,0.12)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
export const Pool = ({ position, r = 3, opacity = 0.3, color = "#FFC98A" }) => {
  const t = useMemo(poolTex, []);
  return (<mesh position={position} rotation={[-Math.PI / 2, 0, 0]} scale={[r * 2, r * 2, 1]} renderOrder={2} userData={{ noShadow: true }}>
    <planeGeometry args={[1, 1]} /><meshBasicMaterial map={t} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
  </mesh>);
};
// a soft contact shadow (multiplied darkening) under an object
const shadeTex = () => canvasTex("heq_shade", 256, 256, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, w * 0.18, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(0,0,0,0.85)"); g.addColorStop(0.55, "rgba(0,0,0,0.35)"); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
export const Contact = ({ position, w, d, opacity = 0.6 }) => {
  const t = useMemo(shadeTex, []);
  return (<mesh position={position} rotation={[-Math.PI / 2, 0, 0]} scale={[w, d, 1]} renderOrder={1} userData={{ noShadow: true }}>
    <planeGeometry args={[1, 1]} /><meshBasicMaterial map={t} color="#000000" transparent opacity={opacity} depthWrite={false} polygonOffset polygonOffsetFactor={-1} />
  </mesh>);
};

// ── the monument sign by the entrance: a granite slab on a plinth, an inset white enamel panel, red EQUIFAX letters (the brand on white) ──
const MonumentSign = ({ mode }) => {
  const m = useMemo(() => ({
    gran: pbr("granite_tile", { tile: 0.8, world: true, tint: "#6E737B" }),
    base: pbr("granite_tile", { tile: 0.8, world: true, tint: "#4C5058" }),
    panel: new THREE.MeshStandardMaterial({ color: "#F3F4F5", roughness: 0.32, metalness: 0.05 }),
  }), []);
  return (
    <group position={SIGN}>
      <mesh material={m.base} position={[0, 0.12, 0]}><boxGeometry args={[3.0, 0.24, 0.8]} /></mesh>
      <mesh material={m.gran} position={[0, 0.24 + 0.62, 0]}><boxGeometry args={[2.7, 1.24, 0.56]} /></mesh>
      <mesh material={m.gran} position={[0, 1.5 + 0.03, 0]}><boxGeometry args={[2.78, 0.06, 0.62]} /></mesh>
      <mesh material={m.panel} position={[0, 0.86, 0.285]}><boxGeometry args={[2.3, 0.8, 0.02]} /></mesh>
      <Text3D text="EQUIFAX" size={0.36} depth={0.03} bevel={0.003} weight={800} color={EQ_RED} roughness={0.38} metalness={0.05} position={[0, 0.86, 0.312]} />
      <Contact position={[0, 0.006, 0]} w={3.6} d={1.5} opacity={0.55} />
      {mode !== "day" && <Pool position={[0, 0.02, 0.9]} r={1.4} opacity={0.25} color="#E8EEFF" />}
    </group>
  );
};

// ══ the city around: blocks of towers with lit windows (night) or glass/concrete fronts (day), roof plant, street lights ═══
const cityTex = (mode) => {
  const t = canvasTex("heq_city_" + mode, 1024, 1024, (c, w, h) => {
    // 16 columns × 8 storeys per 24 m: per window a lit/dark pane between concrete piers
    const cw = w / 16, rh = h / 8;
    c.fillStyle = mode === "day" ? "#8E98A6" : "#161C26"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let q = 0; q < 16; q++) {
      const s = r * 17 + q * 5 + (mode === "day" ? 900 : 0), x = q * cw + 5, y = r * rh + 10, ww = cw - 10, hh = rh - 22;
      if (mode === "day") { const k = rnd(s) * 30; c.fillStyle = `rgb(${92 + k},${108 + k},${130 + k})`; c.fillRect(x, y, ww, hh); c.fillStyle = "rgba(255,255,255,0.12)"; c.fillRect(x, y, ww, hh * 0.3); }
      else {
        const v = rnd(s);
        c.fillStyle = v < 0.34 ? (rnd(s + 1) < 0.5 ? "#F2D7A6" : "#DCE6F4") : v < 0.42 ? "#8FA9CF" : "#0B111B";
        c.fillRect(x, y, ww, hh);
        if (v < 0.34) { c.fillStyle = "rgba(60,40,20,0.25)"; c.fillRect(x, y + hh * 0.7, ww, hh * 0.3); }
      }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
export const City = ({ mode = "night", seed = 3 }) => {
  useHeqInvalidate();
  const night = mode !== "day";
  const built = useMemo(() => {
    const k = new Kit(), lights = [];
    // a street grid of 40 m blocks with 16 m streets; the tower's own block and the approach corridor kept lower
    for (let bx = -6; bx <= 6; bx++) for (let bz = -6; bz <= 6; bz++) {
      const cx = bx * 56, cz = bz * 56;
      if (Math.abs(cx) < 40 && Math.abs(cz) < 40) continue;                       // the Equifax block and plaza
      const R = (q) => rnd(seed * 1000 + bx * 37 + bz * 101 + q);
      const dist = Math.hypot(cx, cz);
      if (dist > 330) continue;
      const corridor = cz > 30 && Math.abs(cx) < 70;                               // under the hook's approach: low-rise
      const n = 1 + Math.floor(R(1) * 3);
      for (let i = 0; i < n; i++) {
        const w = 14 + R(i * 3 + 2) * 20, d = 14 + R(i * 3 + 3) * 20;
        const ox = (R(i * 5 + 4) - 0.5) * (40 - w), oz = (R(i * 5 + 5) - 0.5) * (40 - d);
        let hgt = corridor ? (cz < 100 ? 12 + R(i + 6) * 10 : 14 + R(i + 6) * 26) : 24 + R(i + 6) * (dist < 150 ? 70 : 120);   // the row across the street stays under the hook's descent
        hgt = Math.round(hgt / 3) * 3;
        const x = cx + ox, z = cz > 0 && cz < 100 ? Math.max(cz + oz, 60 + d / 2) : cz + oz;   // the first row across the street starts beyond its far kerb
        k.boxF("win", w, hgt, d, x, hgt / 2, z, "py ny");
        k.box("roof", w + 0.4, 0.5, d + 0.4, x, hgt + 0.25, z);
        if (R(i + 30) < 0.7) k.box("plant", w * 0.3, 2.4, d * 0.3, x + w * 0.15, hgt + 1.7, z - d * 0.1);
      }
      // street lights along the block's front kerb
      for (let q = 0; q < 4; q++) lights.push([cx - 18 + q * 12, 6, cz + 28]);
    }
    return { geo: k.build(null, { win: 1 / 24, roof: 1 / 6, plant: 1 / 3 }), lights };
  }, []);
  const m = useMemo(() => {
    const t = cityTex(mode);
    return {
      win: night ? new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: "#FFFFFF", emissiveIntensity: 0.85, roughness: 0.5, metalness: 0.1 })
                 : new THREE.MeshStandardMaterial({ map: t, roughness: 0.35, metalness: 0.25 }),
      roof: pbr("concrete_floor_02", { tile: 6, world: true, tint: night ? "#3E4652" : "#8C939D" }),
      plant: pbr("Metal009", { tile: 3, world: true, tint: night ? "#3A424D" : "#9AA3AE", metal: 0.6 }),
    };
  }, [night]);
  const lamps = useMemo(() => {
    if (!night) return null;
    const g = new THREE.SphereGeometry(0.35, 12, 8);
    const im = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: "#FFCC88" }), built.lights.length);
    built.lights.forEach((p, i) => im.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p[0], p[1], p[2])));
    im.instanceMatrix.needsUpdate = true; im.userData.noShadow = true;
    return im;
  }, [night]);
  return (
    <group>
      {built.geo.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} userData={{ noShadow: true }} />)}
      {lamps && <primitive object={lamps} />}
    </group>
  );
};
