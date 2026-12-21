// @ts-nocheck
// ★ V46 builder C — what the three stations share: the bay's light (identical in all three, so where two are mounted at once their
//   cross-faded house lights sum to the same light: no lighting change across the glide fill → perday), the gate that draws the shared
//   set ONCE where their mount ranges overlap (the earlier station draws it until its `to`), and the world-coordinate helper.
import React from "react";
import { LoadingBay, O_C } from "./c47_set";

export const W = (p) => [p[0] + O_C[0], p[1] + O_C[1], p[2] + O_C[2]];
// ★ v2: a neutral warm-white key, the house's blue fill and rim turned right down (NeutralLook49 adds the neutral fill)
export const LIGHT = { target: [2, 2, 6], shadowBox: 18, keyI: 1.55, keyColor: "#fff4e8", fillI: 0.12, rimI: 0.2, key: [-10, 16, 13] };
/** the Scene for one station: draws the bay only on frames where no earlier station of ours (mounted) is drawing it */
export const gatedScene = (fromF, toF, prevTo) => ({ f }) => (f > prevTo && f >= fromF && f <= toF ? <LoadingBay f={f} /> : null);
