import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Grandma, make.fun is a village noticeboard on the internet: people and their AI helpers build things, enter them in prize jobs called bounties, the scoring happens out in the open, and the best builders get paid. Still no prize for jam, sadly.";

const chars = [...entry].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(entry);
console.log(`characters: ${chars}`);
