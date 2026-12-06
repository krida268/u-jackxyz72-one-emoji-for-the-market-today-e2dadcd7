import { mkdirSync as slideMk, writeFileSync as slideWr } from "node:fs";
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const slideGlyph = "🛝";
slideMk(destDir, { recursive: true });
slideWr(`${destDir}/entry.txt`, `${slideGlyph}\n`, "utf8");
