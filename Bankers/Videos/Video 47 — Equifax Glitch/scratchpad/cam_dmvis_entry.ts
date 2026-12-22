// @ts-nocheck
// CAM builder: doormat visibility — per frame, the slot and the card's screen position (% of 1080×1920) and the image speed
import { ST } from "../src/w3d/eq_doormat";
import { envPose, ENV_REST, SLOT } from "../src/w3d/req_hall";
import { imgStep } from "../src/w3d/cameq_glide";
import { wAt } from "../src/w3d/windows";
const O = ST.origin, t0 = wAt("sent", 1460) - 3;
const sh = ST.shots();
const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const cam = (f) => { const s = sh.find((x) => x.b === f); const d = drift(f); return { pos: s.pos.map((v, j) => v + d[j]), target: s.target, fov: s.fov }; };
const sub = (a, b) => a.map((v, j) => v - b[j]), nrm = (a) => Math.hypot(...a), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const proj = (k, p) => { let fw = sub(k.target, k.pos); fw = fw.map((v) => v / nrm(fw)); let r = cross(fw, [0, 1, 0]); r = r.map((v) => v / nrm(r)); const up = cross(r, fw); const rel = sub(p, k.pos), z = dot(rel, fw), th = Math.tan(k.fov * Math.PI / 360);
  return [Math.round(50 + 50 * dot(rel, r) / (z * th * 0.5625)), Math.round(50 - 50 * dot(rel, up) / (z * th))]; };
const W = (p) => p.map((v, j) => v + O[j]);
let line = "";
for (let f = 1445; f <= 1519; f++) {
  const k = cam(f), e = envPose(f, t0), v = f < 1519 ? imgStep(k, cam(f + 1)).toFixed(1) : "";
  line += `${f} v${v} slot${proj(k, W([0, SLOT.y, 0]))} card${e.vis ? proj(k, W(e.p)) : "-"}${f % 3 === 2 ? "\n" : "  |  "}`;
}
console.log(line);
