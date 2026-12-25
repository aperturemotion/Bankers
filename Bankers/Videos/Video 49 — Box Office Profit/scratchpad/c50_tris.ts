// @ts-nocheck
// ★ V49 builder C — triangles of the alley, the machine and the strip: the components are called with a stand-in dispatcher and every geometry they return is counted (instances × count).
import * as React from "react"; import * as THREE from "three";
import { Alley } from "../src/w3d/b49_alley"; import { Kiosk } from "../src/w3d/b49_kiosk"; import * as P from "../src/w3d/b49_paper"; import { Model } from "../src/w3d/c50_kit";
const D = { useMemo: (f) => f(), useCallback: (f) => f, useRef: (v) => ({ current: v }), useState: (v) => [typeof v === "function" ? v() : v, () => {}], useReducer: (r, v) => [v, () => {}], useContext: (c) => (c._currentValue === false ? true : c._currentValue), useEffect() {}, useLayoutEffect() {}, useInsertionEffect() {}, useImperativeHandle() {}, useId: () => "x", useDebugValue() {}, use: (c) => c._currentValue, useSyncExternalStore: (a, b) => b() };
const I = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE ?? React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED; if ("H" in I) I.H = D; else I.ReactCurrentDispatcher.current = D;
const tri = (g) => (g?.index ? g.index.count : g?.attributes?.position?.count ?? 0) / 3; const by = {}, bad = {}; let models = {};
const GEO = { planeGeometry: THREE.PlaneGeometry, boxGeometry: THREE.BoxGeometry, circleGeometry: THREE.CircleGeometry, cylinderGeometry: THREE.CylinderGeometry, sphereGeometry: THREE.SphereGeometry };
const add = (k, n) => { by[k] = (by[k] ?? 0) + n; };
const walk = (e, own) => { if (e == null || typeof e !== "object") return; if (Array.isArray(e)) return e.forEach((c) => walk(c, own)); const { type: t, props: p } = e; if (!p) return;
  if (t === Model) { models[p.id] = (models[p.id] ?? 0) + (p.list?.length ?? 1); return; }
  if (typeof t === "function" || (t && typeof t === "object" && (t.type || t.render))) { const F = typeof t === "function" ? t : t.type ?? t.render, n = F.displayName || F.name || "?"; const o = own.length < 2 ? [...own, n] : own; try { walk(F(p, null), o); } catch (x) { const k = o.join(">") + " / " + n; bad[k] = String(x.message).slice(0, 90); } return; }
  const k = own.join(">"); if (t === "mesh" && p.geometry) add(k, tri(p.geometry)); if (t === "instancedMesh") add(k, tri(p.args?.[0] ?? p.geometry) * (p.args?.[2] ?? 1)); if (GEO[t]) add(k, tri(new GEO[t](...(p.args ?? [])))); walk(p.children, own); };
for (const [n, C, p] of [["Alley", Alley, { f: 300 }], ["Kiosk", Kiosk, {}], ...Object.entries(P).filter(([k, v]) => /^[A-Z][a-z]/.test(k) && typeof v === "function").map(([k, v]) => [k, v, { f: 300 }])]) walk(React.createElement(C, p), []);
const T = Object.entries(by).sort((a, b) => b[1] - a[1]); let s = 0; T.forEach(([k, v]) => { s += v; }); T.slice(0, 26).forEach(([k, v]) => console.log(String(Math.round(v)).padStart(9), k)); console.log("built geometry", Math.round(s), "models", JSON.stringify(models)); console.log("NOT COUNTED", JSON.stringify(bad, null, 1)); process.exit(0);
