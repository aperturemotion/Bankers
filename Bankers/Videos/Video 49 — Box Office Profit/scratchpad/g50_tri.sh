#!/usr/bin/env bash
# triangle count per mesh of the lobby: a probe is put into bo_lobby.tsx for one small still, then the file is put back
cd "$(dirname "$0")/.."; cp src/w3d/bo_lobby.tsx out/bo_lobby.keep; trap 'cp out/bo_lobby.keep src/w3d/bo_lobby.tsx' EXIT
python3 - <<'P'
p='src/w3d/bo_lobby.tsx'; s=open(p).read()
s=s.replace('import { WIN } from "./windows";','''import { WIN } from "./windows";
import { cancelRender as CR } from "remotion"; import { useFrame as UF } from "@react-three/fiber"; import * as TH from "three";
const Tri = () => { const r = React.useRef(null), n = React.useRef(0); UF(() => { if (++n.current < 3) return; let t = 0; const L = [], B = {}; const root = r.current.parent; root.children.forEach((c, ci) => c.traverse((o) => { if (o.isMesh && o.geometry.attributes.position) { const a = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3, k = o.isInstancedMesh ? o.count : 1; t += a * k; B[ci] = (B[ci] || 0) + a * k; o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox, f = (v) => [v.x, v.y, v.z].map((q) => q.toFixed(2)).join(","); L.push([a * k, Math.round(a) + "x" + k + " g" + ci + " " + (o.material.color ? o.material.color.getHexString() : "") + " [" + f(b.min) + " " + f(b.max) + "]"]); } })); L.sort((a, b) => b[0] - a[0]); CR(new Error("TRI_TOTAL " + Math.round(t) + " by " + JSON.stringify(B) + " ## " + (process.env.NODE_ENV === "x" ? L : [...L.slice(0, 14), ...L.filter((q) => q[1].includes(" g4 ")).slice(0, 60)]).map((q) => Math.round(q[0]) + " = " + q[1]).join(" ## "))); }); return <group ref={r} />; };''',1)
s=s.replace("<C48Redraw />","<Tri /><C48Redraw />",1); open(p,'w').write(s)
P
mkdir -p out/t; STILL_OUT=out/t PORT_STILL=6187 bash /dev/shm/m49/stq.sh --scale 0.2 1622 > out/t/log.txt 2>&1; grep -o "TRI_TOTAL.*" out/t/log.txt | head -1 | sed 's/ ## /\n/g'
