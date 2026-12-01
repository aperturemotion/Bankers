// @ts-nocheck
// ★ V40 — the SHARED PROPS (integrator-owned; builders import, never edit — ask the integrator for a change). CLAUDE.md "a prop used in several
//   scenes is ONE shared drawing": the founding PARTNERSHIP AGREEMENT (3 typed pages, 1 April 1976) appears in contract, sale, auction and line;
//   the CHECKS ($800 in hook + exit, $1,500 in exit) and the DEALER'S PRICE TAG ($500, sale + line). Every word/figure from FACTCHECK.md;
//   nothing invented that could pass for a record (no addresses, no check numbers/MICR digits, no bank name, no signatures copied — the
//   signature lines carry the typed names only, the ink lines are a neutral pen stroke that imitates no one's hand).
//   1 unit = 1 m. US Letter = 0.216 × 0.279 m; a 1970s personal check ≈ 0.152 × 0.070 m.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, std, rnd } from "./kit";
import { line, para, rule, grain } from "./print_type";

export const MONO = `"Liberation Mono", "Courier New", "DejaVu Sans Mono", monospace`;   // the typewriter face
export const LETTER = { w: 0.216, h: 0.279 };
export const CHECK = { w: 0.152, h: 0.070 };
const PAPER = "#F3EEDF", INK = "#1E2330";

// ── the agreement's text (paraphrased plain partnership language — the facts are FACTCHECK's: the date, the three names, the company name,
//    45 / 45 / 10, the tie-breaking role) ─────────────────────────────────────────────────────────────────────────────────────────────────
const P1 = [
  ["c", "AGREEMENT"],
  ["p", "AGREEMENT made this 1st day of April, 1976, by and between STEPHEN G. WOZNIAK, STEVEN P. JOBS and RONALD G. WAYNE, hereinafter referred to as the Parties."],
  ["p", "WHEREAS the Parties wish to form a partnership for the purpose of designing, building and selling small computer systems and related products;"],
  ["p", "NOW, THEREFORE, the Parties agree as follows:"],
  ["p", "1. NAME. The Partnership shall be known as APPLE COMPUTER COMPANY."],
  ["p", "2. OWNERSHIP. The interests of the Parties in the Partnership shall be as follows:"],
  ["t", "STEPHEN G. WOZNIAK", "45%"],
  ["t", "STEVEN P. JOBS", "45%"],
  ["t", "RONALD G. WAYNE", "10%"],
  ["p", "3. PROFITS AND LOSSES. The profits and the losses of the Partnership shall be shared by the Parties in the same proportions."],
];
const P2 = [
  ["p", "4. DUTIES. WOZNIAK shall have the general and overall responsibility for electrical engineering; JOBS for electrical engineering and marketing; WAYNE for mechanical engineering and documentation."],
  ["p", "5. DECISIONS. Where the Parties disagree on a matter of the Partnership's business, the matter shall be decided by a majority of the Parties, WAYNE holding the deciding interest between the other two."],
  ["p", "6. EXPENDITURES. No Party shall incur an obligation in the name of the Partnership above an agreed amount without the approval of the other Parties."],
  ["p", "7. BOOKS. The Partnership shall keep full and accurate books of account, open to each Party at all times."],
  ["p", "8. WITHDRAWAL. A Party may withdraw from the Partnership upon written notice to the other Parties; his interest shall then be settled by agreement of the Parties."],
];
const P3 = [
  ["p", "9. TERM. The Partnership shall continue until dissolved by agreement of the Parties or as provided by law."],
  ["p", "10. ENTIRE AGREEMENT. This Agreement contains the entire understanding of the Parties and may be amended only in writing signed by all of them."],
  ["p", "IN WITNESS WHEREOF, the Parties have executed this Agreement on the date first written above."],
  ["s", "STEPHEN G. WOZNIAK"],
  ["s", "STEVEN P. JOBS"],
  ["s", "RONALD G. WAYNE"],
];
// a neutral pen stroke over a signature line (deliberately nobody's hand: a loose loop and a tail)
const penStroke = (c, x, y, w, seed) => {
  c.save(); c.strokeStyle = "rgba(20,30,70,0.85)"; c.lineWidth = 3.2; c.lineCap = "round"; c.lineJoin = "round";
  c.beginPath(); c.moveTo(x, y);
  const n = 7;
  for (let i = 1; i <= n; i++) {
    const t = i / n, xx = x + w * t, yy = y - 26 * Math.sin(t * Math.PI * (1.6 + rnd(seed + i) * 0.6)) * (0.5 + rnd(seed + 11 * i) * 0.5);
    c.quadraticCurveTo(xx - w / n * 0.5, yy - 18 * rnd(seed + 3 * i), xx, yy);
  }
  c.stroke(); c.restore();
};
const drawPage = (c, w, h, rows, pageNo, signed) => {
  c.fillStyle = PAPER; c.fillRect(0, 0, w, h);
  // aged paper: a faint warm vignette, fibres, a fold line a third of the way down (it was folded in thirds)
  const g = c.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(150,120,70,0.16)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  grain(c, w, h, 9000, (i) => rnd(i + pageNo * 7919), "120,100,70", 0.03, 0.06, 1.6);
  [h / 3, (2 * h) / 3].forEach((fy) => { c.fillStyle = "rgba(120,100,70,0.10)"; c.fillRect(0, fy - 1, w, 2); c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(0, fy + 1, w, 1.5); });
  const L = 210, R = w - 200, px = 44;
  let y = 300;
  for (const r of rows) {
    if (r[0] === "c") { line(c, r[1], w / 2, y, { px: 54, fam: MONO, color: INK, align: "center", w: 700, track: 10 }); y += 110; continue; }
    if (r[0] === "p") { y = para(c, r[1], L, y, R - L, { px, lh: 1.55, fam: MONO, color: INK, indent: 90 }) + 34; continue; }
    if (r[0] === "t") { line(c, r[1], L + 260, y, { px, fam: MONO, color: INK }); line(c, r[2], R - 120, y, { px, fam: MONO, color: INK, align: "right", w: 700 }); y += px * 1.7; if (r[2] === "45%" && rows.indexOf(r) === rows.findIndex((q) => q[0] === "t") + 1) {} continue; }
    if (r[0] === "s") { y += 120; rule(c, L + 600, y, R, 2.2, INK); line(c, r[1], L + 600, y + 52, { px: 38, fam: MONO, color: INK }); if (signed) penStroke(c, L + 640, y - 14, R - L - 700, r[1].length * 13); y += 60; continue; }
  }
  line(c, `- ${pageNo} -`, w / 2, h - 140, { px: 38, fam: MONO, color: INK, align: "center" });
};
const PAGE_PX = { w: 1700, h: 2196 };
/** the contract's page i (0, 1, 2) as a texture — ≥ 2048 px on the long side (CLAUDE.md "real text … at ≥ 2048 px") */
export const contractTex = (i, signed = true) => canvasTex(`v40_contract_${i}_${signed ? "s" : "u"}`, PAGE_PX.w, PAGE_PX.h, (c, w, h) => drawPage(c, w, h, [P1, P2, P3][i], i + 1, signed));
/** where the ownership rows sit on page 1, in page UV (0..1 from the top-left) — for a highlight/glow keyed to "45%" / "10 for him" */
export const OWN_ROWS_UV = { wozniak: 0.655, jobs: 0.689, wayne: 0.722, x0: 0.25, x1: 0.83 };   // measured on the drawn page (builder B)
const edgeMat = () => std("#E6DFCB", 0.9, 0);
/**
 * <ContractPages fan={0..1} lift={0..1} /> — the three pages lying flat (+y up), page 1 on top, origin at the stack's centre on the surface.
 * fan: the pages slide apart down-right (0 = squared stack, 1 = all three readable side by side, page 1 on top-left). Each sheet is a thin box
 * (0.4 mm) with the page on its top face; they cast and receive shadows. `signed` false = before signing (the typing scene).
 */
export const ContractPages = ({ fan = 0, signed = true, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, curl = 0.0 }) => {
  const mats = useMemo(() => [0, 1, 2].map((i) => { const top = new THREE.MeshStandardMaterial({ map: contractTex(i, signed), roughness: 0.82, metalness: 0 }); const e = edgeMat(); return [e, e, top, e, e, e]; }), [signed]);
  const geo = useMemo(() => new THREE.BoxGeometry(LETTER.w, 0.0004, LETTER.h), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {[2, 1, 0].map((i) => (
        <mesh key={i} geometry={geo} material={mats[i]} castShadow receiveShadow
          position={[fan * i * 0.17, 0.0003 + (2 - i) * 0.0016, fan * i * 0.035]} rotation={[0, -fan * i * 0.06, 0]} />
      ))}
    </group>
  );
};

// ── the CHECKS — a generic 1970s personal check (green safety pattern, the amount box, the written amount, the payee, the signature line,
//    the year); NO payer address, bank name, check number or MICR digits (nothing invented that could pass as the real record) ─────────────
const drawCheck = (c, w, h, { amount, words, payee, year, tint = "#D9EBDD" }) => {
  c.fillStyle = tint; c.fillRect(0, 0, w, h);
  // the safety pattern: fine guilloche waves
  c.strokeStyle = "rgba(60,120,90,0.16)"; c.lineWidth = 1.4;
  for (let k = 0; k < 46; k++) { c.beginPath(); for (let x = 0; x <= w; x += 12) { const y = (k / 46) * h + 9 * Math.sin(x / 38 + k * 0.7); x === 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
  c.strokeStyle = "rgba(40,90,70,0.5)"; c.lineWidth = 5; c.strokeRect(14, 14, w - 28, h - 28);
  const INKC = "#18263E", BLUE = "#1C3A8C";
  line(c, `${year}`, w - 470, 150, { px: 40, fam: MONO, color: INKC });
  rule(c, w - 610, 160, w - 200, 2, INKC); line(c, "DATE", w - 700, 152, { px: 26, color: INKC, w: 700 });
  line(c, "PAY TO THE", 70, 300, { px: 26, color: INKC, w: 700 }); line(c, "ORDER OF", 70, 332, { px: 26, color: INKC, w: 700 });
  rule(c, 230, 330, w - 520, 2, INKC);
  line(c, payee, 270, 318, { px: 58, color: BLUE, fam: `"Liberation Serif", serif`, style: "italic" });
  // the amount box
  c.fillStyle = "rgba(255,255,255,0.65)"; c.fillRect(w - 470, 255, 400, 92); c.strokeStyle = INKC; c.lineWidth = 3; c.strokeRect(w - 470, 255, 400, 92);
  line(c, "$", w - 500, 320, { px: 50, color: INKC, w: 700 });
  line(c, amount, w - 90, 324, { px: 64, color: BLUE, fam: MONO, align: "right", w: 700 });
  rule(c, 70, 440, w - 270, 2, INKC); line(c, words, 90, 428, { px: 46, color: BLUE, fam: `"Liberation Serif", serif`, style: "italic" });
  line(c, "DOLLARS", w - 250, 438, { px: 28, color: INKC, w: 700 });
  line(c, "MEMO", 70, h - 110, { px: 26, color: INKC, w: 700 }); rule(c, 170, h - 112, 760, 2, INKC);
  rule(c, w - 780, h - 112, w - 80, 2, INKC);
  penStroke(c, w - 740, h - 128, 620, 77);
};
/** the check textures: "800" (hook, exit — 1976) and "1500" (exit — 1977) */
export const checkTex = (which) => canvasTex(`v40_check_${which}`, 2048, 943, (c, w, h) => drawCheck(c, w, h, which === "1500"
  ? { amount: "1,500.00", words: "Fifteen hundred and 00/100 ------------", payee: "Ronald G. Wayne", year: "1977", tint: "#DCE6F2" }
  : { amount: "800.00", words: "Eight hundred and 00/100 ----------------", payee: "Ronald G. Wayne", year: "1976" }));
/** <Check which="800" | "1500" /> — a check lying flat (+y up), centred; 0.2 mm paper box, casts/receives shadow */
export const Check = ({ which = "800", position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fade = undefined }) => {
  // fade (optional, 0..1): a smooth opacity dissolve; its shadow dissolves with it through alpha-hashed shadow materials (render v1: the $1,500 check appeared
  // in mid-air over the mailbox door in one frame, 1386 → 1387)
  const h = fade !== undefined;
  const mats = useMemo(() => { const top = new THREE.MeshStandardMaterial({ map: checkTex(which), roughness: 0.8, metalness: 0, transparent: h }); const e = std("#DCE3DA", 0.9, 0); if (h) e.transparent = true; return [e, e, top, e, e, e]; }, [which]);
  const sh = useMemo(() => h ? { d: new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, alphaHash: true }), x: new THREE.MeshDistanceMaterial({ alphaHash: true }) } : null, []);
  if (h) { const o = Math.max(0, Math.min(1, fade)); for (const m of mats) m.opacity = o; sh.d.opacity = o; sh.x.opacity = o; }
  const geo = useMemo(() => new THREE.BoxGeometry(CHECK.w, 0.0003, CHECK.h), []);
  return <mesh geometry={geo} material={mats} position={position} rotation={rotation} scale={scale} castShadow receiveShadow {...(sh ? { customDepthMaterial: sh.d, customDistanceMaterial: sh.x } : {})} />;
};

// ── the dealer's PRICE TAG ($500 — sale, line): a manila string tag, its hole reinforced, "$500" in marker ──────────────────────────────
export const TAG = { w: 0.055, h: 0.095 };
export const tagTex = () => canvasTex("v40_tag500", 600, 1036, (c, w, h) => {
  c.fillStyle = "#E7CFA0"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 2500, (i) => rnd(i + 31), "120,90,40", 0.04, 0.08, 1.4);
  c.fillStyle = "#D7BC88"; c.beginPath(); c.arc(w / 2, 120, 58, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#3B3020"; c.beginPath(); c.arc(w / 2, 120, 26, 0, Math.PI * 2); c.fill();
  line(c, "$500", w / 2, 560, { px: 210, w: 700, color: "#1C2A55", align: "center", fam: `"Liberation Sans", sans-serif` });
  rule(c, 90, 640, w - 90, 5, "#1C2A55");
});
/** <PriceTag /> — the tag lying flat (+y up); its corners at the top are clipped like a real string tag */
export const PriceTag = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const geo = useMemo(() => {
    const s = new THREE.Shape(), W = TAG.w / 2, H = TAG.h / 2, k = 0.014;
    s.moveTo(-W, -H); s.lineTo(W, -H); s.lineTo(W, H - k); s.lineTo(W - k, H); s.lineTo(-W + k, H); s.lineTo(-W, H - k); s.lineTo(-W, -H);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.0004, bevelEnabled: false }); g.rotateX(-Math.PI / 2);
    const uv = g.attributes.uv, pos = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / TAG.w + 0.5, -pos.getZ(i) / TAG.h + 0.5);
    return g;
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: tagTex(), roughness: 0.85 }), []);
  return <mesh geometry={geo} material={mat} position={position} rotation={rotation} scale={scale} castShadow receiveShadow />;
};
