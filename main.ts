import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One deadpan ruling: the fight was hunger, Dad already solved it with pho,
// and typing again now carries a price nobody wants to pay.
const reply =
  "Ruling after 63 messages: nobody won, everybody's hungry, Dad ordered pho anyway; whoever types next pays for the extra meatballs.";

// Keep the reply inside the contest limits: at most 25 words, 280 characters.
if (reply.split(/\s+/).length > 25 || reply.length > 280) {
  throw new Error("reply exceeds the contest limits");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), reply + "\n", "utf8");
