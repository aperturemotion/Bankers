// @ts-nocheck
import { courtGlide } from "../src/w3d/eq_court";
import { porchGlide } from "../src/w3d/eq_porch";
const c = courtGlide().info, p = porchGlide().info;
console.log("court", JSON.stringify({ L: Math.round(c.L), peak: c.peak.toFixed(1), keyAt: c.keyAt }));
console.log("porch", JSON.stringify({ L: Math.round(p.L), peak: p.peak.toFixed(1), keyAt: p.keyAt }));
