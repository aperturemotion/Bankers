import { CHIPS } from "../src/w3d/take_rt";
import { WIN } from "../src/w3d/windows";
import { STATIONS } from "../src/w3d/stations";
const W = WIN();
const starts = STATIONS.filter((s, i) => i > 0 && W[s.id] && String(s.origin) !== String(STATIONS[i - 1].origin)).map((s) => W[s.id].start + 1);
const out = CHIPS.map((c) => ({ ...c }));
out.forEach((c, i) => { const cut = starts.find((x) => x > c.at && x < c.until && c.until - x <= 8); const n = out[i + 1]; if (cut != null && n && n.at === c.until) { c.until = cut; n.at = cut; } });
console.log("cuts", starts.join(" ")); console.log("moved", out.filter((c, i) => c.until !== CHIPS[i].until).map((c) => c.until).join(" "));
