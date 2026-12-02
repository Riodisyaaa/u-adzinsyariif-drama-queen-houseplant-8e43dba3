// Drama Queen Houseplant — one dramatic line from a houseplant nobody has watered.
// The program writes exactly one line of text to /output/entry.txt:
// UTF-8, 1 to 140 characters, single line, no trailing newline.
//
// The line: a deadpan last-will-and-testament from a plant on day 23 of the
// drought — absurd precision ("day 23"), open accusation ("I left you
// nothing"), and a turn at the end (the will is read to the succulents).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "This is day 23 without water. My will is being read aloud to the succulents, and I left you nothing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
