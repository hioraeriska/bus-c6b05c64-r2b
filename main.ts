import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence in the bus's own voice: mirror, cord, exact change.
const excuse =
  'I saw you waving in my mirror at 8:04, but Mrs. Alvarez had just pulled my cord and said, "Don\'t stop for anyone who waves like that," and she pays exact change.';

const outDir = process.env.OUTPUT_DIR ?? "/output";

if (excuse.length < 1 || excuse.length > 280) {
  throw new Error("entry length out of range");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
