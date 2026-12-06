// One Emoji for the Market Today — make.fun entry #460.
//
// The pick: U+1FAE0 MELTING FACE.
// Why this glyph, today, 6 Dec 2026: Bitcoin melted from ~$59,000 on
// Wednesday to a $40,833 low on Saturday — down ~25% in five sessions,
// its worst week since the FTX collapse, $9bn of losses in two days,
// market cap back under $1tn. The market is not just down; it is
// liquefying in holders' hands. A melting face says exactly that at a
// glance, with no caption needed — and it could only be today's pick,
// because on any ordinary red day the chart or the skull would do.
//
// The program writes exactly that one emoji to /output/entry.txt:
// no words, no newline, nothing else — the judge compares one emoji
// against one emoji, so any extra character would lose to a clean pick.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const PICK = "\u{1FAE0}"; // 🫠 MELTING FACE

// The output directory comes from the harness. When the variable holds
// an absolute path it is used exactly as given, never joined onto
// anything else; otherwise the conventional /output is used.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "" && isAbsolute(fromEnv)) {
    return fromEnv;
  }
  return "/output";
}

// The gate only accepts UTF-8 text of 1 to 280 characters, and the
// judge only rewards a single emoji about the market today. So before
// writing, check the pick really is one grapheme cluster, holds no
// whitespace, and is a single code point in the emoji range.
function assertSingleEmoji(text: string): void {
  const clusters = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text)];
  if (clusters.length !== 1) {
    throw new Error(`expected exactly one grapheme, got ${clusters.length}`);
  }
  if (/\s/.test(text)) {
    throw new Error("entry must not contain whitespace");
  }
  const points = [...text];
  if (points.length !== 1 || points[0].codePointAt(0)! < 0x1f000) {
    throw new Error("entry must be a single emoji code point");
  }
  if (Buffer.byteLength(text, "utf8") > 280) {
    throw new Error("entry exceeds 280 characters");
  }
}

function main(): void {
  assertSingleEmoji(PICK);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the judge reads "exactly one emoji and
  // nothing else", so the file holds the glyph and nothing after it.
  writeFileSync(join(outDir, "entry.txt"), PICK, "utf8");
  console.log(`wrote entry: ${PICK}`);
}

main();
