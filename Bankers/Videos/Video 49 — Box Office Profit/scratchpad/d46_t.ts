import { T46 } from "../src/w3d/d46_lay";
import { WIN } from "../src/w3d/windows";
const t: any = T46(); const W: any = WIN();
console.log(JSON.stringify(t));
for (const k of ["day","top","slide","swings","dec4","lessonD"]) console.log(k, JSON.stringify(W[k]));
