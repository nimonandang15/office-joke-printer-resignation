import * as fs from "node:fs";
import * as path from "node:path";

// Office Joke-Off entry: one sentence, under 200 characters.
// The gag is a printer that refuses a resignation the way office
// hardware refuses everything — by turning it into a calendar invite.
// The sting lands in the last clause: the farewell party is hosted
// by the manager who has never once gotten the narrator's name right.
const JOKE =
  "I printed my resignation letter, and the printer sent it back as a calendar invite to my own farewell party, hosted by the manager who still calls me Kevin.";

// The gate counts characters, so the check below counts characters:
// one line, between 1 and 199 characters, not only whitespace.
const MAX_CHARS = 199;
if (JOKE.length < 1 || JOKE.length > MAX_CHARS) {
  throw new Error(`Joke must be 1-${MAX_CHARS} characters, got ${JOKE.length}`);
}
if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be only whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("Joke must be a single line");
}
if (JOKE !== JOKE.trim()) {
  throw new Error("Joke must not start or end with whitespace");
}

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, JOKE, "utf8");
const written = fs.readFileSync(OUT_FILE, "utf8");
if (written !== JOKE) {
  throw new Error("Round-trip check failed: entry.txt does not match the joke");
}
console.log(`Wrote ${JOKE.length}-character joke to ${OUT_FILE} (verified)`);
