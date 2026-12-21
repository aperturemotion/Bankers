// @ts-nocheck
// ★ V46 builder B — THE DEPARTMENT OF THE TREASURY SEAL, drawn on a canvas (no download): the ring of text "THE DEPARTMENT OF THE
//   TREASURY 1789", a beaded inner ring, and the shield — the balance scales on top, the chevron with 13 stars across the middle,
//   the key below. drawSeal(ctx, cx, cy, r, ink, paper) draws it at radius r in one ink (straps print it in green or navy).
import { BODY } from "./fonts3d";

const star = (c, x, y, r) => {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r; c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); }
  c.closePath(); c.fill();
};
export const drawSeal = (c, cx, cy, r, ink = "#1F5A3A", paper = "#F3EFE2", text = true) => {
  c.save();
  c.fillStyle = paper; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
  c.strokeStyle = ink; c.fillStyle = ink;
  c.lineWidth = Math.max(1, r * 0.035); c.beginPath(); c.arc(cx, cy, r * 0.97, 0, Math.PI * 2); c.stroke();
  c.lineWidth = Math.max(1, r * 0.015); c.beginPath(); c.arc(cx, cy, r * 0.93, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.arc(cx, cy, r * 0.70, 0, Math.PI * 2); c.stroke();
  // the bead ring
  for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; c.beginPath(); c.arc(cx + Math.cos(a) * r * 0.665, cy + Math.sin(a) * r * 0.665, r * 0.012, 0, Math.PI * 2); c.fill(); }
  // the ring of text, round the top, reading clockwise; the year at the foot
  if (text) {
    const s = "THE DEPARTMENT OF THE TREASURY";
    c.font = `700 ${Math.round(r * 0.15)}px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle";
    const span = Math.PI * 1.42, a0 = -Math.PI / 2 - span / 2;
    for (let i = 0; i < s.length; i++) {
      const a = a0 + (i + 0.5) * (span / s.length);
      c.save(); c.translate(cx + Math.cos(a) * r * 0.815, cy + Math.sin(a) * r * 0.815); c.rotate(a + Math.PI / 2); c.fillText(s[i], 0, 0); c.restore();
    }
    const y = "1789", sp = 0.13;
    for (let i = 0; i < y.length; i++) {
      const a = Math.PI / 2 + (1.5 - i) * sp;
      c.save(); c.translate(cx + Math.cos(a) * r * 0.815, cy + Math.sin(a) * r * 0.815); c.rotate(a - Math.PI / 2); c.fillText(y[i], 0, 0); c.restore();
    }
    // two small stars either side of the year
    [-1, 1].forEach((k) => { const a = Math.PI / 2 + k * 0.42; star(c, cx + Math.cos(a) * r * 0.815, cy + Math.sin(a) * r * 0.815, r * 0.05); });
  }
  // the shield (a heater shield: flat top, curved sides to a point)
  const sw = r * 0.82, st = cy - r * 0.46, sb = cy + r * 0.56;
  const shield = () => {
    c.beginPath(); c.moveTo(cx - sw / 2, st); c.lineTo(cx + sw / 2, st); c.lineTo(cx + sw / 2, st + (sb - st) * 0.45);
    c.quadraticCurveTo(cx + sw / 2, sb - (sb - st) * 0.12, cx, sb); c.quadraticCurveTo(cx - sw / 2, sb - (sb - st) * 0.12, cx - sw / 2, st + (sb - st) * 0.45); c.closePath();
  };
  c.lineWidth = Math.max(1, r * 0.03); shield(); c.stroke();
  c.save(); shield(); c.clip();
  // the chevron (an inverted V band) with 13 stars
  const ch0 = st + (sb - st) * 0.30, chW = (sb - st) * 0.16;
  c.beginPath(); c.moveTo(cx - sw / 2 - 2, ch0 + (sb - st) * 0.26); c.lineTo(cx, ch0 - (sb - st) * 0.02); c.lineTo(cx + sw / 2 + 2, ch0 + (sb - st) * 0.26);
  c.lineTo(cx + sw / 2 + 2, ch0 + (sb - st) * 0.26 + chW); c.lineTo(cx, ch0 - (sb - st) * 0.02 + chW); c.lineTo(cx - sw / 2 - 2, ch0 + (sb - st) * 0.26 + chW); c.closePath(); c.fill();
  c.fillStyle = paper;
  for (let i = 0; i < 13; i++) {
    const t = (i - 6) / 6, x = cx + t * sw * 0.47, y = ch0 - (sb - st) * 0.02 + Math.abs(t) * (sb - st) * 0.28 + chW / 2;
    star(c, x, y, r * 0.028);
  }
  c.fillStyle = ink;
  // the scales on top: a post, a beam, two pans on cords
  const by = st + (sb - st) * 0.10, bx = sw * 0.30;
  c.lineWidth = Math.max(1, r * 0.022);
  c.beginPath(); c.moveTo(cx, st + (sb - st) * 0.04); c.lineTo(cx, by + (sb - st) * 0.11); c.stroke();
  c.beginPath(); c.moveTo(cx - bx, by); c.lineTo(cx + bx, by); c.stroke();
  [-1, 1].forEach((k) => {
    const px = cx + k * bx, py = by + (sb - st) * 0.12;
    c.lineWidth = Math.max(1, r * 0.01);
    c.beginPath(); c.moveTo(px, by); c.lineTo(px - r * 0.07, py); c.moveTo(px, by); c.lineTo(px + r * 0.07, py); c.stroke();
    c.beginPath(); c.ellipse(px, py, r * 0.085, r * 0.022, 0, 0, Math.PI); c.fill();
  });
  // the key below the chevron (bow, shaft, bit)
  const ky = st + (sb - st) * 0.74;
  c.lineWidth = Math.max(1, r * 0.024);
  c.beginPath(); c.arc(cx - r * 0.17, ky, r * 0.055, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.moveTo(cx - r * 0.115, ky); c.lineTo(cx + r * 0.19, ky); c.stroke();
  c.fillRect(cx + r * 0.09, ky, r * 0.035, r * 0.07); c.fillRect(cx + r * 0.15, ky, r * 0.035, r * 0.09);
  c.restore();
  c.restore();
};
