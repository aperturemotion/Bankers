import { FANS } from "../src/w3d/a49_crowd";
import { SHOTS } from "../src/w3d/a49_lay";
const s = SHOTS()[0], p = s.pos, t = s.target, k = 960/Math.tan((s.fov*Math.PI)/360);
FANS.map((o,i)=>{ const d=p[2]-o.z; return {i,key:o.key,s:o.s,r:o.r,x:+o.x.toFixed(2),z:+o.z.toFixed(2),px:Math.round(540+k*(o.x-p[0])/d), d:+d.toFixed(1)}; }).filter(q=>q.d<9).sort((a,b)=>a.d-b.d).forEach(q=>console.log(JSON.stringify(q)));
process.exit(0);
