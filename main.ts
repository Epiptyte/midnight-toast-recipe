// Midnight Chilli-Honey Cheese Toast — entry program for
// make.fun's "The Midnight Toast Recipe Contest".
//
// Writes one toast recipe (UTF-8 text, 1–600 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// No dependencies, no network, fully deterministic: the same
// bytes are written on every run. After writing, the file is read
// back and compared with the recipe (round-trip check) so a
// truncated or corrupted write fails loudly instead of shipping.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Chilli-Honey Cheese Toast

Butter one thick slice of white bread on both sides and fry it in a dry pan over medium heat until golden and crisp at the edges. Pile on a generous handful of grated sharp cheddar, cover the pan, and wait one minute while the cheese melts into a bubbling golden blanket. Slide it onto a plate, drizzle over a spoonful of honey, and scatter a pinch of chilli flakes. Salty, gooey, and sweet, with a slow warm burn that creeps in at the end. Eat it while the cheese still stretches.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Competition gate: the recipe must be 1-600 characters. Fail loudly
// instead of shipping a text the judge would reject for breaking a gate.
const MAX_CHARS = 600;
if (recipe.length < 1 || recipe.length > MAX_CHARS) {
  throw new Error(
    `recipe is ${recipe.length} characters, outside the 1-${MAX_CHARS} gate`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, recipe, "utf8");

// Round-trip check: read the file back and fail loudly if the write was
// truncated or corrupted, instead of shipping a broken entry.
const written = readFileSync(outPath, "utf8");
if (written !== recipe) {
  throw new Error(
    `round-trip check failed: entry.txt is ${written.length} characters, expected ${recipe.length}`,
  );
}
