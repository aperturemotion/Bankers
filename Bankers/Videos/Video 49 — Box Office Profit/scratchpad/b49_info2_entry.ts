// @ts-nocheck
import * as THREE from "three";
import { WIN, wAt } from "../src/w3d/windows";
import { glide, imgStep } from "../src/w3d/cameq_glide";
const O = [1000, 0, 400], W = WIN().splice;
const KEY = (az, pitch, d, tx, tz, fov = 34) => { const a = (az * Math.PI) / 180, b = (pitch * Math.PI) / 180, t = [O[0] + tx, 0.2, O[2] + tz]; return { pos: [t[0] + d * Math.sin(a) * Math.cos(b), t[1] + d * Math.sin(b), t[2] + d * Math.cos(a) * Math.cos(b)], target: t, fov }; };
const KEYS = eval(process.env.KEYS || "[KEY(-13, 50, 2.95, -0.05, 0.13), KEY(-5, 47, 3.35, 0.0, 0.17), KEY(3, 44, 3.62, 0.05, 0.20)]");
const S = glide(KEYS, { a: W.start, e: W.end + 8, v0: 5, ramp: [0.3, 0.45] });
const px = (p, k) => { const q = new THREE.Vector3(p[0] + O[0], p[1], p[2] + O[2]); const c = new THREE.PerspectiveCamera(k.fov, 1080 / 1920, 0.01, 100); c.position.set(...k.pos); c.lookAt(...k.target); c.updateMatrixWorld(); q.project(c); return [Math.round(540 + q.x * 540), Math.round(960 - q.y * 960)].join(); };
console.log(JSON.stringify(W), "half", wAt("half.", W.start));
for (const f of [W.start + 1, W.start + 10, W.start + 25, wAt("half.", W.start), W.end - 1, W.end + 8]) { const k = S.find((q) => q.b === f), n = S.find((q) => q.b === f + 1) || k; console.log(f, "v", imgStep(k, n).toFixed(1), "film L", px([-0.57, 0.246, -0.175], k), px([-0.57, 0.246, 0.175], k), "R", px([0.57, 0.246, -0.175], k), px([0.57, 0.246, 0.175], k), "plateT", px([-0.728, 0.114, 0.402], k), px([-0.028, 0.114, 0.402], k), "plateS", px([0.028, 0.114, 0.402], k), px([0.728, 0.114, 0.402], k), "glove", px([-0.62, 0.1, 1.3], k), "tape", px([0.86, 0.34, 1.36], k), "pen", px([0.0, 0.04, 0.9], k), "reel", px([1.62, 0.39, -1.72], k), "lamp", px([-0.7, 1.5, -1.2], k), "knob", px([0, 0.4 + Math.sin(0.56) * 1.12, -0.5 + Math.cos(0.56) * 1.12], k)); }
console.log("--- probes at half. and at start+1");
for (const f of [W.start + 1, wAt("half.", W.start), W.end - 1]) { const k = S.find((q) => q.b === f); for (const p of JSON.parse(process.env.P || "[]")) console.log(f, JSON.stringify(p), px(p, k)); }
