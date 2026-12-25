// @ts-nocheck
// ★ V49 builder B — STREET: "By December 21, the movie had sold about $1.08 billion of tickets worldwide."
//   A narrow shopping street in Japan at violet dusk, in steady rain. A ticket kiosk prints ONE endless paper ticket: it shoots up out of its slot, bends over,
//   turns its face to us and races sideways between umbrellas and waiting fans; the lens glides along with it. AVENGERS: DOOMSDAY on every panel; on "$1.08
//   billion" the hero panel stands in the frame: $1.08B / DEC 21, 2026 / WORLDWIDE TICKET SALES. Then it runs into the dark doorway across the street.
import React from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { Glow } from "./kit";
import { C48Redraw } from "./c48_kit";
import { O, W0, shots, AT } from "./b49_lay";
import { Ticket } from "./b49_paper";
import { Alley, SIGNS_R, WALLS_R } from "./b49_alley";
import { Wet, Rain } from "./b49_floor";
import { Fans, FEET } from "./b49_fans";
import { Kiosk } from "./b49_kiosk";

const ENV = 0.55;
const Air = ({ on }) => { const { scene } = useThree(); const own = React.useRef(false);
  useFrame(() => { if (!on) { if (own.current) { own.current = false; scene.environmentIntensity = ENV; } return; } own.current = true; if (scene.fog) { scene.fog.density = 0.026; scene.fog.color.set("#45306E"); } if (scene.background?.isColor) scene.background.set("#45306E"); scene.environmentIntensity = 0.16; }, -2);
  React.useEffect(() => () => { if (own.current) scene.environmentIntensity = ENV; }, []); return null; };
const PL = ({ p, c, i, d = 6, dec = 1.6 }) => <pointLight position={p} color={c} intensity={i} distance={d} decay={dec} />;
const SR = SIGNS_R(), WR = WALLS_R(), FT = FEET();
const Scene = ({ f }) => {
  const { start, end } = W0(), on = f > start && f <= end;
  return (
    <group>
      <C48Redraw /><Air on={on} />
      {on && <group>
        <PL p={[-0.62, 2.12, 0.95]} c="#FF3CA8" i={3.4} d={3.0} dec={1.8} /><PL p={[0.98, 1.95, 0.9]} c="#22D8EA" i={3.3} d={3.0} dec={1.8} /><PL p={[0.1, 2.5, 2.3]} c="#FFE6D0" i={2.3} d={5} dec={1.2} /><PL p={[-1.05, 1.55, 1.0]} c="#FFF0DC" i={1.5} d={2.2} />
        <PL p={[1.72, 2.2, 0.35]} c="#FFC98E" i={3.4} d={2.6} /><PL p={[1.55, 0.9, 0.7]} c="#38D8EC" i={1.5} d={2.2} /><PL p={[2.3, 1.75, -0.45]} c="#FFB870" i={1.5} d={2.2} /><PL p={[-0.7, 3.3, -3.2]} c="#FFB24E" i={9} /><PL p={[0.9, 3.4, -4.6]} c="#FF6A5A" i={9} /><PL p={[-0.3, 4.2, -8.6]} c="#FF55B0" i={16} d={9} /><PL p={[1.05, 1.3, -2.8]} c="#DCEBFF" i={4.5} d={3.4} /><PL p={[0, 2.4, -18.5]} c="#FFC47A" i={40} d={13} />
      </group>}
      <Alley f={f} /><Kiosk /><Fans f={f} />
      <Wet f={f} signs={SR} walls={WR} feet={FT} />
      <Ticket f={f} />
      <Glow position={[-1.40, 6.7, -8.6]} size={5.2} color="#FF3FA4" opacity={0.30} /><Glow position={[1.40, 4.4, -8.8]} size={3.6} color="#FF3B3B" opacity={0.22} /><Glow position={[0, 3.0, -21.6]} size={10} color="#FFC070" opacity={0.30} /><Glow position={[1.45, 5.7, -12]} size={3.6} color="#25E0F0" opacity={0.22} />
      <Rain f={f} /><Rain f={f} n={260} box={[2.6, 2.6, 0.9]} at={[0, 0.2, 0.45]} seed={77} w={0.0022} len={0.12} a={0.30} />
    </group>
  );
};
export const ST = {
  id: "street", origin: O, from: W0().start - 8, to: W0().end + 8,
  light: { target: [0, 1.1, -3.4], shadowBox: 5.4, keyPos: [-3.6, 8.5, 5.2], keyI: 0.85, keyColor: "#B9A2F0", fillI: 0.55, rimI: 0.55 },
  shots: () => shots(), Scene,
  sfx: () => { const A = AT(), hold = A.big + Math.round((A.e - A.big) * 0.44); return [{ s: "n49_strip", at: A.s + 1, dur: Math.min(150, hold - A.s), vol: 0.5 }, { s: "n49_strip", at: hold, dur: A.e - hold, vol: 0.6 }]; },
};
