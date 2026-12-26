// @ts-nocheck
// V49 builder E — a composition of six tiles that together are the booth's first frame seen 1.16 × taller and 1.43 : 1 wide (scratchpad/e50_plate.sh)
import "../src/bnx/fontlocal";
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame, delayRender, continueRender } from "remotion";
import { useFrame } from "@react-three/fiber";
import { FONTS_READY } from "../src/bnx/fonts";
import { World3D, makeCam, HouseLights } from "../src/w3d/kit";
import { ST } from "../src/w3d/bo_booth";
import { PLATE_FOV } from "../src/w3d/e50_cut";
import { WIN } from "../src/w3d/windows";
const FW = 3184, FH = 2227, X = [0, 1052, 2104], Y = [0, 307], F = WIN().booth.start + 1;
const cam = makeCam(ST.shots());
const count = (scene) => { let t = 0; const q = []; scene.traverse((o) => { if (!o.geometry || !o.isMesh) return; let v = o, on = true; while (v) { on = on && v.visible; v = v.parent; } if (!on) return; const G = o.geometry, n = (G.index ? G.index.count : G.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); t += n; q.push(Math.round(n)); }); console.log("TRIS booth", Math.round(t), "meshes", q.length, "largest", q.sort((a, b) => b - a).slice(0, 14).join(" ")); };
const Tile = ({ i }) => { useFrame(({ camera, scene }) => { count(scene); camera.fov = PLATE_FOV; camera.setViewOffset(FW, FH, X[i % 3], Y[Math.floor(i / 3)], 1080, 1920); camera.updateProjectionMatrix(); }); return null; };
const World = () => { const i = useCurrentFrame(), { key: keyPos, ...lt } = ST.light; return <AbsoluteFill style={{ background: "#001C3C" }}><World3D cam={() => cam(F)}><group position={ST.origin}><HouseLights target={[0, 0, 0]} {...lt} gain={1} casts /><ST.Scene f={F} /></group><Tile i={i} /></World3D></AbsoluteFill>; };
const Plate = () => { const [ok, set] = useState(false), [h] = useState(() => delayRender("fonts")); useEffect(() => { const go = () => { set(true); }; FONTS_READY.then(go, go); }, []); useEffect(() => { if (ok) continueRender(h); }, [ok, h]); return ok ? <World /> : <AbsoluteFill />; };
registerRoot(() => <Composition id="E50Plate" component={Plate} durationInFrames={6} fps={30} width={1080} height={1920} />);
