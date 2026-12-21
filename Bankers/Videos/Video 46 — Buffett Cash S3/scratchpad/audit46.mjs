// V46 S3 structural audit (2026-12-21) — node scratchpad/audit46.mjs. Reads the plan straight out of Composition.tsx and the
// generated captions; refuses (exit 1) on any failure.
//  1 every frame 0 … TOTAL is covered by a place or a hero card (no dead frame)
//  2 no two places / heroes share more than the 4-frame hand-over
//  3 a place returns at most ONCE (Timur 2026-12-19: no place used more than twice); contiguous windows of one object = one use
//  4 caption chips never overlap (one caption at a time) and every chip lies inside the voice
//  5 every CAPTION_ACCENT word is in its scene's chips
//  6 every figure / label / print with a digit is listed against FACTCHECK.md's numbers
//  7 no "·", no relative date words on screen; no click / tick / ping cue in the composition
//  8 the white stage: the split + the close only
import fs from "fs";
const read = (p) => fs.readFileSync(p, "utf8");
const cap = read("src/bnx/captions.ts"), comp = read("src/bnx/Composition.tsx");
const grab = (m) => { const i = cap.indexOf(m), j = cap.indexOf("= [", i) + 2; let d = 0; for (let k = j; k < cap.length; k++) { if (cap[k] === "[") d++; else if (cap[k] === "]") { d--; if (!d) return JSON.parse(cap.slice(j, k + 1)); } } };
const SEN = grab("export const SENTENCES"), HEROES = grab("export const HEROES"), TICKER = grab("export const TICKER");
const TOTAL = Number(cap.match(/TOTAL_FRAMES = (\d+)/)[1]), BANNER_END = Number(cap.match(/BANNER_END = (\d+)/)[1]);
const LWE = JSON.parse(cap.match(/LAST_WORD_END(?::[^=]*)? = (\{[^}]*\})/)[1]);
const LEAD = Number(comp.match(/^const LEAD = (\d+);/m)[1]);
let fail = 0; const bad = (m) => { console.log("  ✗ " + m); fail++; }; const ok = (m) => console.log("  ✓ " + m);
const sen = (sc, n) => SEN.filter((s) => s.scene === sc)[n];
const cut = (sc, n) => sen(sc, n).at - LEAD;
const heroPaint = (sc, n = 0) => HEROES.filter((h) => h.scene === sc)[n].paint;
const ev = (x) => Function("cut", "heroPaint", "LAST_WORD_END", "TOTAL_FRAMES", "BANNER_END", "return " + x)(cut, heroPaint, LWE, TOTAL, BANNER_END);
const ps = comp.indexOf("const P = {"), pe = comp.indexOf("\n};", ps);
const plan = [...comp.slice(ps, pe).matchAll(/^  (\w+): \{ at: (.+?), end: (.+?) \},?$/gm)].map((m) => ({ id: m[1], at: ev(m[2]), end: ev(m[3]) }));
const heroes = HEROES.map((h) => ({ id: "hero:" + h.scene, at: h.paint, end: h.end }));
console.log(`V46 S3 AUDIT — ${plan.length} places, ${heroes.length} hero cards, TOTAL ${TOTAL}`);
console.log("\n1. coverage");
{ const all = [...plan, ...heroes]; const dead = []; for (let f = 0; f < TOTAL; f++) if (!all.some((p) => f >= p.at && f < p.end)) dead.push(f);
  dead.length ? bad(`${dead.length} dead frame(s): ${dead.slice(0, 12).join(", ")}`) : ok(`every frame 0…${TOTAL - 1} has a place or a hero`); }
console.log("\n2. no two on stage");
{ const all = [...plan, ...heroes].sort((a, b) => a.at - b.at); let n = 0;
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const o = Math.min(all[i].end, all[j].end) - Math.max(all[i].at, all[j].at); if (o > 4) { bad(`${all[i].id} and ${all[j].id} share ${o} f`); n++; } }
  if (!n) ok("no overlap beyond the hand-over"); }
console.log("\n3. a place returns at most once");
{ const mounts = [...comp.matchAll(/shot\("(\w+)", <(\w+)/g)].map((m) => ({ id: m[1], c: m[2] })); const byC = {};
  for (const m of mounts) { const p = plan.find((q) => q.id === m.id); (byC[m.c] ??= []).push(p); }
  for (const [c, ps2] of Object.entries(byC)) {
    ps2.sort((a, b) => a.at - b.at); let uses = 1;
    for (let i = 1; i < ps2.length; i++) if (ps2[i].at - ps2[i - 1].end > 0 && !heroes.some((h) => h.at <= ps2[i - 1].end + 4 && h.end >= ps2[i].at - 4)) uses++;
    console.log(`   ${uses <= 2 ? "✓" : "✗"} ${c}: ${ps2.map((p) => `${p.id} ${p.at}–${p.end}`).join(", ")} → ${uses} use(s)`);
    if (uses > 2) bad(`${c} is used ${uses} times`);
  }
  if (mounts.length !== plan.filter((p) => !["close", "brand"].includes(p.id)).length) bad(`mounted ${mounts.length} places, the plan has ${plan.length - 2} (close/brand aside)`); else ok(`all ${mounts.length} windows mounted`);
  const hold = Object.entries(byC).map(([c, ps2]) => ({ c, len: ps2.reduce((a, p) => a + p.end - p.at, 0) / 30 }));
  console.log("   time per object: " + hold.map((h) => `${h.c} ${h.len.toFixed(1)} s`).join(" · ")); }
console.log("\n4. one caption at a time");
{ let n = 0; for (let i = 1; i < TICKER.length; i++) if (TICKER[i].at < TICKER[i - 1].until) { bad(`chips "${TICKER[i - 1].word}" and "${TICKER[i].word}" overlap`); n++; }
  if (!n) ok(`${TICKER.length} chips, none overlapping`); }
console.log("\n5. caption accents");
{ const A = [...comp.slice(comp.indexOf("const CAPTION_ACCENT = ["), comp.indexOf("];", comp.indexOf("const CAPTION_ACCENT = ["))).matchAll(/scene: "(\w+)", word: "([^"]+)"/g)];
  for (const [, sc, w] of A) { const ss = SEN.filter((s) => s.scene === sc); const hit = TICKER.flatMap((t) => t.parts).some((p) => p.word === w && ss.some((s) => p.at >= s.at && p.at <= s.end));
    hit ? ok(`"${w}" in ${sc}`) : bad(`"${w}" is not in ${sc}'s chips`); } }
console.log("\n6. figures on screen vs FACTCHECK.md");
{ const fc = read("FACTCHECK.md") + read("VO_SCRIPT.txt");
  const files = fs.readdirSync("src/bnx").filter((f) => /^bc_.*\.tsx$/.test(f));
  const strs = [];
  for (const f of files) for (const m of read("src/bnx/" + f).matchAll(/(?:fig|sub|text)="([^"]*\d[^"]*)"|>([^<>{}]*\d[^<>{}]*)</g)) { const s = (m[1] ?? m[2]).trim(); if (s && !/[=&|]/.test(s)) strs.push([f, s]); }
  const KNOWN = { "$352B": "352.3B (10-Q)", "$42M": "$41.6M/day", "9 OF 10": "89.2%", "SEPTEMBER 30": "10-Q period", "2026": "year", "1": "Dec 1", "$10,000": "bill face", "13-WEEK BILL": "three-month bill", "3 MONTHS": "script", "3 MONTHS LATER": "script", "4.31%": "Nov 30 2026 rate", "NOVEMBER 30": "rate date", "$15B": "$15.18B", "$3.0B": "$3.0B/qtr", "$1.7B": "$1.729B", "SINCE JANUARY 2026": "Jan 1 2026", "FORM 10-Q": "the filing", "3-MONTH BILL RATE": "rate board" };
  for (const [f, s] of strs) { const k = KNOWN[s]; console.log(`   ${k ? "✓" : "✗"} ${f}: "${s}"${k ? " ← " + k : " — NOT IN THE TABLE"}`); if (!k) bad(`unchecked figure "${s}" in ${f}`); } }
console.log("\n7. screen-text bans");
{ const files = fs.readdirSync("src/bnx").filter((f) => /^bc_|Composition|question/.test(f));
  const hits = files.flatMap((f) => read("src/bnx/" + f).split("\n").map((t, i) => ({ f, i: i + 1, t })).filter((l) => !/^\s*(\/\/|\*)/.test(l.t) && (/["'>][^"'<]*·[^"'<]*["'<]/.test(l.t) || /"[^"]*\b(TODAY|YESTERDAY|LAST (WEEK|MONTH|YEAR)|THIS (WEEK|MONTH|YEAR)|AGO)\b[^"]*"/.test(l.t))));
  hits.length ? hits.forEach((h) => bad(`${h.f}:${h.i} ${h.t.trim().slice(0, 70)}`)) : ok("no interpunct, no relative date on screen");
  const cues = comp.match(/span\("(\w+)"|cue\("(\w+)"|k: "(\w+)"/g) ?? [];
  const clicky = cues.filter((c) => /click|tick|ping|dclick/.test(c));
  clicky.length ? bad("click/tick/ping cues: " + clicky.join(", ")) : ok("no click, tick or ping cue in the composition"); }
console.log("\n8. the white stage");
{ const lw = comp.slice(comp.indexOf("const LIGHT_WINDOWS = ["), comp.indexOf("];", comp.indexOf("const LIGHT_WINDOWS = [")));
  console.log("   " + lw.split("\n").slice(1).map((s) => s.trim()).filter((s) => s && !s.startsWith("//")).join(" "));
  /P\.split/.test(lw) && /close|Q\.at|brand/i.test(lw) ? ok("the split place + the close") : bad("LIGHT_WINDOWS is not the split + the close"); }
console.log(fail ? `\n✗ ${fail} problem(s)` : "\n✓ audit clean");
process.exit(fail ? 1 : 0);
