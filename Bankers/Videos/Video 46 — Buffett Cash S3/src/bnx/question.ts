// @ts-nocheck
// V46 S3: "Would you keep that much in cash, or put it to work?" — 12 words, laid out as V35's tracking text.
// The accent (serif) is the subject ("cash,"), never an answer.
import { SENTENCES, WORDS } from "./captions";

export const QUESTION = [
  { idx: [0, 1, 2], size: 84, weight: 800, z: 0 },
  // "Would you keep"
  { idx: [3, 4, 5], size: 80, weight: 800, z: 30, fly: 380 },
  // "that much in"
  { idx: [6], size: 132, weight: 400, z: 60, accent: true },
  // "cash," — the accent (serif)
  { idx: [7, 8, 9], size: 82, weight: 800, z: 90, fly: 360 },
  // "or put it"
  { idx: [10, 11], size: 88, weight: 800, z: 120, fly: 330 }
  // "to work?"
];
const N = 12;
const Q_SEN = SENTENCES.filter((x) => x.scene === "close")[1];
const Q_NEXT = SENTENCES.filter((x) => x.scene === "close")[2]?.at ?? Infinity;
export const Q_WORDS = WORDS.filter((w) => w.at >= Q_SEN.at && w.at <= Q_SEN.end && w.at < Q_NEXT);
if (Q_WORDS.length !== N) throw new Error("the question has " + Q_WORDS.length + " words, the tracking text lays out " + N);
if (QUESTION.flatMap((l) => l.idx).join() !== Array.from({ length: N }, (_, i) => i).join()) throw new Error("the question's lines must lay out its words once, in order");
export const Q = { at: Q_WORDS[0].at, last: Q_WORDS[N - 1].at };
