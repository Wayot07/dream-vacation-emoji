// One Emoji, One Dream Vacation — make.fun entry (u-grand-elephant-19)
// Writes exactly one emoji to /output/entry.txt, no trailing newline.
//
// Chosen emoji: 🌅 (U+1F305, sunrise over the sea) — a single code point,
// so the 1-8 character gate is unambiguous. It is the dream vacation of
// a night-owl bug-bounty hunter: after a night spent hunting,
// dawn breaks over warm water somewhere far away — no signal, no screen,
// no deadline. A postcard in one glyph, specific to his escape rather
// than any generic holiday, and instantly readable at any size.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🌅";

// Pre-write gate: exactly one emoji — one grapheme, one code point,
// no whitespace, no words, and a code point in an emoji range.
// Fail fast (exit 1) instead of writing an invalid entry.
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(EMOJI)];
const codePoints = [...EMOJI];
const cp = EMOJI.codePointAt(0) ?? 0;
const isEmojiCodePoint =
  (cp >= 0x1f300 && cp <= 0x1f5ff) || // Misc Symbols and Pictographs
  (cp >= 0x1f600 && cp <= 0x1f64f) || // Emoticons
  (cp >= 0x1f680 && cp <= 0x1f6ff) || // Transport and Map Symbols
  (cp >= 0x2600 && cp <= 0x27bf); // Misc Symbols and Dingbats
if (
  graphemes.length !== 1 ||
  codePoints.length !== 1 ||
  EMOJI.trim() !== EMOJI ||
  /\s/.test(EMOJI) ||
  !isEmojiCodePoint
) {
  console.error("gate failed: entry must be exactly one emoji");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
