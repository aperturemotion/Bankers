// @ts-nocheck
import * as TM from "../src/w3d/d45_time";
const a = TM.AGAIN_DOWN();
console.log(JSON.stringify({ TALLY: TM.TALLY(), AGAIN_DOWN: a, back: [0,1,2].map((i) => [a + 14 + 4 * i, a + 26 + 4 * i]), FLAGS: TM.FLAGS(), sample: [1000, 1020, 1030, 1040, 1050, 1060].map((f) => [f, [0,1,2].map((i) => +(TM.shutter(f, TM.TALLY()[i]) - TM.tallyBack(f, i)).toFixed(3))]) }));
