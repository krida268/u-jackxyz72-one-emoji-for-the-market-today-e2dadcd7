import { mkdirSync as mkDir, writeFileSync as wrFile } from "node:fs";

const chuteGlyph = "\u{1FA82}";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDir(outDir, { recursive: true });
wrFile(`${outDir}/entry.txt`, `${chuteGlyph}\n`, "utf8");
