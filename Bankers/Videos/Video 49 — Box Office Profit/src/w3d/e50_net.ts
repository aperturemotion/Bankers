// @ts-nocheck
// ★ V49 builder E (round 3) — THE NOTE AS A NET (shared by the offline simulation scratchpad/e50_sim.ts and the film's e50_bill.tsx): nodes ≈ 2 mm apart whose columns and rows run exactly along
//   the three tears (e50_tray cur), so each torn lip has its own nodes. Pieces: L left third, R right third, B front strip, S what stays for the studio.
import * as Y from "./e50_tray";
const { BW, BH, cur } = Y;
export const CL = 18, CR = 58, NC = 76, RB = 24, NR = 32;
/** column c, row r → material point (u, v) in metres from the note's middle */
export const mat = (c, r) => { let u = 0, v = -BH / 2 + (BH * r) / NR; for (let i = 0; i < 8; i++) { const a = cur(0, v), b = cur(1, v); u = c <= CL ? -BW / 2 + ((a + BW / 2) * c) / CL : c <= CR ? a + ((b - a) * (c - CL)) / (CR - CL) : b + ((BW / 2 - b) * (c - CR)) / (NC - CR); const m = cur(2, u); v = r <= RB ? -BH / 2 + ((m + BH / 2) * r) / RB : m + ((BH / 2 - m) * (r - RB)) / (NR - RB); } return [u, v]; };
export const PC = { L: [0, CL, 0, NR], R: [CR, NC, 0, NR], S: [CL, CR, 0, RB], B: [CL, CR, RB, NR] }, KEYS = ["L", "R", "S", "B"];
let n0 = 0; export const BASE = {}; for (const k of KEYS) { BASE[k] = n0; n0 += (PC[k][1] - PC[k][0] + 1) * (PC[k][3] - PC[k][2] + 1); } export const N = n0;
/** node number of (c, r) on piece k */
export const id = (k, c, r) => BASE[k] + (r - PC[k][2]) * (PC[k][1] - PC[k][0] + 1) + (c - PC[k][0]);
let MT = null; export const mats = () => { if (MT) return MT; MT = new Float64Array(N * 2); for (const k of KEYS) { const [a, b, c, d] = PC[k]; for (let r = c; r <= d; r++) for (let q = a; q <= b; q++) { const m = mat(q, r), i = id(k, q, r); MT[i * 2] = m[0]; MT[i * 2 + 1] = m[1]; } } return MT; };
