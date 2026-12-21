// @ts-nocheck
// ★ V45 STORY REBUILD builder D — the man from behind in the desk set (SLIDE only, between the two hard cuts T46().manA … manB).
//   The Rocketbox `banker` (Bankers cast, MIT) is loaded ONCE (delayRender / continueRender), the loaded Group cached at module level,
//   and RE-POSED ON EVERY RENDER by d46_manpose.js (never in a memo). He sits in V41's leather chair (turned to face the desk).
import React, { useEffect, useState } from "react";
import { delayRender, continueRender, staticFile } from "remotion";
import { loadMan46, poseMan46, MAN46 } from "./d46_manpose";
import { Chair } from "./b_chair41";

let _man = null, _promise = null;
const getMan = () => {
  if (!_promise) _promise = loadMan46(staticFile("people/models/")).then((m) => { _man = m; return m; });
  return _promise;
};

export const manRef46 = () => _man;
export const Man46 = ({ f, stand = false, children = null }) => {
  const [, setOk] = useState(!!_man);
  useEffect(() => {
    if (_man) return undefined;
    const h = delayRender("d46: the man from behind loads");
    getMan().then(() => { setOk(true); continueRender(h); }).catch((e) => { console.error("d46 man", e); continueRender(h); });
    return undefined;
  }, []);
  if (!_man) return null;
  poseMan46(_man, f, stand);
  return <><primitive object={_man.root} />{stand && children ? children(_man) : null}</>;
};

/** the V41 leather chair, turned to face the desk and scaled to a 0.476 m seat (its own group offset undone) */
export const Chair46 = () => (
  <group position={[MAN46.chair.x, 0, MAN46.chair.z]} rotation={[0, Math.PI, 0]} scale={[1, MAN46.chair.sy, 1]}>
    <group rotation={[0, -0.1, 0]}>
      <group position={[-0.02, 0, 0.95]}>
        <Chair />
      </group>
    </group>
  </group>
);
