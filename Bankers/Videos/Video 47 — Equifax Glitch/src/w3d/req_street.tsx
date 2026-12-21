// @ts-nocheck
// ★ V47 rev 2 builder R1 — STREET station (454–565) is now ONE PLACE: the kitchen table where the applications lie (Timur, 2026-12-21:
//   "the scene … which shows a house for sale, is just should not be there. Delete it fully and just right away start from the scene where it
//   says about the loan application"). A lived-in kitchen at evening: plank floor, a woven rug, a solid walnut table with turned legs and
//   upholstered chairs, base and wall cabinets with a tiled backsplash, a pendant lamp. On the table, one by one:
//     · the LOAN APPLICATION (a real form: lender mark, sections, labelled fields, check boxes, the credit-report authorisation, a signature)
//       with a pen on it — there from the first frame;
//     · "loans," (490): a credit card slides onto the form (ISO rounded card, chip, embossed sample number);
//     · "insurance" (508): the INSURANCE application slides in beside it (real form: vehicles, coverage table, consumer report notice);
//     · "other services." (530 → 556): three smaller real forms are set down from the top one by one, each with its object —
//       VEHICLE LEASE + a car key fob, RENTAL APPLICATION + house keys, WIRELESS SERVICE + a smartphone (lock screen lit).
//   Local coords (origin RQ.street): ground/floor y 0; the table centred at TABLE; +z toward the camera.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { B, Cyl, Blob, T, TN, S, planeG } from "./r1eq_kit";
import { loanTex, insTex, leaseTex, rentalTex, phoneTex, LETTER, HALF } from "./r1eq_print";
import { PaperSheet, CreditCard, Phone, KeyFob, HouseKeys, Pen } from "./r1eq_props";
import { easeOut, ease } from "./kit";
import { wAt } from "./windows";

export const TABLE = { x: 1.85, z: -0.95, w: 1.6, d: 0.95, top: 0.76 };
const TY = TABLE.top;
// paper layers (each its own height, ≥ 0.5 mm apart where they could overlap)
export const LAY = {
  loan: { p: [1.70, TY + 0.0004, -0.86], ry: 0.03 },
  card: { p: [1.752, TY + 0.0014, -0.835], ry: -0.22 },
  pen: { p: [1.652, TY + 0.0012, -0.765], ry: 0.55 },   // ★ F2: in from the edge so the wide shot never cuts it
  ins: { p: [1.94, TY + 0.0014, -0.885], ry: -0.05 },
  // ★ F2: a portrait layout — two small forms above the loan / insurance pair, the wireless form below them (toward the camera), so the
  //   wide shot's 9:16 frame is filled top to bottom with papers instead of a bare third of table
  lease: { p: [1.70, TY + 0.0004, -1.125], ry: 0.06 },
  rental: { p: [1.915, TY + 0.0004, -1.13], ry: -0.05 },
  wire: { p: [1.83, TY + 0.0004, -0.6], ry: 0.04 },
};
/** the beat frames (all from the take's words) */
export const TS = () => {
  const loans = wAt("loans", 480), ins = wAt("insurance", 500), other = wAt("other", 520), serv = wAt("services", other);
  return { loans, ins, other, serv, card: loans - 6, insIn: ins - 4, s1: other - 3, s2: other + 6, s3: serv + 6 };
};

// ── materials ─────────────────────────────────────────────────────────────────────────────────────
const tableMat = (tile, o) => { const m = T("wood_table_001_2k", tile, o).clone(); m.roughnessMap = null; m.roughness = o.r2; return m; };
const M = () => ({
  floor: T("plank_flooring_04", 1.6, { color: "#C9AE8C" }),
  rug: T("Carpet012", 0.7, { color: "#9FB0C8", rough: 1 }),
  table: tableMat(0.9, { color: "#C9B5A2", ns: 0.8, r2: 0.62 }),
  tableEnd: tableMat(0.5, { color: "#B29C88", rot: Math.PI / 2, r2: 0.7 }),
  plaster: T("painted_plaster_wall", 1.5, { color: "#DCE3EC" }),
  tile: T("interior_tiles", 0.6, { color: "#E9EEF2", rough: 0.4 }),
  cab: TN("grey_oak_veneer_01", 0.8, "#2F4A6B", { rough: 0.55, ns: 0.5 }),
  cabFrame: TN("grey_oak_veneer_01", 0.8, "#294260", { rough: 0.6, ns: 0.5 }),
  counter: T("marble_01", 1.2, { color: "#EDEDEA", rough: 0.35 }),
  steel: TN("Metal009", 0.5, "#C8CDD3", { rough: 0.3, metal: 0.9 }),
  linen: T("rough_linen", 0.12, { color: "#8E7F70", rough: 1 }),
  black: S("#1A1D22", 0.45, 0.5),
  white: S("#F1F2EF", 0.5),
});

// ── a turned table leg (lathe, 48 segments) ─────────────────────────────────────────────
const legGeo = (h) => {
  const pr = [[0.0, 0], [0.026, 0], [0.026, 0.02], [0.02, 0.04], [0.022, 0.2], [0.03, 0.34], [0.022, 0.42], [0.028, 0.5], [0.032, h - 0.17], [0.03, h - 0.16], [0.032, h - 0.15], [0.032, h], [0, h]];
  const g = new THREE.LatheGeometry(pr.map(([r, y]) => new THREE.Vector2(r, Math.min(y, h))), 48);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.2, uv.getY(i) * h);
  return g;
};
/** a dining chair: turned legs and back posts, a top rail, three spindles, an upholstered seat in woven fabric */
const Chair = ({ m, p, ry }) => {
  const leg = useMemo(() => legGeo(0.41), []);
  const post = useMemo(() => legGeo(0.95), []);
  const cushion = useMemo(() => { const g = new RoundedBoxGeometry(0.42, 0.05, 0.4, 4, 0.02); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.42, uv.getY(i) * 0.4); return g; }, []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {[[-0.19, 0.18], [0.19, 0.18]].map(([x, z], i) => <mesh key={i} position={[x, 0, z]} geometry={leg} material={m.table} />)}
      {[[-0.19, -0.18], [0.19, -0.18]].map(([x, z], i) => <mesh key={"p" + i} position={[x, 0, z]} geometry={post} material={m.table} />)}
      <B p={[0, 0.425, 0]} s={[0.44, 0.03, 0.42]} m={m.table} />
      <mesh position={[0, 0.465, 0.01]} geometry={cushion} material={m.linen} />
      <B p={[0, 0.9, -0.18]} s={[0.46, 0.08, 0.03]} m={m.table} />
      {[-0.1, 0, 0.1].map((x, i) => <Cyl key={i} p={[x, 0.67, -0.18]} r0={0.011} h={0.38} m={m.table} seg={24} />)}
      {[-0.19, 0.19].map((x, i) => <B key={"s" + i} p={[x, 0.17, 0]} s={[0.022, 0.022, 0.36]} m={m.table} />)}
    </group>
  );
};
/** a coffee mug (glazed, with coffee) */
export const Mug = ({ p, color = "#2D4E77", ry = 0 }) => {
  const g = useMemo(() => {
    const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(0.04 + 0.002 * Math.sin(t * Math.PI), t * 0.095)); }
    pts.push(new THREE.Vector2(0.036, 0.095)); pts.push(new THREE.Vector2(0.036, 0.008)); pts.push(new THREE.Vector2(0.0, 0.008));
    return new THREE.LatheGeometry(pts.reverse(), 64);
  }, []);
  const h = useMemo(() => new THREE.TorusGeometry(0.026, 0.007, 16, 48, Math.PI * 1.25), []);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color, roughness: 0.25, clearcoat: 0.6 }), [color]);
  const coffee = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2A170C", roughness: 0.15 }), []);
  const disc = useMemo(() => new THREE.CircleGeometry(0.0358, 48), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={g} material={mat} />
      <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={disc} material={coffee} />
      <mesh position={[0.046, 0.05, 0]} rotation={[0, 0, -Math.PI * 0.625]} geometry={h} material={mat} />
    </group>
  );
};

// a set-down move: from `lift` above and `back` metres further away (−z, the top of the frame), easing to rest at the layer's place
const setDown = (f, a, L, back = 0.32, lift = 0.16, spin = 0.25) => {
  const t = easeOut(f, a, a + 14), h = 1 - ease(f, a + 2, a + 14);
  return { p: [L.p[0], L.p[1] + lift * h * h, L.p[2] - back * (1 - t)], ry: L.ry + spin * (1 - t), vis: f >= a - 1 };
};
const slideIn = (f, a, L, dx, dz = 0, spin = -0.35) => {
  const t = easeOut(f, a, a + 12);
  return { p: [L.p[0] + dx * (1 - t), L.p[1], L.p[2] + dz * (1 - t)], ry: L.ry + spin * (1 - t), vis: f >= a - 1 };
};

const Room = ({ m }) => {
  const backZ = -4.2, x0 = -1.2, x1 = 5.2, ceil = 2.6;
  const bowl = useMemo(() => new THREE.SphereGeometry(0.13, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(x0 + x1) / 2, 0, -1.2]} geometry={planeG(x1 - x0, 6.4)} material={m.floor} />
      {/* a woven rug under the table (6 mm thick) */}
      <B p={[TABLE.x, 0.003, TABLE.z]} s={[2.5, 0.006, 1.85]} m={m.rug} />
      {/* walls: back, sides, the ceiling */}
      <B p={[(x0 + x1) / 2, ceil / 2, backZ - 0.05]} s={[x1 - x0, ceil, 0.1]} m={m.plaster} ns />
      <B p={[x0 - 0.05, ceil / 2, -1.2]} s={[0.1, ceil, 6.4]} m={m.plaster} ns />
      <B p={[x1 + 0.05, ceil / 2, -1.2]} s={[0.1, ceil, 6.4]} m={m.plaster} ns />
      <B p={[(x0 + x1) / 2, ceil + 0.02, -1.2]} s={[x1 - x0, 0.04, 6.4]} m={m.white} ns />
      <B p={[(x0 + x1) / 2, 0.05, backZ + 0.01]} s={[x1 - x0, 0.1, 0.02]} m={m.white} />
      {/* base cabinets (shaker doors: frame + recessed panel + bar pull), the counter, the backsplash tiles, wall cabinets, the fridge */}
      <B p={[2.75, 0.45, backZ + 0.3]} s={[3.2, 0.9, 0.6]} m={m.cabFrame} />
      {[...Array(6)].map((_, i) => {
        const cx = 1.42 + i * 0.533;
        return (
          <group key={i}>
            <B p={[cx, 0.5, backZ + 0.607]} s={[0.5, 0.68, 0.014]} m={m.cab} />
            <B p={[cx, 0.5, backZ + 0.616]} s={[0.38, 0.56, 0.006]} m={m.cabFrame} />
            <B p={[cx + 0.17, 0.72, backZ + 0.635]} s={[0.014, 0.12, 0.014]} m={m.steel} />
          </group>
        );
      })}
      <B p={[2.75, 0.92, backZ + 0.31]} s={[3.24, 0.04, 0.64]} m={m.counter} />
      <B p={[2.9, 1.27, backZ + 0.012]} s={[2.9, 0.66, 0.02]} m={m.tile} />
      <B p={[2.9, 1.95, backZ + 0.18]} s={[2.6, 0.75, 0.36]} m={m.cabFrame} />
      {[...Array(5)].map((_, i) => {
        const cx = 1.86 + i * 0.52;
        return (
          <group key={"u" + i}>
            <B p={[cx, 1.95, backZ + 0.367]} s={[0.48, 0.69, 0.014]} m={m.cab} />
            <B p={[cx, 1.95, backZ + 0.376]} s={[0.36, 0.57, 0.006]} m={m.cabFrame} />
            <B p={[cx + 0.16, 1.68, backZ + 0.395]} s={[0.014, 0.1, 0.014]} m={m.steel} />
          </group>
        );
      })}
      <B p={[0.72, 0.9, backZ + 0.36]} s={[0.78, 1.8, 0.7]} m={m.steel} />
      <B p={[0.72, 1.24, backZ + 0.716]} s={[0.76, 0.012, 0.01]} m={m.black} />
      <B p={[1.04, 1.5, backZ + 0.74]} s={[0.025, 0.42, 0.03]} m={m.steel} />
      <B p={[1.04, 0.8, backZ + 0.74]} s={[0.025, 0.42, 0.03]} m={m.steel} />
      {/* a kettle and a fruit bowl on the counter */}
      <Cyl p={[2.1, 1.03, backZ + 0.32]} r0={0.085} r1={0.07} h={0.18} m={m.steel} />
      <mesh position={[3.4, 1.07, backZ + 0.3]} geometry={bowl} material={m.white} />
      {[[3.36, 0.03, 0, "#C8452F"], [3.45, 0.02, 0.05, "#E0A43A"], [3.4, 0.05, -0.04, "#7FA53A"]].map(([x, dy, dz, c], i) => (
        <mesh key={i} position={[x, 1.0 + dy, backZ + 0.3 + dz]}><sphereGeometry args={[0.045, 32, 24]} /><meshStandardMaterial color={c} roughness={0.45} /></mesh>
      ))}
    </group>
  );
};

export const TableSet = ({ f }) => {
  const m = useMemo(M, []);
  const t = TS();
  const leg = useMemo(() => legGeo(TY - 0.035), []);
  const shade = useMemo(() => new THREE.LatheGeometry([new THREE.Vector2(0.03, 0.17), new THREE.Vector2(0.06, 0.14), new THREE.Vector2(0.17, 0.02), new THREE.Vector2(0.2, 0)], 64), []);
  const shadeM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1C2B3E", roughness: 0.4, metalness: 0.6, side: THREE.DoubleSide }), []);
  const bulb = useMemo(() => new THREE.SphereGeometry(0.05, 24, 16), []);
  const card = slideIn(f, t.card, LAY.card, 0.22, 0.06, -0.5);
  const ins = slideIn(f, t.insIn, LAY.ins, 0.36, 0.02, -0.3);
  const s1 = setDown(f, t.s1, LAY.lease), s2 = setDown(f, t.s2, LAY.rental, 0.3, 0.16, -0.2), s3 = setDown(f, t.s3, LAY.wire, -0.3, 0.16, 0.22);   // ★ F2: set down from the bottom of the frame (toward the camera)
  // an object lying on a set-down paper rides with it (its paper-local offset turned by the paper's current turn)
  const on = (o, q, ry2 = 0) => { const c = Math.cos(o.ry), s = Math.sin(o.ry); return { p: [o.p[0] + c * q[0] + s * q[2], o.p[1] + q[1], o.p[2] - s * q[0] + c * q[2]], ry: o.ry + ry2 }; };
  const fob = on(s1, [0.025, 0.0006, 0.03], 0.5), keys = on(s2, [0.0, 0.0006, 0.035], 0.2), ph = on(s3, [0.012, 0.0006, 0.012], -0.15);
  return (
    <group>
      <Room m={m} />
      {/* the table: a thick solid top, apron, turned legs */}
      <B p={[TABLE.x, TY - 0.0175, TABLE.z]} s={[TABLE.w, 0.035, TABLE.d]} m={m.table} />
      <B p={[TABLE.x, TY - 0.08, TABLE.z]} s={[TABLE.w - 0.14, 0.09, TABLE.d - 0.14]} m={m.tableEnd} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} position={[TABLE.x + a * (TABLE.w / 2 - 0.1), 0.006, TABLE.z + b * (TABLE.d / 2 - 0.1)]} geometry={leg} material={m.table} />)}
      <Chair m={m} p={[TABLE.x - 0.3, 0.006, TABLE.z - 0.72]} ry={0} />
      <Chair m={m} p={[TABLE.x + 0.45, 0.006, TABLE.z - 0.74]} ry={0.1} />
      <Chair m={m} p={[TABLE.x + 1.05, 0.006, TABLE.z + 0.05]} ry={-Math.PI / 2 + 0.12} />
      {/* the pendant lamp over the table */}
      <Cyl p={[TABLE.x, 2.6 - 0.35, TABLE.z]} r0={0.004} h={0.7} m={m.black} seg={12} />
      <mesh position={[TABLE.x, 2.6 - 0.88, TABLE.z]} geometry={shade} material={shadeM} />
      <mesh position={[TABLE.x, 2.6 - 0.84, TABLE.z]} geometry={bulb} userData={{ noShadow: true }}><meshBasicMaterial color="#FFE6B8" toneMapped={false} /></mesh>
      {/* on the table */}
      <PaperSheet tex={loanTex()} w={LETTER.w} l={LETTER.l} p={LAY.loan.p} ry={LAY.loan.ry} />
      <Pen p={LAY.pen.p} ry={LAY.pen.ry} />
      {card.vis && <CreditCard p={card.p} ry={card.ry} />}
      {ins.vis && <PaperSheet tex={insTex()} w={LETTER.w} l={LETTER.l} p={ins.p} ry={ins.ry} />}
      {s1.vis && <PaperSheet tex={leaseTex()} w={HALF.w} l={HALF.l} p={s1.p} ry={s1.ry} />}
      {s1.vis && <KeyFob p={fob.p} ry={fob.ry} />}
      {s2.vis && <PaperSheet tex={rentalTex()} w={HALF.w} l={HALF.l} p={s2.p} ry={s2.ry} />}
      {s2.vis && <HouseKeys p={keys.p} ry={keys.ry} />}
      {s3.vis && <PaperSheet tex={phoneTex()} w={HALF.w} l={HALF.l} p={s3.p} ry={s3.ry} />}
      {s3.vis && <Phone p={ph.p} ry={ph.ry} />}
      <Mug p={[1.3, TY, -1.12]} ry={0.6} />
      <Blob p={[1.3, TY + 0.0003, -1.12]} w={0.13} d={0.13} k={0.35} />
      <Mug p={[2.45, TY, -0.72]} color="#E9E6DF" ry={2.4} />
      <Blob p={[2.45, TY + 0.0003, -0.72]} w={0.13} d={0.13} k={0.35} />
    </group>
  );
};
