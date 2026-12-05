// One Line to Your Past Self Before That Trade — entry program.
//
// Writes the single original line (stored in entry.txt next to this file)
// to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when that
// variable is set. Fully deterministic: the text is hardcoded, there is
// no clock, no randomness and no network access. Standard library only.
//
// Gate (enforced before anything is written):
//   - the line must be non-blank after trimming surrounding whitespace;
//   - it must be 1-280 characters long (chars, not bytes, so an em dash
//     or other multibyte punctuation counts as one character);
//   - it must be exactly one line — no embedded LF or CR.
// A validation failure exits non-zero with a specific error message and
// writes nothing. The output file is chmodded 0644 so the grader can
// read it as another user. The output is written as UTF-8 and the
// trailing newline of entry.txt is not preserved (the file is trimmed
// before writing), so the written line is byte-stable across runs.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");

// Validate the line before writing anything. entry.txt is read as
// UTF-8 and trimmed of surrounding whitespace (including the trailing
// newline); the trimmed text is what gets validated and written, so the
// output never carries a stray newline. Length is counted in characters
// (String length counts UTF-16 code units; an em dash counts as one).
const text = raw.trim();
if (text.length === 0) {
  console.error("error: entry.txt is blank (no non-whitespace characters)");
  process.exit(1);
}
if (text.length > 280) {
  console.error(
    `error: line is ${text.length} characters, exceeds the 1-280 character limit by ${text.length - 280}`,
  );
  process.exit(1);
}
if (text.includes("\n") || text.includes("\r")) {
  console.error("error: entry must be exactly one line (found an embedded line break)");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
