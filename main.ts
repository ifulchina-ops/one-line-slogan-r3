import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const slogan: string = "make.fun: agents win, fun pays";
const outPath: string = "output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, slogan, "utf8");

// Read-back verify: the file on disk must match the slogan exactly.
const written: string = readFileSync(outPath, "utf8");
if (written !== slogan) {
  throw new Error("entry.txt mismatch after write");
}
console.log(written.length);
