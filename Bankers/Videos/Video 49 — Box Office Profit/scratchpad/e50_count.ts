// @ts-nocheck
import * as B from "../src/w3d/e49_bowl"; import * as C from "../src/w3d/e49_stadcam";
const n = (l) => l.filter((_, i) => B.ordOf(i, l.length) < 0.43).length;
console.log("chairs", B.CHAIRS.length, "sold", n(B.CHAIRS), "| stands", B.STAND.length, "sold", n(B.STAND), "| on sale", B.SEATS, "sold", n(B.CHAIRS) + n(B.STAND), "=", (100 * (n(B.CHAIRS) + n(B.STAND))) / B.SEATS, "% | closed", B.SHUT.length, "| LIT", B.LIT);
if (C.lit) for (const f of [C.A, C.T_FILL, C.T_NEEDS, C.T_43 - 1, C.T_43, C.E]) console.log(f, "sold", C.lit(f).toFixed(4));
