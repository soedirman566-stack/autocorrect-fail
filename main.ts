import { mkdirSync, writeFileSync } from "node:fs";

// One text message, sent in a hurry to the boss. Autocorrect swapped a
// perfectly ordinary word for a tiny yellow workforce, and the sender
// never noticed. This program writes that single line, and nothing
// else, to /output/entry.txt for the judge.
const LINE = "Sorry boss, running 10 minions late, traffic is insane";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
