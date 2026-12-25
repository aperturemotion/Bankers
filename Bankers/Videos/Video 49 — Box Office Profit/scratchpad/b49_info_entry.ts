// @ts-nocheck
import * as L from "../src/w3d/b49_lay";
import { imgStep } from "../src/w3d/cameq_glide";
const A = L.AT(); console.log(JSON.stringify(A));
let pp = L.paperAt(A.s + 1);
for (let f = A.s + 1; f <= A.e + 8; f += (f < A.s + 24 ? 2 : 6)) { const k = L.camAt(f), n = L.camAt(f + 1), P = L.paperAt(f), hx = L.heroX(f), dP = L.paperAt(f + 1) - P;
  const lead = L.lineAt(Math.max(0, P)).p, h = L.lineAt(Math.max(0, L.sOfX(hx))).p;
  const c = [-1, 1].map((q) => { const p = L.lineAt(Math.max(0, L.sOfX(hx) + q * 0.23)).p; return [L.px([p[0], p[1] + 0.14, p[2]], f), L.px([p[0], p[1] - 0.14, p[2]], f)].map((v) => v.slice(0, 2).map(Math.round)); });
  console.log(f, "cam", k.pos.map((v) => v.toFixed(2)).join(), "v", imgStep(k, n).toFixed(1), "paper", P.toFixed(2), "+" + (dP * 1000).toFixed(0) + "mm", "lead", lead.map((v) => v.toFixed(2)).join(), L.px(lead, f).slice(0, 2).map(Math.round).join(), "hero", hx.toFixed(2), JSON.stringify(c)); }
