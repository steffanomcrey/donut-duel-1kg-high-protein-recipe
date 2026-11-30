// Donut Duel: The 1 kg High-Protein Recipe
// Deterministic, offline entry program (Node 22). Writes one complete donut
// recipe for 1 kg of high-protein flour to /output/entry.txt as UTF-8 text.
//
// Baker's math behind the recipe (checked, not guessed):
//   flour 1000 g | instant yeast 11 g = 1.1% | sugar 90 g = 9%
//   salt 16 g = 1.6% | butter 70 g = 7% | eggs 2 = 100 g
//   milk 450 ml = 450 g | hydration = (450 + 100) / 1000 = 55%
//   dough ~1747 g -> 24 rings. Gate: entry.txt must be 1-1000 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `1 kg High-Protein Donuts: Pillowy, Golden, Never Greasy

Dough: 1000 g high-protein flour, 11 g instant yeast, 90 g sugar, 16 g salt, 2 eggs (100 g), 450 ml warm milk (40°C), 70 g soft butter, 2 tsp vanilla. Hydration 55%.

1. Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 12 min until smooth and elastic.
2. Knead in butter 2 min more until dough passes the windowpane test. Rest 10 min.
3. Proof 75 min at 27°C until doubled. Roll 1.5 cm thick, cut 24 rings, rest 10 min.
4. Proof again 35 min at 27°C until puffy. Fry at 175°C, 60 seconds a side, deep golden.
5. Drain 2 min on a wire rack.

Toppings: vanilla glaze (150 g icing sugar, 3 tbsp milk, 1 tsp vanilla); chocolate glaze (100 g dark chocolate, 40 g butter, melted).

Tips: hold oil at 175°C with a thermometer, so donuts fry crisp, never greasy; end proof two when a poked dent springs back slowly, over-proofed rings collapse; glaze while just warm so it sets glossy, never on hot donuts.`;

// Pre-flight: the sealed gate refuses anything outside 1-1000 characters or
// blank-only text, so fail loudly here instead of shipping a bad entry.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe is ${chars} characters, outside the 1-1000 gate`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe is blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

// Read back what was written: the sandbox grades the file, not the string,
// so a short write or an encoding slip must fail here, not on the server.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt read-back differs from the recipe");
}
console.log(`wrote /output/entry.txt (${chars} characters)`);
