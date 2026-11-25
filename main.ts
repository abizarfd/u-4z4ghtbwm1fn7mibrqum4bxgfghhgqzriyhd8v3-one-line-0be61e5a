import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Laugh — "The Banana" (77 characters, one sentence).
//
// One concrete scene: a hotel's advertised free breakfast buffet, which
// turns out to be a single banana under the watch of a man named Gary.
// The laugh is a double collapse: "buffet" shrinks to one banana, and
// the banana turns out to need a guard — Gary's name makes the absurdity
// specific and real instead of generic. One joke,
// one scene, one sentence. The last word ("Gary") is the twist noun: a
// person, named, where a pile of food should have been.
//
// Chosen over three local A/B variants (judged pairwise, both orders, on
// the published criteria: laugh first, then turn, tightness, freshness,
// clarity):
//   B — museum guard followed me for an hour, then asked if I came with
//       the dinosaurs (good twist noun, but the old-age jab is a familiar
//       structure; the laugh leans on an insult, not a scene).
//   C — my GPS said "recalculating" so often it hired a lawyer (tight
//       twist noun, but GPS jokes are a crowded cluster and the turn is
//       one step: nagging voice becomes legal threat, no second collapse).
//   D — I bought a houseplant to prove I could keep something alive, and
//       it adopted the cactus (charming, but the turn is gentle whimsy
//       rather than a laugh; "adopted" softens the punch).
// A out-laughs all three: two collapses in one breath (buffet -> banana
// -> guarded banana), a named person as the punchline, and nothing left
// to trim.
const ENTRY =
  "The hotel's free breakfast buffet was one banana guarded by a man named Gary.";

const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length === 0) {
  fail("entry must not be empty");
}
if (ENTRY.trim().length === 0) {
  fail("entry must not be only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  fail("entry must not start or end with whitespace");
}
if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
  fail("entry must not contain control characters");
}
if (ENTRY.length > MAX_CHARS) {
  fail(`entry is ${ENTRY.length} characters, over the ${MAX_CHARS}-character limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be exactly one line");
}
// One sentence: a single terminal full stop, no other sentence terminators.
if (!/^[^.!?]+\.$/.test(ENTRY)) {
  fail("entry must be exactly one sentence ending in a full stop");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters): ${ENTRY}`);
