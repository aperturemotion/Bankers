import { FANS } from "../src/w3d/a49_crowd";
const n={}; FANS.forEach(o=>n[o.r]=(n[o.r]||0)+1); console.log(FANS.length, n, "capes", FANS.filter(o=>o.cape).length, "phones", FANS.filter(o=>/phone/.test(o.key)).length);
process.exit(0);
