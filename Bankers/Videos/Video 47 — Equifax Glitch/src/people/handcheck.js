// handcheck.js — the hand sweep (CLAUDE.md 2026-12-19 rule 9). Run it on EVERY frame a person is on screen.
//
//   import { checkHands, checkSequence } from './handcheck.js';
//   const rep = checkHands(human, { label: 'banker f120',
//       held: [{ shape: shapeOf(sheetMesh), side: 'L', digits: ['thumb','index','middle'], seg: 'tip' }],
//       support: [{ shape: shapeOf(deskTop), side: 'R', digits: ['palm'], tips: 2 }],
//       colliders: [shapeOf(deskTop), shapeOf(chairSeat)] });
//   rep.verdict === 'PASS' | 'FAIL'; rep.violations = ['R index PIP 112° > 105', ...]
//   checkSequence([rep0.angles, rep1.angles, ...]) -> per-joint jumps over 8°/f
//
// What it measures (all anatomical, from the skinned geometry, not from the pose table that was asked for):
//   finger MCP / PIP / DIP flexion, MCP spread, PIP/DIP sideways bend, DIP ≈ 0.6–0.8 × PIP, progressive curl on
//   relaxed poses, thumb CMC (palmar abduction, in-plane angle, roll) / MCP / IP, thumb pad facing the index side, thumb
//   not through the palm, wrist flexion / deviation / twist, forearm twist, elbow flexion and sideways bend;
//   contact of gripping digits (0–4 mm), sinking > 2 mm into held objects, furniture, the body, clothes, the other hand;
//   fingers crossing through each other.
import * as THREE from 'three';
import { initHands, measureHand, measureArm, handFrame, LIMITS, FINGERS, DIGITS, POSES, skinned, sdf, digitDistance } from './hands.js';

const V3 = THREE.Vector3;
const r1 = (x) => Math.round(x * 10) / 10;

// Body "surface" model for penetration: each limb / torso segment is a capsule axis with a binned surface radius
// (axial × angular bins, median radius of the segment's own skinned vertices). A hand vertex deeper than 2 mm under
// that surface is a penetration.
const BODY_SEGS = [['Pelvis', 'Spine'], ['Spine', 'Spine1'], ['Spine1', 'Spine2'], ['Spine2', 'Neck'], ['Neck', 'Head'],
  ['L_Thigh', 'L_Calf'], ['R_Thigh', 'R_Calf'], ['L_Calf', 'L_Foot'], ['R_Calf', 'R_Foot'],
  ['L_UpperArm', 'L_Forearm'], ['R_UpperArm', 'R_Forearm'], ['L_Forearm', 'L_Hand'], ['R_Forearm', 'R_Hand'], ['L_Clavicle', 'L_UpperArm'], ['R_Clavicle', 'R_UpperArm']];
const NT = 12, NA = 16;
function bodyModel(H, P) {
  const b = H.bones, out = [];
  for (const [a, c] of BODY_SEGS) {
    if (!b[a] || !b[c]) continue;
    const A = b[a].getWorldPosition(new V3()), C = b[c].getWorldPosition(new V3());
    const ax = C.clone().sub(A); const L = ax.length(); if (L < 0.02) continue; ax.normalize();
    const e1 = new V3().crossVectors(ax, Math.abs(ax.y) < 0.9 ? new V3(0, 1, 0) : new V3(1, 0, 0)).normalize(), e2 = new V3().crossVectors(ax, e1);
    const bins = Array.from({ length: NT * NA }, () => []);
    const vs = H.vertsOf(b[a]);
    for (const i of vs) { const p = P[i]; const d = p.clone().sub(A); const t = d.dot(ax) / L; if (t < -0.05 || t > 1.05) continue; const q = d.clone().sub(ax.clone().multiplyScalar(d.dot(ax))); const r = q.length(); const ang = Math.atan2(q.dot(e2), q.dot(e1)); const ti = Math.min(NT - 1, Math.max(0, Math.floor((t + 0.05) / 1.1 * NT))), ai = Math.min(NA - 1, Math.floor((ang + Math.PI) / (2 * Math.PI) * NA)); bins[ti * NA + ai].push(r); }
    const surf = bins.map(arr => { if (arr.length < 3) return null; arr.sort((x, y) => x - y); return arr[Math.floor(arr.length * 0.5)]; });
    const all = bins.flat().sort((x, y) => x - y); if (!all.length) continue;
    out.push({ name: `${a}`, A, ax, L, e1, e2, surf, rmed: all[Math.floor(all.length / 2)], side: a[1] === '_' ? a[0] : null, bone: a });
  }
  return out;
}
function depthUnderBody(seg, p) {
  const d = p.clone().sub(seg.A); const t = d.dot(seg.ax) / seg.L; if (t < -0.02 || t > 1.02) return -1;
  const q = d.clone().sub(seg.ax.clone().multiplyScalar(d.dot(seg.ax))); const r = q.length(); if (r > seg.rmed * 1.6) return -1;
  const ang = Math.atan2(q.dot(seg.e2), q.dot(seg.e1)); const ti = Math.min(NT - 1, Math.max(0, Math.floor((t + 0.05) / 1.1 * NT))), ai = Math.min(NA - 1, Math.floor((ang + Math.PI) / (2 * Math.PI) * NA));
  const sr = seg.surf[ti * NA + ai]; if (sr == null) return -1;
  return sr - r; // > 0: under the surface
}
// the other hand as capsules (finger segments) + a palm slab
function handCapsules(H, s, P) {
  const b = H.bones, caps = [];
  for (let f = 0; f <= 4; f++) {
    const chain = ['', '1', '2'].map(sg => b[`${s}_Finger${f}${sg}`]);
    for (let k = 0; k < 3; k++) {
      const A = chain[k].getWorldPosition(new V3());
      const C = k < 2 ? chain[k + 1].getWorldPosition(new V3()) : chain[2].localToWorld(H.side[s].tipL[f].clone());
      const vs = H.vertsOf(chain[k]); const rr = vs.map(i => distSeg(P[i], A, C)).sort((x, y) => x - y);
      caps.push({ A, C, r: rr.length ? rr[Math.floor(rr.length * 0.5)] : 0.007, f, k });
    }
  }
  return caps;
}
function distSeg(p, A, C) { const ab = C.clone().sub(A); const t = Math.max(0, Math.min(1, p.clone().sub(A).dot(ab) / ab.lengthSq())); return p.distanceTo(A.clone().add(ab.multiplyScalar(t))); }
function segSeg(a0, a1, b0, b1) { let best = Infinity; for (let i = 0; i <= 8; i++) { const p = a0.clone().lerp(a1, i / 8); best = Math.min(best, distSeg(p, b0, b1)); } for (let i = 0; i <= 8; i++) { const p = b0.clone().lerp(b1, i / 8); best = Math.min(best, distSeg(p, a0, a1)); } return best; }

export function checkHands(human, opts = {}) {
  const H = initHands(human);
  human.updateMatrixWorld(true);
  const V = [], add = (msg) => V.push(msg);
  const angles = {}, contacts = [], pen = {};
  const poses = opts.poses || { L: H.side.L.poseName, R: H.side.R.poseName };
  // ---------- skinned positions (all vertices once)
  const n = H.dom.length, P = new Array(n);
  for (let i = 0; i < n; i++) P[i] = skinned(H, i, new V3());

  for (const s of ['L', 'R']) {
    const S = H.side[s];
    const pn = poses[s];
    if (!pn || !POSES[pn] && pn !== 'custom' && pn !== 'blend') add(`${s} hand has no named pose (${pn}) — the FBX default hand is not allowed`);
    const pose = POSES[pn] || S.pose || {};
    const m = measureHand(H, s), arm = measureArm(H, s);
    angles[s] = { ...m, arm };
    // ---------- fingers
    const tot = {};
    for (const f of FINGERS) {
      const a = m[f]; tot[f] = a.mcp + a.pip + a.dip;
      const lim = (v, [lo, hi], what) => { if (v < Math.min(lo, LIMITS.hyper) || v > hi) add(`${s} ${f} ${what} ${r1(v)}° outside ${lo}…${hi}`); };
      lim(a.mcp, LIMITS.mcp, 'MCP flexion'); lim(a.pip, LIMITS.pip, 'PIP flexion'); lim(a.dip, LIMITS.dip, 'DIP flexion');
      for (const [k, v] of [['MCP', a.mcp], ['PIP', a.pip], ['DIP', a.dip]]) if (v < LIMITS.hyper) add(`${s} ${f} ${k} hyperextended ${r1(v)}° (< ${LIMITS.hyper})`);
      if (Math.abs(a.spread) > LIMITS.spread[f]) add(`${s} ${f} MCP spread ${r1(a.spread)}° beyond ±${LIMITS.spread[f]}`);
      if (Math.abs(a.pipSide) > LIMITS.jointSide) add(`${s} ${f} PIP bends sideways ${r1(a.pipSide)}°`);
      if (Math.abs(a.dipSide) > LIMITS.jointSide) add(`${s} ${f} DIP bends sideways ${r1(a.dipSide)}°`);
      if (a.pip >= LIMITS.dipRatioFrom) { const lo = LIMITS.dipRatio[0] * a.pip - LIMITS.dipRatioTol, hi = LIMITS.dipRatio[1] * a.pip + LIMITS.dipRatioTol; if (a.dip < lo || a.dip > hi) add(`${s} ${f} DIP ${r1(a.dip)}° not ≈ 0.6–0.8 × PIP ${r1(a.pip)}°`); }
      else if (a.dip > a.pip + LIMITS.dipRatioTol + 6) add(`${s} ${f} DIP ${r1(a.dip)}° bent more than a near-straight PIP ${r1(a.pip)}°`);
    }
    if (pose.progressive) {
      const T = LIMITS.progressiveTol; const ord = ['index', 'middle', 'ring', 'pinky'];
      for (let k = 1; k < 4; k++) if (tot[ord[k]] < tot[ord[k - 1]] - T) add(`${s} curl not progressive: ${ord[k]} ${r1(tot[ord[k]])}° < ${ord[k - 1]} ${r1(tot[ord[k - 1]])}°`);
    }
    // ---------- thumb
    const t = m.thumb, TL = LIMITS.thumb;
    for (const k of ['abd', 'ang', 'roll', 'mcp', 'ip']) if (t[k] < TL[k][0] || t[k] > TL[k][1]) add(`${s} thumb ${k.toUpperCase()} ${r1(t[k])}° outside ${TL[k][0]}…${TL[k][1]}`);
    if (Math.abs(t.mcpSide) > TL.side) add(`${s} thumb MCP bends sideways ${r1(t.mcpSide)}°`);
    if (Math.abs(t.ipSide) > TL.side) add(`${s} thumb IP bends sideways ${r1(t.ipSide)}°`);
    if (t.padToIndex < 0) add(`${s} thumb pad faces away from the index side (${r1(t.padToIndex)})`);
    if (t.palmClearMM < 6) add(`${s} thumb folded through the palm (${r1(t.palmClearMM)} mm above the palm plane)`);
    // ---------- wrist / forearm / elbow
    if (arm.wristFlex < LIMITS.wristFlex[0] || arm.wristFlex > LIMITS.wristFlex[1]) add(`${s} wrist flexion ${r1(arm.wristFlex)}° outside ${LIMITS.wristFlex.join('…')}`);
    if (arm.wristDev < LIMITS.wristDev[0] || arm.wristDev > LIMITS.wristDev[1]) add(`${s} wrist deviation ${r1(arm.wristDev)}° outside ${LIMITS.wristDev.join('…')}`);
    if (Math.abs(arm.wristTwist) > LIMITS.wristTwist) add(`${s} wrist twisted ${r1(arm.wristTwist)}° — twist belongs in the forearm`);
    if (Math.abs(arm.forearmTwist) > LIMITS.forearmTwist) add(`${s} forearm twist ${r1(arm.forearmTwist)}° beyond ±${LIMITS.forearmTwist}`);
    if (arm.elbow < LIMITS.elbow[0] - 3 || arm.elbow > LIMITS.elbow[1]) add(`${s} elbow ${r1(arm.elbow)}° outside ${LIMITS.elbow.join('…')} (bends one way only)`);
    if (Math.abs(arm.elbowSide) > LIMITS.elbowSide) add(`${s} elbow bends sideways ${r1(arm.elbowSide)}°`);
    // ---------- fingers through each other (same hand)
    const caps = handCapsules(H, s, P);
    const fin = (f) => caps.filter(c => c.f === f);
    const pairs = [[1, 2], [2, 3], [3, 4], [0, 1], [0, 2]];
    for (const [fa, fb] of pairs) for (const ca of fin(fa)) for (const cb of fin(fb)) {
      if (fa === 0 && ca.k === 0) continue; // the thumb metacarpal lies against the index base by design
      if (ca.k === 0 && cb.k === 0) continue; // knuckles sit side by side
      const d = segSeg(ca.A, ca.C, cb.A, cb.C), need = 0.62 * (ca.r + cb.r);
      if (d < need) add(`${s} ${DIGITS[fa]} seg${ca.k} passes into ${DIGITS[fb]} seg${cb.k} (${r1(d * 1000)} mm apart, needs ${r1(need * 1000)})`);
    }
    S._caps = caps;
  }

  // ---------- contact
  const sinkM = LIMITS.sink / 1000;
  for (const h of opts.held || []) {
    const ds = h.digits || POSES[poses[h.side]]?.grip || [];
    for (const dg of ds) {
      const d = digitDistance(H, h.side, dg, h.shape, h.seg || (dg === 'palm' ? 'any' : POSES[poses[h.side]]?.seg) || 'tip') * 1000;
      contacts.push({ side: h.side, digit: dg, object: h.shape.name, mm: r1(d) });
      if (d > LIMITS.contact[1]) add(`${h.side} ${dg} does not touch ${h.shape.name}: ${r1(d)} mm away (needs 0–${LIMITS.contact[1]})`);
    }
  }
  for (const sp of opts.support || []) {
    for (const dg of sp.digits || ['palm']) {
      const d = digitDistance(H, sp.side, dg, sp.shape, 'any') * 1000; contacts.push({ side: sp.side, digit: dg, object: sp.shape.name, mm: r1(d), support: true });
      if (d > LIMITS.contact[1]) add(`${sp.side} ${dg} does not rest on ${sp.shape.name}: ${r1(d)} mm above it`);
    }
    if (sp.tips) { const ok = FINGERS.map(f => ({ f, d: digitDistance(H, sp.side, f, sp.shape, 'tip') * 1000 })); for (const o of ok) contacts.push({ side: sp.side, digit: o.f, object: sp.shape.name, mm: r1(o.d), support: true }); const n = ok.filter(o => o.d <= LIMITS.contact[1]).length; if (n < sp.tips) add(`${sp.side} only ${n} fingertips rest on ${sp.shape.name} (needs ${sp.tips})`); }
  }

  // ---------- penetration
  const body = bodyModel(H, P);
  const shapes = [...(opts.held || []).map(h => h.shape), ...(opts.support || []).map(s => s.shape), ...(opts.colliders || [])];
  const uniq = [...new Set(shapes)];
  for (const s of ['L', 'R']) {
    const S = H.side[s], o = s === 'L' ? 'R' : 'L';
    const vs = S.verts.hand;
    const worst = {};
    const region = new Map(); for (const i of S.verts.palm?.any || []) region.set(i, 'palm'); for (const dg of DIGITS) for (const i of S.verts[dg]?.any || []) region.set(i, dg);
    let cur = 'hand';
    const note = (what, depth) => { if (!worst[what] || depth > worst[what].d) worst[what] = { d: depth, n: (worst[what]?.n || 0) + 1, at: cur }; else worst[what].n++; };
    for (const i of vs) {
      cur = region.get(i) || 'heel/back of the hand';
      const p = P[i];
      for (const sh of uniq) { const d = sdf(sh, p); if (d < -sinkM) note(`${sh.name}`, -d); }
      for (const seg of body) { if (seg.side === s && /Forearm|Hand|UpperArm|Clavicle/.test(seg.bone)) continue; const dp = depthUnderBody(seg, p); if (dp > sinkM) note(`body ${seg.bone}`, dp); }
      for (const c of H.side[o]._caps) { const d = distSeg(p, c.A, c.C); if (d < c.r * 0.55) note(`other hand ${DIGITS[c.f]}`, c.r - d); }
    }
    for (const [what, w] of Object.entries(worst)) if (w.n >= 3) add(`${s} hand sinks ${r1(w.d * 1000)} mm into ${what} (${w.n} vertices, deepest at the ${w.at})`);
    pen[s] = Object.fromEntries(Object.entries(worst).map(([k, w]) => [k, { mm: r1(w.d * 1000), verts: w.n, at: w.at }]));
  }
  // ---------- thin objects (paper, envelopes): "sinking > 2 mm" can never fire on a 0.4 mm sheet. The sheet passes THROUGH
  // a hand when one bone's flesh has vertices on both faces inside the sheet's outline. A 5 mm band at the edge is exempt:
  // that is where a held edge sits in the thumb web. A digit wrapping round the edge (bones on different sides) is fine.
  for (const sh of uniq) {
    if (sh.type !== 'box') continue;
    const hv = [sh.half.x, sh.half.y, sh.half.z]; const th = hv.indexOf(Math.min(...hv)); if (hv[th] * 2 > 0.003) continue;
    const ax = ['x', 'y', 'z'], u = ax[(th + 1) % 3], v = ax[(th + 2) % 3], w = ax[th], m = 0.005;
    sh.mesh.updateWorldMatrix(true, false); const sc = sh.mesh.matrixWorld.getMaxScaleOnAxis();
    for (const s of ['L', 'R']) {
      const bones = [[`hand`, H.bones[`${s}_Hand`]]]; for (let f = 0; f < 5; f++) for (const sg of ['', '1', '2']) bones.push([`${DIGITS[f]}${sg ? ' ' + (+sg + 1) : ' 1'}`, H.bones[`${s}_Finger${f}${sg}`]]);
      for (const [nm, bn] of bones) {
        let front = 0, back = 0;
        for (const i of H.vertsOf(bn)) {
          const q = sh.mesh.worldToLocal(P[i].clone()).sub(sh.c);
          if ((sh.half[u] - Math.abs(q[u])) * sc < m || (sh.half[v] - Math.abs(q[v])) * sc < m) continue;
          const d = q[w] * sc; if (d > 0.0015) front++; else if (d < -0.0015) back++;
        }
        if (front >= 3 && back >= 3) add(`${s} ${nm === 'hand' ? 'palm' : nm.replace(/ (\d)$/, ' segment $1')} passes through ${sh.name} (${front} vertices in front, ${back} behind, inside its outline)`);
      }
    }
  }
  const round = (o) => JSON.parse(JSON.stringify(o, (k, v) => typeof v === 'number' ? r1(v) : v));
  return { label: opts.label || '', verdict: V.length ? 'FAIL' : 'PASS', violations: V, poses, angles: round(angles), contacts, penetration: pen };
}

// Frame sequence: per-joint change over LIMITS.jump (8°) between consecutive frames = a pop / jitter.
export function checkSequence(list, { jump = LIMITS.jump } = {}) {
  const V = [];
  const flat = (a, pre = '', out = {}) => { for (const [k, v] of Object.entries(a)) { if (typeof v === 'number' && !/padToIndex|palmClear/.test(k)) out[pre + k] = v; else if (v && typeof v === 'object') flat(v, pre + k + '.', out); } return out; };
  const F = list.map(a => flat(a));
  for (let i = 1; i < F.length; i++) for (const k of Object.keys(F[i])) { const d = Math.abs(F[i][k] - (F[i - 1][k] ?? F[i][k])); if (d > jump) V.push(`frame ${i - 1}→${i}: ${k} jumps ${r1(d)}°`); }
  return { verdict: V.length ? 'FAIL' : 'PASS', violations: V };
}
