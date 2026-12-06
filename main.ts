// One Perfect Dish: The Indonesian Recipe Bounty — make.fun entry
// (u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3).
// A small program whose output is one text: a concrete Indonesian
// recipe, dish + ingredients with amounts + clear steps.
//
// The recipe: Ayam Geprek — smashed fried chicken with raw chilli
// sambal bawang. Exact amounts, the hiss of hot oil on the pounded
// sambal, the smash itself as one memorable action, and a closing
// line that sells the first bite. Clear, authentic, craveable — and
// a different pick from the field's nasi goreng and rendang.
//
// Deterministic: constant output, no randomness, no clock, no network.
// Writes /output/entry.txt (kit contract), falling back to ./output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Ayam Geprek (Smashed Fried Chicken with Raw Chilli Sambal) - Serves 2.\n" +
  "\n" +
  "Chicken: 2 boneless chicken thighs, 1 tsp salt, 1/2 tsp white pepper, 1 tsp garlic powder, 100 g flour, 1 egg, oil for frying.\n" +
  "Sambal bawang: 10 bird's eye chillies, 3 garlic cloves, 1/2 tsp salt, 1 tsp sugar, 2 tbsp hot oil.\n" +
  "\n" +
  "Coat the chicken in seasoned flour, dip in beaten egg, coat again, and fry in hot oil for 6-7 minutes until golden and shattering-crisp. Pound the chillies, garlic, salt and sugar in a mortar, then pour over the hot oil - it will hiss. Smash the sambal over the chicken with the flat of a knife. Serve at once with warm rice and cucumber. The first bite is loud, salty, fiery, and completely unfair to every other fried chicken.";

function writeEntry(): string {
  for (const dir of ["/output", "output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "entry.txt");
      writeFileSync(file, LINE, "utf8");
      return file;
    } catch {
      // fall through to the next candidate directory
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();
