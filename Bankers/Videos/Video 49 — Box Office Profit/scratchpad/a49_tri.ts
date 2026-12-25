import { FANS } from "../src/w3d/a49_crowd";
import * as F from "../src/w3d/a49_front"; import * as S from "../src/w3d/a49_street"; import * as H from "../src/w3d/a49_hall"; import fs from "fs";
const tri = (m) => { let n = 0; for (const k in m.b ?? m.buckets ?? {}) {} const g = m.build(new Proxy({}, { get: () => ({ userData: {} }) })); g.traverse((o) => { if (o.geometry) n += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; }); return Math.round(n); };
const J = JSON.parse(fs.readFileSync("public/a49_people/figures.json", "utf8")); let c = 0; FANS.forEach((o) => J[o.key].parts.forEach((p) => (c += p.ni / 3)));
console.log("crowd", c, "wall", tri(F._wall()), "leaf", tri(F._leaf(1)) * 2, "town", tri(S._town()), "ropes", tri(S._ropes()), "shell", tri(H._shell()), "rail", tri(H.rail()), "seat", tri(H._seat()), "x", H._n);
process.exit(0);
