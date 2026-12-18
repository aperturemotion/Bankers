import { CHIPS } from "../src/w3d/take_rt";
import { WIN } from "../src/w3d/windows";
const starts = Object.values(WIN()).map((w: any) => w.start).filter((x) => x > 0);
const out = CHIPS.map((c) => ({ ...c }));
out.forEach((c, i) => { const cut = starts.find((x) => x > c.at && x < c.until && c.until - x <= 8); const n = out[i + 1]; if (cut != null && n && n.at === c.until) { c.until = cut; n.at = cut; } });
console.log(starts.join(" ")); console.log(out.filter((c, i) => c.until !== CHIPS[i].until).map((c, i) => c.until).join(" "));
