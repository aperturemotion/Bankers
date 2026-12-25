// @ts-nocheck
import { SEATLIST, LIT } from "../src/w3d/e49_bowl";
import { lit, A, E, T_43, T_FILL } from "../src/w3d/e49_stadcam";
import { bowlGroup } from "../src/w3d/e49_bowlset";
import { cityForCount } from "../src/w3d/e49_cityset";
let tot = 0; const rows = [];
const g = bowlGroup(); g.traverse((o) => { if (!o.geometry) return; const G = o.geometry, n = (G.index ? G.index.count : G.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); tot += n; rows.push([Math.round(n), o.isInstancedMesh ? o.count : 1]); });
console.log("bowl tris", Math.round(tot), rows.sort((a, b) => b[0] - a[0]).slice(0, 12).map((r) => r.join("x")).join(" "), "seats A/B/C", g.userData.counts.join("/"));
{ let t = 0; const q = []; cityForCount().traverse((o) => { if (!o.geometry) return; const G = o.geometry, n = (G.index ? G.index.count : G.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); t += n; q.push(Math.round(n)); }); console.log('city tris', Math.round(t), q.sort((a, b) => b - a).slice(0, 8).join(' ')); }
// what the shader shows: every instance's own aOrd against uN
for (const f of [T_FILL, T_FILL + 1, 986, 1027, T_43 - 1, T_43, T_43 + 10, E]) { let on = 0, all = 0; const u = lit(f); g.traverse((o) => { if (o.isInstancedMesh && o.geometry.attributes.aOrd) { const a = o.geometry.attributes.aOrd.array; for (let i = 0; i < a.length; i++) { all++; if (u - a[i] >= 1) on++; } } }); console.log(f, "uN", u.toFixed(2), "fully lit", on, "of", all, (100 * on / all).toFixed(3) + "%"); }
