// @ts-nocheck
// ★ V40 rev 2 builder E — A TIMES SQUARE NEWSSTAND (station `cost`'s arrival). Timur 2026-11-30 (evening): "the transitions with the text or
//   with the papers with the zoom in are great" — D's exit pushes into a pale paper at the mailbox; the cost opens on a matching pale page:
//   the front page of an evening paper in the stand's rack, then pulls back off the stand to the street and the Nasdaq MarketSite.
//   · THE PAPER: a tabloid front page set in real type (print_type.tsx). Masthead "The City Ledger" (a generic name, plain serif — no real
//     paper's logo), the dateline FRIDAY, NOVEMBER 27, 2026, the kicker APPLE CLOSES AT A RECORD and the headline $5.2 TRILLION, a deck,
//     a halftone press photo of the MarketSite at night (no person) and body copy — every sentence a FACTCHECK fact (record close $358.54,
//     a holiday-shortened session, $5.2 trillion; Apple started 1 April 1976 by Jobs, Wozniak and Wayne; 45 % / 45 % / 10 %).
//   · THE STAND: a steel kiosk (painted navy), its lit sign band NEWS · MAGAZINES · CANDY, a counter with a leaning rack of papers (stacks
//     with paper-edge sides), magazines on wire rails on the back wall, candy boxes on a step shelf, a fluorescent tube under the header,
//     tied bundles on the pavement, contact shadows.
//   Local: the front faces +z; the group's origin is the kiosk's centre on the pavement top (y 0 = the pavement).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, Glow } from "./kit";
import { Kit } from "./bld_kit";
import { SERIF, SANS, line, para, flow, rule, halftone, grain } from "./print_type";
import { FIGURE } from "./fonts3d";
import { ShadeLayer } from "./e_shade";
import { LightPool } from "./e_fx";

const INK = "#15191F", GREY = "#4A515C", PAPER = "#E9E8E2";
export const NP_W = 0.29, NP_H = 0.42, NP_T = 0.014;   // a tabloid front page; a stack of copies
export const RACK_TILT = (20 * Math.PI) / 180;           // the papers lean back on the rack
export const SLOTS = [-1.19, -0.85, -0.51, -0.17, 0.17, 0.51, 0.85, 1.19];   // the rack's eight stacks (x)
export const HERO = 4;                                     // the stack the camera lands on
const COUNTER_Y = 1.05, LIP_Z = 1.15;

// ── the front page ────────────────────────────────────────────────────────────────────────────────────────────────────
// the press photo: the MarketSite cylinder at night between dark towers, its banded screen bright (greyscale, then screened)
const drawPhoto = (g, w, h) => {
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#1A1F27"); sky.addColorStop(1, "#3A414C"); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  // towers behind, soft (out of focus), with a few lit windows
  g.save(); g.filter = "blur(3px)";
  [[0, 0.04, 0.24, "#2A3038"], [0.2, -0.02, 0.18, "#22272E"], [0.64, 0.0, 0.2, "#262B33"], [0.82, 0.06, 0.2, "#2C323B"]].forEach(([x, y, ww, col], k) => {
    g.fillStyle = col; g.fillRect(x * w, y * h, ww * w, h);
    for (let j = 0; j < 22; j++) for (let i = 0; i < 6; i++) if (rnd(k * 999 + j * 13 + i) < 0.22) { g.fillStyle = "#9AA1AB"; g.fillRect(x * w + 10 + i * (ww * w - 20) / 6, y * h + 12 + j * 24, 9, 12); }
  });
  g.restore();
  // the cylinder: a curved screen of bright bands (elliptic band edges, brightest at the middle of the curve), dark trims between
  const cx = w * 0.5, rw = w * 0.21, y0 = h * 0.1, y1 = h * 0.8, ell = h * 0.035;
  const bands = [[0, 0.12], [0.135, 0.27], [0.285, 0.5], [0.515, 0.64], [0.655, 0.9], [0.915, 1]];
  g.fillStyle = "#2A2F37"; g.beginPath(); g.ellipse(cx, y0, rw + 6, ell + 4, 0, 0, Math.PI * 2); g.fill();
  bands.forEach(([a, b], k) => {
    const ya = y0 + (y1 - y0) * a, yb = y0 + (y1 - y0) * b, v = k % 2 ? 205 : 240;
    const gg = g.createLinearGradient(cx - rw, 0, cx + rw, 0);
    gg.addColorStop(0, `rgb(${v * 0.35},${v * 0.35},${v * 0.35})`); gg.addColorStop(0.42, `rgb(${v},${v},${v})`); gg.addColorStop(1, `rgb(${v * 0.3},${v * 0.3},${v * 0.3})`);
    g.fillStyle = gg; g.beginPath(); g.moveTo(cx - rw, ya); g.ellipse(cx, ya, rw, ell, 0, Math.PI, 0, true); g.lineTo(cx + rw, yb); g.ellipse(cx, yb, rw, ell, 0, 0, Math.PI, false); g.closePath(); g.fill();
    // the copy on the band: a few dark letter-like blocks (a photo of type at this size reads as texture)
    g.fillStyle = `rgba(40,44,52,${k === 2 || k === 4 ? 0.55 : 0.25})`;
    for (let i = 0; i < 5; i++) g.fillRect(cx - rw * 0.5 + i * rw * 0.21, ya + (yb - ya) * 0.35 + ell, rw * 0.14, (yb - ya) * 0.3);
  });
  // the street storey's lit glass, the avenue below, car lights
  g.fillStyle = "#C4C8CE"; g.fillRect(cx - rw * 0.95, y1 + ell, rw * 1.9, h * 0.07);
  g.fillStyle = "#121519"; g.fillRect(0, h * 0.9, w, h * 0.1);
  for (let i = 0; i < 7; i++) { g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.ellipse(w * (0.08 + i * 0.14), h * 0.95, 14, 5, 0, 0, Math.PI * 2); g.fill(); }
};
const frontTex = () => canvasTex("e_np_front", 1300, 1884, (c, w, h) => {
  c.fillStyle = PAPER; c.fillRect(0, 0, w, h);
  grain(c, w, h, 22000, rnd, "70,76,90", 0.02, 0.04, 1.6);
  const L = 112, R = w - 112;   // wide margins: the landing close-up crops the page's sides a little
  // the skybox
  ["MARKETS", "BUSINESS", "METRO"].forEach((s, i) => {
    const x = L + i * ((R - L) / 3), bw = (R - L) / 3 - 16;
    rule(c, x, 44, x + bw, 3, INK);
    line(c, s, x, 82, { w: 700, px: 28, fam: SANS, color: INK, track: 2 });
    line(c, ["Section B", "Section B", "Section C"][i], x, 114, { w: 400, px: 22, fam: SERIF, color: GREY, style: "italic" });
  });
  rule(c, L, 134, R, 1.5, GREY);
  // the masthead (plain serif; a generic paper)
  line(c, "The City Ledger", w / 2, 268, { w: 700, px: 136, fam: SERIF, color: INK, align: "center", maxW: R - L - 20 });
  // the dateline band
  rule(c, L, 300, R, 5, INK); rule(c, L, 352, R, 2, INK);
  line(c, "FRIDAY, NOVEMBER 27, 2026", L + 2, 338, { w: 800, px: 30, fam: SANS, color: INK, track: 1 });
  line(c, "LATE EDITION", R - 2, 338, { w: 700, px: 26, fam: SANS, color: INK, align: "right", track: 2 });
  // the kicker, the headline (the figure), the deck
  const fitPx = (s, fam, wgt, px, maxW) => { c.font = `${wgt} ${px}px ${fam}`; const m = c.measureText(s).width; return m > maxW ? px * maxW / m : px; };
  const kpx = fitPx("APPLE CLOSES AT A RECORD", SANS, 800, 78, R - L);
  line(c, "APPLE CLOSES AT A RECORD", w / 2, 450, { w: 800, px: kpx, fam: SANS, color: INK, align: "center" });
  const hpx = fitPx("$5.2 TRILLION", FIGURE, 400, 300, R - L);
  line(c, "$5.2 TRILLION", w / 2, 450 + 40 + hpx * 0.92, { w: 400, px: hpx, fam: FIGURE, color: INK, align: "center" });
  const dy = 450 + 40 + hpx * 0.92 + 70;
  para(c, "Shares end a holiday-shortened session at $358.54, the highest close in the company's history", L + 40, dy, R - L - 80, { w: 400, px: 40, lh: 1.16, fam: SERIF, color: INK, style: "italic" });
  // the press photo and its caption
  const py = dy + 120, ph = 520;
  rule(c, L, py - 18, R, 2, INK);
  halftone(c, L, py, R - L, ph, 4.2, drawPhoto, "#161A21", "#E4E3DD");
  c.strokeStyle = "rgba(20,24,31,0.6)"; c.lineWidth = 1.5; c.strokeRect(L, py, R - L, ph);
  para(c, "THE NASDAQ MARKETSITE in Times Square, New York.", L, py + ph + 34, R - L, { w: 400, px: 24, lh: 1.2, fam: SANS, color: INK });
  // the body: the story in three justified columns, rules between
  const by0 = py + ph + 64, by1 = h - 92;
  rule(c, L, by0 - 10, R, 2, INK);
  line(c, "By Ledger Staff", L, by0 + 22, { w: 700, px: 22, fam: SANS, color: INK, track: 2 });
  const cw = (R - L - 2 * 34) / 3;
  const cols = [0, 1, 2].map((k) => ({ x: L + k * (cw + 34), y0: by0 + (k === 0 ? 40 : 4), y1: by1, w: cw }));
  c.fillStyle = "rgba(20,24,31,0.45)"; [1, 2].forEach((k) => c.fillRect(cols[k].x - 17, by0 + 4, 1.5, by1 - by0));
  const story = [
    "NEW YORK — Apple shares closed at $358.54 on Friday, November 27, 2026, a record close, in a session shortened by the Thanksgiving holiday.",
    "At that price the company is worth $5.2 trillion.",
    "Apple was started on April 1, 1976, by Steve Jobs, Steve Wozniak and Ronald Wayne. Their partnership agreement gave Jobs and Wozniak 45% each and Wayne 10%.",
    "The record close came on the day after Thanksgiving, when the market closes early.",
  ];
  flow(c, story, cols.slice(0, 2), { px: 23, lh: 1.3, fam: SERIF, color: INK, indent: 22, gap: 0.25 });
  // the third column: a fact box on the 1976 partnership (FACTCHECK: dated 1 April 1976; 45 / 45 / 10; Wayne's amendment 12 April 1976)
  const fx = cols[2].x, fw = cw;
  let fy = by0 + 14;
  c.fillStyle = "rgba(20,24,31,0.06)"; c.fillRect(fx, fy, fw, by1 - fy);
  rule(c, fx, fy, fx + fw, 5, INK);
  line(c, "THE 1976", fx + 14, fy + 40, { w: 800, px: 25, fam: SANS, color: INK, track: 2 });
  line(c, "PARTNERSHIP", fx + 14, fy + 70, { w: 800, px: 25, fam: SANS, color: INK, track: 2 });
  fy += 108;
  [["Signed", "April 1, 1976"], ["Steve Jobs", "45%"], ["Steve Wozniak", "45%"], ["Ronald Wayne", "10%"]].forEach(([a, b]) => {
    line(c, a, fx + 14, fy, { w: 400, px: 22, fam: SERIF, color: INK });
    line(c, b, fx + fw - 12, fy, { w: 700, px: 22, fam: SANS, color: INK, align: "right" });
    c.fillStyle = "rgba(20,24,31,0.3)"; c.fillRect(fx + 14, fy + 11, fw - 26, 1);
    fy += 36;
  });
  para(c, "Wayne withdrew from the partnership on April 12, 1976.", fx + 14, fy + 12, fw - 26, { w: 400, px: 22, lh: 1.25, fam: SERIF, color: INK, style: "italic" });
  // the folio
  rule(c, L, h - 64, R, 3, INK);
  line(c, "A1", L, h - 28, { w: 700, px: 24, fam: SANS, color: INK });
  line(c, "Markets B1  ·  Business B4  ·  Metro C1", w / 2, h - 28, { w: 400, px: 23, fam: SERIF, color: INK, align: "center" });
  line(c, "THE CITY LEDGER", R, h - 28, { w: 700, px: 20, fam: SANS, color: INK, align: "right", track: 2 });
});
// the stack's sides: the edges of many copies (fine light/dark lines)
const edgeTex = () => canvasTex("e_np_edge", 64, 256, (c, w, h) => {
  c.fillStyle = "#DAD8D0"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(90,96,110,${0.12 + rnd(y) * 0.18})`; c.fillRect(0, y, w, 1); }
});
// the back of a copy (the last page: an index set in type — seen only edge-on, but real words)
// the kiosk's sign band
const signTex = () => canvasTex("e_np_sign", 2048, 200, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#14304F"); g.addColorStop(1, "#0D2238"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#E8EEF6"; c.fillRect(0, 10, w, 4); c.fillRect(0, h - 14, w, 4);
  line(c, "NEWS", w / 2, h * 0.5 + 44, { w: 800, px: 120, fam: SANS, color: "#FFFFFF", align: "center", track: 18 });
  line(c, "MAGAZINES", w * 0.18, h * 0.5 + 22, { w: 700, px: 60, fam: SANS, color: "#D6E4F5", align: "center", track: 6 });
  line(c, "CANDY  ·  SODA", w * 0.82, h * 0.5 + 22, { w: 700, px: 60, fam: SANS, color: "#D6E4F5", align: "center", track: 6 });
});
// the magazines: an atlas of 6 × 2 covers (generic titles, photo-like fields; nothing claimed)
const MAG = [["CITY", "#2E5E9E", "#C9D9EE"], ["TRAVEL", "#1E6F8C", "#F2C46A"], ["STYLE", "#7A2E4A", "#F3D7DF"], ["HOME", "#4F6B3A", "#E9E3CF"], ["AUTO", "#2B2F38", "#D23A2E"], ["FOOD", "#B5532E", "#F7E7C8"],
  ["SCIENCE", "#14365E", "#7FB4F2"], ["MUSIC", "#3B2A5C", "#E7C6F2"], ["GOLF", "#2F6B4F", "#F5F1E2"], ["GARDEN", "#5C7A2E", "#FFF2C2"], ["TECH", "#0F2340", "#5FD0F0"], ["SPORT", "#8C1F24", "#FFFFFF"]];
const magTex = () => canvasTex("e_np_mags", 1536, 1024, (c, w, h) => {
  const cw = w / 6, ch = h / 2;
  MAG.forEach(([t, a, b], i) => {
    const x = (i % 6) * cw, y = Math.floor(i / 6) * ch;
    const g = c.createLinearGradient(x, y, x + cw * 0.4, y + ch); g.addColorStop(0, a); g.addColorStop(1, "#0B1424"); c.fillStyle = g; c.fillRect(x, y, cw, ch);
    // a photo-like field: soft shapes
    for (let k = 0; k < 6; k++) { const rg = c.createRadialGradient(x + cw * rnd(i * 7 + k), y + ch * (0.35 + 0.6 * rnd(i * 3 + k)), 0, x + cw * rnd(i * 7 + k), y + ch * (0.35 + 0.6 * rnd(i * 3 + k)), cw * (0.2 + 0.3 * rnd(i + k)));
      rg.addColorStop(0, k % 2 ? "rgba(255,255,255,0.35)" : b + "AA"); rg.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = rg; c.fillRect(x, y, cw, ch); }
    c.save(); c.beginPath(); c.rect(x, y, cw, ch); c.clip();
    let px = 86; c.font = `800 ${px}px ${SANS}`; while (c.measureText(t).width > cw - 24) { px -= 2; c.font = `800 ${px}px ${SANS}`; }
    line(c, t, x + cw / 2, y + 30 + px * 0.8, { w: 800, px, fam: SANS, color: b, align: "center", track: 2 });
    line(c, "WINTER ISSUE", x + 14, y + ch - 60, { w: 700, px: 18, fam: SANS, color: "#FFFFFF", track: 2 });
    line(c, ["The city at night", "Ten weekend trips", "The new season", "Rooms with light", "Road tests", "Holiday baking", "The night sky", "New records", "The best courses", "Winter planting", "The year in gadgets", "Season preview"][i], x + 14, y + ch - 30, { w: 400, px: 20, fam: SERIF, color: "#FFFFFF", style: "italic" });
    c.restore();
    c.strokeStyle = "rgba(0,0,0,0.5)"; c.lineWidth = 2; c.strokeRect(x + 1, y + 1, cw - 2, ch - 2);
  });
});
// candy wrappers: an atlas of 4 colours with a plain word each
const candyTex = () => canvasTex("e_np_candy", 512, 128, (c, w, h) => {
  [["#C8312A", "MINTS"], ["#E3A21A", "GUM"], ["#2D6BC2", "MINTS"], ["#2F7A45", "GUM"]].forEach(([col, s], i) => {
    const x = i * (w / 4); c.fillStyle = col; c.fillRect(x, 0, w / 4, h);
    c.fillStyle = "rgba(255,255,255,0.25)"; c.fillRect(x, 8, w / 4, 6);
    line(c, s, x + w / 8, h * 0.62, { w: 800, px: 34, fam: SANS, color: "#FFFFFF", align: "center", track: 2 });
  });
});

// a box geometry whose +z face maps the whole texture (the others get uv 0 — the edge material ignores them)
const paperBox = () => new THREE.BoxGeometry(NP_W, NP_H, NP_T);
// a plane with its uvs remapped to one atlas cell
const cellPlane = (w, h, i, cols, rows) => {
  const g = new THREE.PlaneGeometry(w, h), U = g.attributes.uv, cx = i % cols, cy = Math.floor(i / cols);
  for (let k = 0; k < U.count; k++) U.setXY(k, (cx + U.getX(k)) / cols, 1 - (cy + 1 - U.getY(k)) / rows);
  return g;
};

// where a rack slot's stack sits (local): its centre and the rack's tilt; `face` = the centre of the printed face
export const slotPose = (x, H = NP_H, T = NP_T, back = 0) => {
  const ct = Math.cos(RACK_TILT), st = Math.sin(RACK_TILT), n = [0, st, ct];
  // the stack's bottom-back edge rests on the counter; its bottom-front edge stands 16 mm behind the rack's lip
  const y = COUNTER_Y + 0.001 + (H / 2) * ct + (T / 2) * st, z = LIP_Z - 0.016 - (H / 2) * st - (T / 2) * ct;
  const pos = [x, y - back * n[1], z - back * n[2]];
  return { pos, face: [pos[0], pos[1] + n[1] * T / 2, pos[2] + n[2] * T / 2], n };
};

export const Newsstand = ({ position = [0, 0, 0], ry = 0 }) => {
  const m = useMemo(() => {
    const front = frontTex(), edge = edgeTex();
    const paperF = new THREE.MeshStandardMaterial({ map: front, roughness: 0.9, emissiveMap: front, emissive: "#FFFFFF", emissiveIntensity: 0.1 });
    const paperE = new THREE.MeshStandardMaterial({ map: edge, roughness: 0.95 });
    return {
      paper: [paperE, paperE, paperE, paperE, paperF, paperE],
      body: new THREE.MeshStandardMaterial({ color: "#22384F", roughness: 0.42, metalness: 0.55 }),
      steel: new THREE.MeshStandardMaterial({ color: "#9AA6B6", roughness: 0.3, metalness: 0.85 }),
      dark: new THREE.MeshStandardMaterial({ color: "#121A24", roughness: 0.6, metalness: 0.3 }),
      inner: new THREE.MeshStandardMaterial({ color: "#C9CCD0", roughness: 0.7 }),
      sign: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: signTex(), emissiveIntensity: 0.85 }),
      mags: new THREE.MeshStandardMaterial({ map: magTex(), roughness: 0.35, metalness: 0.0, emissiveMap: magTex(), emissive: "#FFFFFF", emissiveIntensity: 0.12 }),
      candy: new THREE.MeshStandardMaterial({ map: candyTex(), roughness: 0.4 }),
      tube: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#F4F7FF", emissiveIntensity: 2.0 }),
      twine: new THREE.MeshStandardMaterial({ color: "#B89A6A", roughness: 0.9 }),
    };
  }, []);
  const g = useMemo(() => {
    const k = new Kit();
    // the body: walls (front open above the counter), the roof with its overhang, a plinth
    k.box("body", 3.0, 2.5, 0.06, 0, 1.25 + 0.06, -0.87);
    k.box("body", 0.06, 2.5, 1.8, -1.47, 1.25 + 0.06, 0); k.box("body", 0.06, 2.5, 1.8, 1.47, 1.25 + 0.06, 0);
    k.box("body", 3.0, COUNTER_Y - 0.06, 0.06, 0, (COUNTER_Y - 0.06) / 2 + 0.06, 0.87);
    k.box("body", 3.0, 0.32, 0.06, 0, 2.4, 0.87);
    k.box("dark", 3.08, 0.06, 1.88, 0, 0.03, 0);                          // the plinth
    k.box("body", 3.5, 0.1, 2.36, 0, 2.62, 0.14);                          // the roof slab (overhangs the front by 0.4 m)
    k.box("steel", 3.52, 0.03, 2.38, 0, 2.685, 0.14);                      // its drip edge
    // vertical ribs on the lower front and on the sides (pressed steel)
    for (let i = 0; i < 14; i++) k.box("steel", 0.025, COUNTER_Y - 0.2, 0.02, -1.35 + i * 0.208, (COUNTER_Y - 0.2) / 2 + 0.12, 0.912);
    for (const s of [-1, 1]) for (let i = 0; i < 8; i++) k.box("steel", 0.02, 2.2, 0.025, s * 1.512, 1.25, -0.75 + i * 0.214);
    // the counter (a steel ledge proud of the front) and the rack's lip
    k.box("steel", 3.0, 0.04, 0.42, 0, COUNTER_Y - 0.02, 0.96);
    k.box("steel", 2.96, 0.05, 0.02, 0, COUNTER_Y + 0.025, LIP_Z);
    // the rack's back board, leaning with the papers (6 mm behind the stacks)
    { const b = slotPose(0, 0.5, 0.012, NP_T / 2 + 0.006 + 0.006); k.add("dark", new THREE.BoxGeometry(2.96, 0.5, 0.012), b.pos, [-RACK_TILT, 0, 0]); }
    // inside: the floor, the step shelf for candy, the back-wall rails for magazines
    k.box("inner", 2.88, 0.03, 1.7, 0, 0.08, 0);
    k.box("inner", 2.8, 0.03, 0.26, 0, COUNTER_Y + 0.14, 0.62); k.box("inner", 2.8, 0.14, 0.02, 0, COUNTER_Y + 0.07, 0.75);
    for (let r = 0; r < 3; r++) k.box("steel", 2.8, 0.012, 0.03, 0, 1.24 + r * 0.33, -0.8);
    // the fluorescent tube's fitting under the header
    k.box("steel", 2.7, 0.04, 0.08, 0, 2.27, 0.78);
    const geo = k.build(null);
    // magazines on the rails: 3 rows × 10, each leaning 8° (atlas cells)
    const mk = new Kit();
    for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) {
      const cell = (r * 10 + i * 7) % 12, x = -1.24 + i * 0.275, y = 1.25 + r * 0.33 + 0.14;
      mk.add("m", cellPlane(0.22, 0.29, cell, 6, 2), [x, y, -0.79 + 0.02], [-0.14, 0, 0], [1, 1, 1], { keepUV: true });
    }
    // candy on the step shelf: rows of small boxes (one wrapper colour each)
    const ck = new Kit();
    for (let i = 0; i < 22; i++) {
      const cell = i % 4, x = -1.3 + i * 0.124;
      for (let j = 0; j < 2; j++) ck.add("c", cellPlane(0.1, 0.06, cell, 4, 1), [x, COUNTER_Y + 0.19, 0.69 - j * 0.1], [-0.35, 0, 0], [1, 1, 1], { keepUV: true });
    }
    return { geo, mags: mk.build(null)[0].geometry, candy: ck.build(null)[0].geometry };
  }, []);
  const pbox = useMemo(paperBox, []);
  return (
    <group position={position} rotation={[0, ry, 0]}>
      {g.geo.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} />)}
      {/* the sign band on the roof's front edge (a box: its front face carries the sign, nothing coplanar) */}
      <mesh position={[0, 2.44, 1.34]} material={[m.dark, m.dark, m.dark, m.dark, m.sign, m.dark]}><boxGeometry args={[3.4, 0.33, 0.05]} /></mesh>
      <mesh geometry={g.mags} material={m.mags} />
      <mesh geometry={g.candy} material={m.candy} />
      {/* the stacks of today's paper in the rack */}
      {SLOTS.map((x, i) => { const p = slotPose(x); return <mesh key={i} geometry={pbox} material={m.paper} position={p.pos} rotation={[-RACK_TILT, 0, 0]} />; })}
      {/* tied bundles on the pavement by the stand */}
      {[[1.85, 0.11, 0.55, 0.2], [1.82, 0.33, 0.5, -0.15]].map(([x, y, z, r], i) => (
        <group key={"b" + i} position={[x, y, z]} rotation={[0, r, 0]}>
          <mesh material={m.paper}><boxGeometry args={[0.42, 0.21, 0.3]} /></mesh>
          <mesh material={m.twine}><boxGeometry args={[0.012, 0.222, 0.312]} /></mesh>
          <mesh material={m.twine}><boxGeometry args={[0.432, 0.222, 0.012]} /></mesh>
        </group>
      ))}
      {/* the tube and its light on the counter and the papers (a practical: cool white, small) */}
      <mesh material={m.tube} position={[0, 2.235, 0.78]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.016, 0.016, 2.5, 10]} /></mesh>
      <Glow position={[0, 2.2, 0.86]} size={0.9} color="#EAF1FF" opacity={0.35} />
      <pointLight position={[0, 2.15, 1.55]} intensity={3.2} distance={4.5} decay={1.6} color="#F4EFE4" />
      <LightPool position={[0, 0.012, 1.4]} r={1.6} sx={1.3} color="#DCE6F5" opacity={0.12} />
      <ShadeLayer build={(s) => {
        s.floor("rect", [0, 0.008, 0], 3.5, 2.3, 0, 0.6);
        s.floor("blob", [1.85, 0.008, 0.55], 0.7, 0.55, 0.2, 0.55);
      }} />
    </group>
  );
};
