#!/bin/bash
# after a layout change: collision of the ticket's flight with the falling boxes (deepest overlap per frame, cm)
cat > /tmp/claude-0/s/442880404940/scratchpad/tcol.ts <<'T'
import { ticketAt, TICKET, BOX, FLOOR, T, rot } from "/home/user/bankers/Bankers/Videos/Video 48 — Christmas Cost/src/w3d/h48_lay";
import { FALL } from "/home/user/bankers/Bankers/Videos/Video 48 — Christmas Cost/src/w3d/h48_fall";
import { camH } from "/home/user/bankers/Bankers/Videos/Video 48 — Christmas Cost/src/w3d/h48_cam";
const B = [...BOX, ...FLOOR], { R, cut } = T(); const o: string[] = [];
for (let f = R; f <= cut; f++) { const [x, y, z, rx, ry, rz] = ticketAt(f), L = FALL[f - R]; let w = 0, who = -1; const c = camH(f).pos;
  let cam = 9; B.forEach((b: any, i: number) => { const P = L.slice(i * 7, i * 7 + 3), q = L.slice(i * 7 + 3, i * 7 + 7), qi = [-q[0], -q[1], -q[2], q[3]];
    { const l = rot(qi, [c[0] - P[0], c[1] - P[1], c[2] - P[2]]), d = Math.max(Math.abs(l[0]) - b.w / 2, Math.abs(l[1]) - b.h / 2, Math.abs(l[2]) - b.d / 2); cam = Math.min(cam, d); }
    for (let u = -4; u <= 4; u++) for (let v = -3; v <= 3; v++) { let p = [u / 8 * TICKET.w, v / 6 * TICKET.h, 0]; const cz = Math.cos(rz), sz = Math.sin(rz); p = [p[0] * cz - p[1] * sz, p[0] * sz + p[1] * cz, 0]; const cx = Math.cos(rx), sx = Math.sin(rx); p = [p[0], p[1] * cx, p[1] * sx]; const cy = Math.cos(ry), sy = Math.sin(ry); p = [p[0] * cy + p[2] * sy, p[1], -p[0] * sy + p[2] * cy]; const l = rot(qi, [p[0] + x - P[0], p[1] + y - P[1], p[2] + z - P[2]]), d = Math.min(b.w / 2 - Math.abs(l[0]), b.h / 2 - Math.abs(l[1]), b.d / 2 - Math.abs(l[2])); if (d > w) { w = d; who = i; } } });
  if (w > 0.002 || cam < 0.12) o.push(`${f}: hit ${(w * 100).toFixed(1)}cm b${who} cam ${cam.toFixed(2)}`); }
console.log(o.join(" | ") || "no overlap, camera clear");
T
npx esbuild /tmp/claude-0/s/442880404940/scratchpad/tcol.ts --bundle --platform=node --format=cjs --outfile=/tmp/claude-0/s/442880404940/scratchpad/tcol.cjs --log-level=error && node /tmp/claude-0/s/442880404940/scratchpad/tcol.cjs
