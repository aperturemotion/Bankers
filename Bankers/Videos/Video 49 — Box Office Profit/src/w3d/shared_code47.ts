// @ts-nocheck
// V47 SHARED — the ONE piece of code shown on screens in the office (laptop, end of "office") and the datacenter (start of
// "datacenter") and the macro ("Change the code"). Copy this file unchanged into your mirror as src/w3d/shared_code47.ts and draw it
// with drawCode() on a canvasTex canvas (≥ 2048 px wide where the camera nears). Same text, same colours, same layout everywhere, so the
// push into the laptop screen can land on the datacenter monitor showing the same code.
export const CODE = [
  ["41", "def", " credit_score(report):"],
  ["42", "", "    score = BASE_SCORE"],
  ["43", "for", " account in report.accounts:"],
  ["44", "", "        score += weight(account)"],
  ["45", "if", " report.inquiries > LIMIT:"],
  ["46", "", "        score -= penalty(report)"],
  ["47", "return", " clamp(score, 300, 850)"],
];
// the line the macro edits on "Change the code" (old → new; the red marks the change)
export const EDIT_LINE = 4; // index into CODE (line 45)
export const EDIT_OLD = " report.inquiries > LIMIT:";
export const EDIT_NEW = " report.inquiries >= LIMIT:";
export const BG = "#0D1726", GUTTER = "#5C6F8C", KEY = "#6FB3FF", TXT = "#E8EEF7", FN = "#FFD27A", NUM = "#9FE3B5";
// draw on a 2D context of size w×h; `edit` 0..1 swaps line 45 to the new text (characters typed left to right)
export const drawCode = (ctx, w, h, edit = 0, cursorOn = false) => {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, w, h);
  const s = w / 2048, fs = Math.round(52 * s), lh = Math.round(fs * 1.55), x0 = Math.round(170 * s), y0 = Math.round(h * 0.5 - (CODE.length * lh) / 2 + fs);
  ctx.font = `500 ${fs}px "DejaVu Sans Mono", "Liberation Mono", monospace`; ctx.textBaseline = "alphabetic";
  // editor title bar
  ctx.fillStyle = "#16233A"; ctx.fillRect(0, 0, w, Math.round(86 * s));
  ctx.fillStyle = "#AFC0D8"; ctx.font = `500 ${Math.round(34 * s)}px "DejaVu Sans Mono", monospace`;
  ctx.fillText("score_model.py", Math.round(40 * s), Math.round(56 * s));
  ctx.font = `500 ${fs}px "DejaVu Sans Mono", "Liberation Mono", monospace`;
  CODE.forEach(([n, kw, rest], i) => {
    const y = y0 + i * lh;
    if (i === EDIT_LINE && edit > 0) { ctx.fillStyle = "rgba(200,16,46,0.22)"; ctx.fillRect(0, y - fs, w, lh); }
    ctx.fillStyle = GUTTER; ctx.fillText(n, Math.round(40 * s), y);
    let x = x0;
    const indent = rest.match(/^ */)[0].length > 1 && !kw ? "" : "";
    if (kw) { ctx.fillStyle = KEY; ctx.fillText((i === 0 ? "" : "    ") + kw, x, y); x += ctx.measureText((i === 0 ? "" : "    ") + kw).width; }
    let txt = rest;
    if (i === EDIT_LINE && edit > 0) { const k = Math.round(EDIT_NEW.length * Math.min(1, edit)); txt = EDIT_NEW.slice(0, k) + (k < EDIT_NEW.length ? EDIT_OLD.slice(k) : ""); }
    ctx.fillStyle = TXT; ctx.fillText(txt, x, y);
    if (i === EDIT_LINE && cursorOn) { ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x + ctx.measureText(txt).width + 4 * s, y - fs * 0.85, 5 * s, fs); }
  });
};
