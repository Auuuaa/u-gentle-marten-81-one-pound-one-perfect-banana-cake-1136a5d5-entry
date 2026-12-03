// One Pound, One Perfect Banana Cake
// A complete classic banana cake recipe in a single line: one pound (454 g)
// each of flour, butter, sugar, eggs and very ripe bananas, with mixing and
// baking steps, two variations and three fail-proof tips. The program writes
// the recipe to /output/entry.txt, exactly as the kit requires.

import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "ONE-POUND BANANA CAKE: heat oven to 180°C (350°F); grease and line a 9in loaf tin. Use 1 lb (454g) each: plain flour, soft butter, caster sugar, shelled eggs (8), very ripe black-spotted bananas. Cream butter and sugar 4 min until pale and fluffy; beat in eggs one at a time, then mash in bananas with 1 tsp vanilla. Fold in flour with 1 tsp baking powder and 1/2 tsp salt; stop when no dry flour shows. Bake 55–65 min until deep gold and risen and a skewer comes out clean; cool 10 min in the tin, then on a rack. Expect a tender buttery crumb, caramelised edges, banana in every bite. VARIATIONS: (1) fold in 100g dark choc chips and 75g chopped walnuts; (2) brown the butter, add 1 tsp cinnamon and a pinch of nutmeg. TIPS: (1) moist crumb — use bananas nearly black; underripe ones bake dry and bland. (2) even rise — weigh eggs shelled; never overmix once flour is in, or it tunnels. (3) banana flavour — mash with a fork, not a blender; keep the salt, it makes banana taste more like banana.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
