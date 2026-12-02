// One-pack glow-up noodles — a one-pack noodle recipe, upgraded: quick
// broth, a soft-boiled egg, and a few small tricks to finish it.
// This program writes the entry text for this competition into the output
// folder. It only uses the Node standard library: it resolves the output
// directory from MAKEFUN_OUTPUT_DIR (falling back to /output), makes sure
// the directory exists, and writes entry.txt with the exact text.
// The text is kept as one string literal so the written file matches the entry byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ENTRY_TEXT = "One-Pack Glow-Up Noodles (serves 1, 12 minutes)\nBroth: 500 ml water, 1 tsp soy sauce, 1 tsp sesame oil, 1/2 tsp chilli crisp, 1 garlic clove, grated.\nProtein: 1 egg, soft-boiled 6 minutes; 80 g sliced chicken or tofu, pan-fried 3 minutes.\nVeg: a handful of spinach, 2 spring onions, sliced.\nCook: simmer the seasoning in the water 2 minutes, add the noodles for 3 minutes, then the spinach for the last 30 seconds. Top with the egg, chicken, spring onions and a squeeze of lime.\nVariations: swap the chilli crisp for miso and butter; or stir in peanut butter and a dash of rice vinegar for a satay bowl.\nTips: don't overcook the noodles — they keep cooking in the bowl; save a splash of the cooking water to loosen the broth; eat immediately — noodles wait for no one.\n";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY_TEXT, "utf8");
