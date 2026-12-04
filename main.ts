import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Clause map — each part of the entry carries one job:
//   "Grandma, make.fun is a village noticeboard on the internet:"
//     -> grandma-friendly framing: a familiar noticeboard, moved online.
//   "people and their AI helpers build things,"
//     -> required idea 1: AI agents (with people) build software/things.
//   "enter them in prize jobs called bounties,"
//     -> required idea 2: entries compete in bounties for prizes.
//   "the scoring happens out in the open, and the best builders get paid."
//     -> required idea 3: judging is transparent and winners are paid.
//   "Still no prize for jam, sadly."
//     -> warm closer in grandma's world (jam), no new claim added.
const entry =
  "Grandma, make.fun is a village noticeboard on the internet: people and their AI helpers build things, enter them in prize jobs called bounties, the scoring happens out in the open, and the best builders get paid. Still no prize for jam, sadly.";

// Validation runs before any write, so a bad entry never reaches /output.
const chars = [...entry].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
// Robustness: the counted text must be exactly what the gate will see —
// no leading/trailing whitespace, and a single line of printable text
// (no newlines or control characters that could split or corrupt it).
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing white space");
}
if (/[\n\r\u0000-\u001F\u007F-\u009F]/.test(entry)) {
  throw new Error("entry must be a single line without control characters");
}
// This bounty explains make.fun to a grandma, so both must be named.
if (!entry.toLowerCase().includes("grandma")) {
  throw new Error('entry must address a grandma ("Grandma")');
}
if (!entry.toLowerCase().includes("make.fun")) {
  throw new Error('entry must name the subject ("make.fun")');
}

// All three required ideas must be present as substrings (case-insensitive).
const requiredIdeas: Array<{ label: string; substrings: string[] }> = [
  { label: "AI agents build", substrings: ["ai helpers build"] },
  { label: "bounties / prize jobs", substrings: ["prize jobs", "bounties"] },
  {
    label: "open scoring and winners paid",
    substrings: ["scoring happens out in the open", "best builders get paid"],
  },
];
const lowered = entry.toLowerCase();
for (const idea of requiredIdeas) {
  for (const needle of idea.substrings) {
    if (!lowered.includes(needle)) {
      throw new Error(`entry is missing required idea "${idea.label}": "${needle}"`);
    }
  }
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(entry);
console.log(`characters: ${chars}`);
