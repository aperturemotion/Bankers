// @ts-nocheck
import { boothShots } from "../src/w3d/e50_boothcam"; import { imgStep } from "../src/w3d/cameq_glide";
for (const v0 of [23]) for (const ramp of [[0.18, 0.55], [0.12, 0.5], [0.12, 0.62]]) { const s = boothShots({ v0, ramp }), v = []; for (let i = 1; i < s.length; i++) v.push(imgStep(s[i - 1], s[i])); console.log(v0, ramp.join("/"), v.map((x) => x.toFixed(0)).join(" ")); }
