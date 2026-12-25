// @ts-nocheck
import { ST as D } from "../src/w3d/eq_datacenter";
import { ST as C } from "../src/w3d/eq_cutoff";
import { ST as Q } from "../src/w3d/eq_question";
import { glide } from "../src/w3d/dq_cam";
for (const s of [D, C, Q]) { s.shots(); console.log(s.id, JSON.stringify(glide.last)); }
