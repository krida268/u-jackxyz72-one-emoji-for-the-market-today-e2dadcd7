import { mkdirSync as ringMk, writeFileSync as ringWr } from "node:fs";
import { join as ringJoin } from "node:path";
const ringGlyph = "🛟";
const ringOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
ringMk(ringOut, { recursive: true });
ringWr(ringJoin(ringOut, "entry.txt"), ringGlyph + "\n", "utf8");
