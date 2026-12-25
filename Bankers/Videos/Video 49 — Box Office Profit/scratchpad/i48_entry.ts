import { PLATE, GIFTS, T, HT, LEVEL, TAG, sagAt, press } from "../src/w3d/i48_lay";
const P = PLATE(), t = T(), pose = (x: number, z: number, k: number) => [t.R - 1, t.R].map((f) => sagAt(x, z, k, f));
console.log(JSON.stringify({ T: t, HT, LEVEL, TAG, GIFTS, live: P.live, cells: P.cells.map((c: any) => ({ ...c, pose: pose(c.c[0], c.c[1], c.i) })), g: GIFTS.map((g: any, i: number) => pose(g.x, g.z, 500 + i)), D: [P.D0, P.D1, P.DM] }));
