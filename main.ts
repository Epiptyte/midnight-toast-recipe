// Midnight Brown-Butter Honey Toast — entry program for
// make.fun's "The Midnight Toast Recipe Contest".
//
// Writes one toast recipe (UTF-8 text, 1–600 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// No dependencies, no network, fully deterministic: the same
// bytes are written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Brown-Butter Honey Toast

Toast one thick slice of sourdough in a dry pan until golden on both sides. Melt 1 tablespoon of salted butter in the same pan until it foams, turns amber and smells nutty — about 90 seconds. Pour the brown butter over the toast, drizzle 1 teaspoon of honey in slow ribbons, dust with a pinch of ground cinnamon, and finish with a pinch of flaky sea salt. The salt makes the honey taste like caramel. Eat it standing at the stove, while the butter is still crackling. Five minutes, one pan, no washing-up worth mentioning.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, recipe, "utf8");
