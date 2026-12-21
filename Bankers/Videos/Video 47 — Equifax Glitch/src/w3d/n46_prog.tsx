// @ts-nocheck
// ★ V45 REBUILD builder T — WHAT THE NASDAQ WRAP SAYS, and when (the LED program of the four tower stations).
//   Every line is real copy a display shows, set in the house faces (Figtree for words, Anton for figures), landing ON its spoken word
//   with a 6-frame roll (t46_led rowState: the roll ends 1 frame after the word's first frame). Figures: only those of the brief's list.
import { wAt } from "./windows";
import { smoother, clamp01 } from "./kit";
import { BODY, FIGURE } from "./fonts3d";
import { say, counter, rule, PXM, R_LED } from "./n46_led";

// ── timings (film frames, from the 2026-12-19 STORY take; every one via wAt) ───────────────────────────────────────────────
export const TT = () => ({
  // hook  "In June, one man became the first trillionaire in history. Six months later, he isn't one. Nobody took the money. So where did it go?"
  became: wAt("became", 0), tril: wAt("trillionaire", 0), hist: wAt("history.", 0), six: wAt("six", 100),
  he: wAt("he", 150), one: wAt("one.", 150), where: wAt("where", 215),
  // dayT  "On June 12, SpaceX's shares started trading on the Nasdaq, at a hundred and fifty dollars each. By the closing bell, Bloomberg
  //        and Forbes agreed: Elon Musk was worth about $1.1 trillion."
  jun12: wAt("june 12,", 255), spacex: wAt("spacex's", 255), nasdaq: wAt("nasdaq,", 300), fifty: wAt("fifty", 380), closing: wAt("closing", 420),
  bloom: wAt("bloomberg", 440), forbes: wAt("forbes", 470), elon: wAt("elon", 500), t11: wAt("$1.1 trillion.", 540),
  // open  "So every morning the market opens, his fortune gets a new price."
  mkt: wAt("market", 1340), fortune: wAt("fortune", 1370), nw: wAt("new", 1400),
  // now  "By December 17, Bloomberg had him at nine hundred forty-six billion. $54 billion short."
  dec17: wAt("december 17,", 1780), bloom2: wAt("bloomberg", 1800), him: wAt("him", 1840), nine: wAt("nine", 1845), d54: wAt("$54 billion", 1890),
  // lineT  "… It was a price, and a price changes every time the market opens."
  price: wAt("price,", 2240), mkt2: wAt("market", 2300),
});

// ── the counter values (hook) ───────────────────────────────────────────────────────────────────────────────────────────
const fmt = (v) => "$" + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
export const T1 = 1e12, V946 = 946e9;
// "In June, Elon Musk became the first trillionaire": from frame 0 the counter races up through the hundreds of billions, slowing as it
// nears the trillion (the last ten frames crawl through $999.9 billion), and lands EXACTLY on $1,000,000,000,000 on "trillionaire".
// "he isn't one.": from "he" it rolls down and lands on $946,000,000,000 on "one."
export const hookValue = (f) => {
  const t = TT();
  if (f >= t.he + 1) { const p = smoother((f - (t.he + 1)) / (t.one - (t.he + 1))); return p >= 1 ? V946 : T1 - (T1 - V946) * p; }
  if (f >= t.tril) return T1;
  const p = clamp01((f + 14) / (t.tril + 14));
  return T1 - (T1 - 584.6e9) * Math.pow(1 - p, 3);
};

// the tape's symbols (real Nasdaq/NYSE tickers, no prices)
const TAPE = ["SPCX", "TSLA", "AAPL", "NVDA", "MSFT", "AMZN", "GOOGL", "META", "NFLX", "AMD"];
// ── the copy ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const M = PXM;
const LBL = "#B3CEEF", WH = "#FFFFFF", ACC = "#7FB4F2";
// a copy centred vertically in its row: lines [[text, capM, opts]], gaps in metres between lines
export const PLATE = "#03193D";
const plate = (c, h, ctx) => { const m = 0.45 * M; c.fillStyle = PLATE; c.fillRect(ctx.cx - ctx.maxW / 2 - m, 0, ctx.maxW + 2 * m, h); };
const stack = (c, w, h, ctx, lines, gap = 0.34) => {
  plate(c, h, ctx);
  const tot = lines.reduce((s, l) => s + l[1] * M, 0) + gap * M * (lines.length - 1);
  let y = (h - tot) / 2;
  for (const [s, cap, o] of lines) {
    y += cap * M;
    if (o?.counter) counter(c, s, ctx.cx, y, cap * M, { maxW: ctx.maxW, color: o.color ?? WH });
    else say(c, s, ctx.cx, y, cap * M, { maxW: ctx.maxW, ...o });
    y += gap * M;
  }
};
export const content = (key, c, w, h, ctx) => {
  if (key.startsWith("tape:")) {   // the ticker tape at the foot of the wrap: symbols only (no prices), crawling left
    c.fillStyle = "#020F26"; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(127,180,242,0.35)"; c.fillRect(0, 0, w, 0.05 * M); c.fillRect(0, h - 0.05 * M, w, 0.05 * M);
    const off = +key.slice(5), cap = 0.6 * M;
    c.font = `700 ${cap / 0.7}px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = `${cap * 0.12}px`;
    const unit = TAPE.join("      ") + "      ", uw = c.measureText(unit).width;
    c.fillStyle = "rgba(179,206,239,0.8)"; c.textAlign = "left"; c.textBaseline = "alphabetic";
    for (let x = -(off % uw); x < w; x += uw) c.fillText(unit, x, h / 2 + cap / 2);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
    return;
  }
  if (key.startsWith("cnt:")) return stack(c, w, h, ctx, [[key.slice(4), 1.6, { counter: true }]]);
  switch (key) {
    case "ndq": return stack(c, w, h, ctx, [["NASDAQ", 1.9, { color: WH, track: 0.16 }]]);
    case "elon": return stack(c, w, h, ctx, [["ELON MUSK", 1.0, { color: WH, track: 0.08 }]]);
    case "nw": return stack(c, w, h, ctx, [["NET WORTH", 0.58, { color: LBL, track: 0.22 }]]);
    case "ft": return stack(c, w, h, ctx, [["FIRST TRILLIONAIRE", 0.82, { color: WH, track: 0.06 }], ["JUNE 2026", 0.5, { color: LBL, track: 0.2 }]], 0.32);
    case "dec26": return stack(c, w, h, ctx, [["DECEMBER 2026", 0.9, { color: WH, track: 0.1 }]]);
    case "line": case "lineN": {   // the trillion mark: a fine rule across the copy with the figure set in a gap at its centre
      plate(c, h, ctx);
      const y = h * 0.5, half = ctx.maxW * 0.5, cap = (key === "lineN" ? 0.8 : 0.4) * M;
      const r = counter(c, "$1,000,000,000,000", ctx.cx, y + cap / 2, cap, { color: ACC, maxW: ctx.maxW * 0.6 });
      rule(c, ctx.cx - half, ctx.cx - r.w / 2 - 0.3 * M, y, 0.07 * M, ACC); rule(c, ctx.cx + r.w / 2 + 0.3 * M, ctx.cx + half, y, 0.07 * M, ACC);
      return;
    }
    case "wdig": return stack(c, w, h, ctx, [["WHERE DID IT GO?", 0.9, { color: WH, track: 0.06 }]]);
    // dayT
    case "jun12": return stack(c, w, h, ctx, [["JUNE 12, 2026", 1.15, { color: WH, track: 0.1 }]]);
    case "spx": return stack(c, w, h, ctx, [["SPACEX", 1.55, { color: WH, track: 0.12 }]]);
    case "ndqspcx": return stack(c, w, h, ctx, [["NASDAQ: SPCX", 0.8, { color: LBL, track: 0.12 }]]);
    case "ftl": return stack(c, w, h, ctx, [["FIRST TRADE", 0.55, { color: LBL, track: 0.24 }]]);
    case "p150": return stack(c, w, h, ctx, [["$150.00", 2.2, { counter: true }]]);
    case "bloom": return stack(c, w, h, ctx, [["BLOOMBERG", 0.72, { color: LBL, track: 0.2 }]]);
    case "forbes": return stack(c, w, h, ctx, [["FORBES", 0.72, { color: LBL, track: 0.2 }]]);
    case "t11": return stack(c, w, h, ctx, [["$1.1 TRILLION", 1.3, { font: FIGURE, weight: 400, color: WH, track: 0.04, squeeze: 0.82 }]]);
    case "elonn": return stack(c, w, h, ctx, [["ELON MUSK", 0.95, { color: WH, track: 0.1 }]]);
    // open
    case "mopen": return stack(c, w, h, ctx, [["MARKET OPEN", 1.35, { color: WH, track: 0.1 }]]);
    case "c160": return stack(c, w, h, ctx, [["SPCX  $160.95", 1.5, { font: FIGURE, weight: 400, color: WH, track: 0.05, squeeze: 0.82 }], ["JUNE 12 CLOSE", 0.5, { color: LBL, track: 0.22 }]], 0.3);
    // now / lineT
    case "dec17": return stack(c, w, h, ctx, [["DECEMBER 17,", 2.3, { font: FIGURE, weight: 400, color: WH, track: 0.04, squeeze: 0.9 }], ["2026", 1.0, { color: LBL, track: 0.3 }]], 0.42);
    case "bloom2": return stack(c, w, h, ctx, [["BLOOMBERG", 1.0, { color: LBL, track: 0.24 }]]);
    case "short": return stack(c, w, h, ctx, [["$54 BILLION", 2.3, { font: FIGURE, weight: 400, color: "#FF6A5C", track: 0.03, squeeze: 0.86 }], ["SHORT", 0.95, { color: WH, track: 0.34 }]], 0.32);
    case "cntN": return stack(c, w, h, ctx, [["$946,000,000,000", 2.3, { counter: true }]]);
    case "tick": return stack(c, w, h, ctx, [["SPCX  $152.41", 1.5, { font: FIGURE, weight: 400, color: WH, track: 0.05, squeeze: 0.82 }], ["DEC 17 CLOSE", 0.5, { color: LBL, track: 0.22 }]], 0.3);
  }
};

// ── the layouts (rows) ────────────────────────────────────────────────────────────────────────────────────────────────
// the wrap's front faces the crossing (θ 45°). A row: copy segment [ta, tb] (degrees), its copy centred on thc using `span` degrees.
const front = (id, y0, y1, events, extra = {}) => ({ id, y0: y0 + FY, y1: y1 + FY, ta: -12, tb: 102, thc: 45, span: 80, events, ...extra });
const FY = 8.4;   // the front copy sits high on the wrap, under the crown (the camera looks up past it to the roof and the tower)
const NDQ = (thc = 45) => ({ id: "ndq", y0: 39.2, y1: 42.4, ta: thc - 40, tb: thc + 40, thc, span: 60, events: [[-999, "ndq"]] });
const ALWAYS = -999;
// the ticker tape on the wrap's lowest band (every layout): crawls 6 px of canvas (≈ 4 cm) a frame
const TAPE_ROW = () => ({ id: "tape", y0: 7.15, y1: 8.55, ta: -79.5, tb: 169.5, thc: 45, span: 240, events: [], stateAt: (f) => ({ cur: "tape:" + Math.round(f * 6), prev: "", t: 1 }) });

export const hookRows = () => {
  const t = TT();
  return [
    NDQ(), TAPE_ROW(),
    front("sub", 24.5, 25.8, [[t.became, "nw"]]),
    front("line", 23.4, 24.5, [[t.he, "line"]]),
    { ...front("cnt", 21.0, 23.4, []), stateAt: (f) => ({ cur: "cnt:" + fmt(hookValue(f)), prev: "", t: 1 }) },
    // June: FIRST TRILLIONAIRE / JUNE 2026 on "history."; December (from the cut on "Six"): DECEMBER 2026, already showing; on "where"
    // it rolls to WHERE DID IT GO?
    { ...front("ft", 18.6, 21.0, []), stateAt: (f) => {
      if (f >= t.six) {
        const a = t.where - (ROLL - 1);
        return f < a ? { cur: "dec26", prev: "", t: 1 } : { cur: "wdig", prev: "dec26", t: smoother(clamp01((f - a) / ROLL)) };
      }
      const a = t.hist - (ROLL - 1);
      return f < a ? { cur: "", prev: "", t: 1 } : { cur: "ft", prev: "", t: smoother(clamp01((f - a) / ROLL)) };
    } },
  ];
};
const ROLL = 6;
// dayT: the SpaceX copy on the front-right of the wrap (θ 62), the two index rows further round to the left and higher up (θ 16)
export const DAYT = { thA: 64, thB: 18 };
const zA = (id, y0, y1, events) => ({ id, y0, y1, ta: DAYT.thA - 50, tb: DAYT.thA + 50, thc: DAYT.thA, span: 72, events });
const zB = (id, y0, y1, events) => ({ id, y0, y1, ta: DAYT.thB - 50, tb: DAYT.thB + 50, thc: DAYT.thB, span: 66, events });
export const dayTRows = () => {
  const t = TT();
  return [
    NDQ(DAYT.thB), TAPE_ROW(),
    zA("jun12", 21.0, 22.8, [[t.jun12, "jun12"], [t.closing + 12, ""]]),
    zA("spx", 18.6, 21.0, [[t.spacex, "spx"], [t.closing + 12, ""]]),
    zA("ndq2", 17.1, 18.6, [[t.nasdaq, "ndqspcx"], [t.closing + 12, ""]]),
    zA("ftl", 15.9, 17.1, [[t.fifty, "ftl"], [t.closing + 12, ""]]),
    zA("p150", 12.6, 15.9, [[t.fifty, "p150"], [t.closing + 12, ""]]),
    zB("el", 32.0, 33.7, [[t.elon, "elonn"]]),
    zB("bl", 30.5, 32.0, [[t.bloom, "bloom"]]),
    zB("blv", 28.1, 30.5, [[t.t11, "t11"]]),
    zB("fb", 26.5, 28.1, [[t.forbes, "forbes"]]),
    zB("fbv", 24.1, 26.5, [[t.t11, "t11"]]),
  ];
};
// open: the morning. MARKET OPEN on "market"; the ticker band SPCX $160.95 / JUNE 12 CLOSE on "fortune", rolling to
// SPCX $152.41 / DEC 17 CLOSE on "new" (whole on "price.")
export const openRows = () => {
  const t = TT();
  return [
    NDQ(), TAPE_ROW(),
    front("mo", 24.0, 26.4, [[t.mkt, "mopen"]]),
    front("tk", 19.6, 23.2, [[t.fortune, "c160"], [t.nw, "tick"]]),
  ];
};
// now and lineT share one layout (lineT opens on now's last state, adds the ticker on "price," and MARKET OPEN on "market")
export const nowRows = (lineT = false) => {
  const t = TT(), A = (fr) => (lineT ? ALWAYS : fr);
  return [
    NDQ(), TAPE_ROW(),
    front("name", 25.8, 27.6, [[A(t.dec17), "dec17"]]),
    front("sub", 24.5, 25.8, [[A(t.bloom2), "bloom2"]]),
    front("line", 23.4, 24.5, [[A(t.him), "line"]]),
    front("cnt", 21.0, 23.4, [[A(t.nine), "cnt:$946,000,000,000"]]),
    front("ft", 18.6, 21.0, [[A(t.d54), "short"]]),
    front("tick", 15.6, 18.6, lineT ? [[t.price, "tick"], [t.mkt2, "mopen"]] : []),
  ];
};

// ★ N (v5): the NOW layout for the WIDE crane shot (Timur: "make it more zoomed out … the house in the background is not actually seen").
//   Bigger copy over more of the wrap's height, each row centred on the front (θ 45°), the copy allowed over 108° of arc:
//   DECEMBER 17, / 2026 on "December 17," · BLOOMBERG on "Bloomberg" · the trillion mark $1,000,000,000,000 on "him" ·
//   $946,000,000,000 ON "nine" · $54 BILLION / SHORT on "$54 billion".
const frontN = (id, y0, y1, events) => ({ id, y0, y1, ta: -20, tb: 110, thc: 45, span: 108, events });
export const nowRowsN = () => {
  const t = TT();
  return [
    NDQ(), TAPE_ROW(),
    frontN("date", 33.6, 38.6, [[t.dec17, "dec17"]]),
    frontN("bl", 31.6, 33.4, [[t.bloom2, "bloom2"]]),
    frontN("line", 29.9, 31.5, [[t.him, "lineN"]]),
    frontN("cnt", 26.6, 29.8, [[t.nine, "cntN"]]),
    frontN("ft", 21.4, 26.4, [[t.d54, "short"]]),
  ];
};
