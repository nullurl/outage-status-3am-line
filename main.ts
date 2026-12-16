// One calm line for a status page nobody wanted to read at 3 a.m.
// The joke is gentle (coffee as a deploy), the facts come first,
// and both audiences get what they need: engineers are on it,
// customers hear their data is safe and an update is coming.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const statusLine =
  "Production tripped at 3 a.m.; engineers are on it, coffee is deployed, your data is safe, and we'll update you soon.";

// Hard cap from the brief: a status line longer than 140 characters
// is a blog post, and nobody reads blog posts during an outage.
const MAX_CHARS = 140;
if ([...statusLine].length > MAX_CHARS) {
  throw new Error(
    `status line is ${[...statusLine].length} chars, over the ${MAX_CHARS} cap`,
  );
}
if (statusLine.includes("\n")) {
  throw new Error("status line must stay on one line");
}

const outputPath = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, statusLine + "\n", "utf8");
console.log(statusLine);
