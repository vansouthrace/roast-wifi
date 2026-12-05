// roast-wifi — entry for the make.fun bounty
// "One Line, No Mercy: Roast Your Wi-Fi".
// The field is drowning in "full bars, zero internet". This roast
// gives the router a job title instead: a landlord who charges full
// rent, fixes nothing, and only answers as you walk out the door.
// Writes the chosen one-line roast to /output/entry.txt
// (or $ENTRY_OUTPUT when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Five bars, zero internet: my router is a landlord — charges full rent, fixes nothing, and only answers when I am already walking out the door.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const dir = out.slice(0, out.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(out, entry, "utf8");
