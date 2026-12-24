import { BOX, FLOOR, STOOL, T, TAG, stand, tagTrack, rot } from "../src/w3d/h48_lay";
import { WIN } from "../src/w3d/windows";
console.log(JSON.stringify({ BOX, FLOOR, STOOL, T: T(), TAG, W: WIN().hook, D: WIN().depart, a: stand(T().R - 1), b: stand(T().R), track: tagTrack(), s0: stand(0), s24: stand(24), s60: stand(60) }));
import { writeFileSync } from "fs";
const S: any = {}; for (let f = 0; f <= T().R; f++) S[f] = stand(f); writeFileSync("out/h48_stand.json", JSON.stringify(S));
import { camH } from "../src/w3d/h48_cam";
import { imgSpeed } from "../src/w3d/cp_cam";
const C: any = {}; const sp: string[] = []; for (let f = 0; f <= 162; f++) { C[f] = camH(f); if (f % 6 === 0) sp.push(f + ":" + imgSpeed(camH(f), camH(f + 1)).toFixed(0)); } writeFileSync("out/h48_cam.json", JSON.stringify(C)); console.error("px/f", sp.join(" "));
