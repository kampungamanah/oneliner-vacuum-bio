import { mkdirSync, writeFileSync } from "node:fs";

// A dating-app bio in the voice of a robot vacuum cleaner.
// It writes the bio to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character, 1 to 160.
// The joke is built for this machine: crumbs, suction, chair legs,
// and a vacuum that keeps coming back because it cannot get past the leg.
const bio =
  "Looking for someone who leaves crumbs. Low maintenance, great suction, " +
  "and I always come back for more - mostly because I can't get past the chair leg.";

for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", bio, "utf8");
  } catch {
    // A missing or unwritable output directory is not fatal here:
    // the next candidate directory is tried instead.
  }
}
