// @ts-nocheck
import { BAYS, bayLen, at } from "../src/w3d/e49_bowl";
console.log(BAYS.map((b, i) => i + b.k + ":" + bayLen(b, 14.4).toFixed(1) + "/" + bayLen(b, 24.1).toFixed(1)).join(" "));
