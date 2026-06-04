#!/usr/bin/env node
/**
 * Duinbrood brand imagery via Nano Banana Pro (Gemini 3 Pro Image).
 *
 * Usage:
 *   npm run generate:images
 *   npm run generate:images -- --force
 *   npm run generate:images -- --only=hero --force
 *
 * Requires GEMINI_API_KEY (in ~/.zshrc shell-env or local .env).
 */

import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.join(__dirname, "..");
const OUTPUT_DIR = path.join(PROJECT_ROOT, "public", "img");

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is not set. Add to ~/.zshrc or .env.");
  process.exit(1);
}

const args = process.argv.slice(2);
const FORCE = args.includes("--force");
const ONLY = args.find((a) => a.startsWith("--only="))?.split("=")[1];

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const BRAND = [
  "Photorealistic editorial food and lifestyle photography for Duinbrood, a premium fresh-bread morning-delivery service for campsites in the dunes of Dishoek on the Zeeland coast of the Netherlands, baked by an artisan bakery.",
  "Visual language: warm, natural, appetising and editorial. Soft Northern-European morning light, low golden hour or gentle diffuse daylight, long soft shadows, a sense of early-morning calm by the sea.",
  "Colour and material palette: warm cream and oat linen, weathered pale oak and driftwood, woven wicker, kraft paper, golden-brown bread crust, marram dune grass, soft sand, a hint of cool sea-green and pale morning sky.",
  "Finish: magazine-quality in the spirit of Kinfolk, Cereal and Bon Appetit, shallow depth of field, fine natural texture, tactile and inviting, never plastic or oversaturated.",
  "Strictly: no text, no letters, no numbers, no logos, no brand names, no packaging labels, no watermarks, no signage. Faces out of frame or softly out of focus. Shot on a medium-format camera in natural light.",
].join(" ");

const IMAGES = [
  {
    name: "hero",
    prompt: [
      "Wide cinematic landscape, 16:9. A generous woven wicker basket overflowing with rustic crusty artisan loaves, golden baguettes and buttery croissants, on a weathered pale-oak picnic table at a coastal campsite at first light.",
      "Behind, softly out of focus, tall marram dune grass and a canvas bell tent catch warm low golden-hour sun, with a hint of pale morning sea and mist.",
      "Dew on the grass, the table surface in soft focus in the foreground. Composition leaves calm negative space in the upper-left and a darker lower third for an overlaid headline.",
      "Warm, inviting, the promise of a perfect holiday morning by the dunes.",
    ].join(" "),
  },
  {
    name: "ritual",
    prompt: [
      "Editorial portrait-orientation close-up, 4:5. A hand tearing open a warm rustic bread roll with the crumb exposed, beside a stoneware mug of black coffee on a small folding camp table.",
      "Soft morning sun rakes across from the right, lighting the crust and steam. In the soft background, the open flap of a tent and pale dune grass.",
      "Crumbs and a linen napkin on the table. Intimate, warm, tactile, the first bite of a vacation morning.",
    ].join(" "),
  },
  {
    name: "delivery",
    prompt: [
      "Editorial photograph, 5:4. A brown kraft-paper bread bag and a small wooden crate filled with fresh bread and a paper-wrapped pastry, placed on a weathered wooden bench at a campsite bread-point in the early morning.",
      "Soft low golden light from the side, long shadows, dune grass and a quiet gravel path softly blurred behind. Cool morning air, a few fallen crumbs.",
      "The quiet moment just after delivery, before anyone is awake. No people in frame.",
    ].join(" "),
  },
  {
    name: "baker",
    prompt: [
      "Editorial photograph, 4:5. An artisan baker's flour-dusted hands scoring and shaping a round sourdough loaf on a floured wooden bench in a warm bakery, only hands and forearms in frame.",
      "Soft window light from the left, flour dust catching the light, the texture of raw dough and a linen couche.",
      "Warm, honest, tactile craftsmanship. Face out of frame.",
    ].join(" "),
  },
  {
    name: "bakery",
    prompt: [
      "Editorial photograph, 5:4. Rustic wooden bakery shelves lined with rows of freshly baked crusty loaves in varied golden-brown tones: sourdough, wholegrain and seeded breads.",
      "Warm directional morning light from the side, fine detail in the crusts and scoring, a dusting of flour, woven baskets.",
      "Abundant, artisanal and appetising. No people.",
    ].join(" "),
  },
  {
    name: "camping",
    prompt: [
      "Wide editorial landscape, 16:9. A tidy, characterful small coastal campsite nestled among grassy dunes near the Dutch Zeeland coast in soft early-morning light.",
      "A few canvas tents and a vintage caravan among pale marram grass, a sandy path leading toward the dunes, dappled golden light, long soft shadows, a calm pastel morning sky.",
      "Travel-magazine quality, peaceful and inviting. No people, no signage.",
    ].join(" "),
  },
  {
    name: "dunes",
    prompt: [
      "Wide atmospheric landscape, 16:9. The dunes of Dishoek at dawn: rolling sandy dunes covered in marram grass, a faint winding sand path, soft sea mist and the pale silver North Sea just visible beyond, low warm sun breaking the horizon.",
      "Muted, serene, cinematic, a moody premium coastal landscape. No people, no text.",
    ].join(" "),
  },
  {
    name: "cat-brood",
    prompt: [
      "Editorial still life, 5:4. An assortment of whole artisan breads: a dark crusty sourdough, a seeded wholegrain loaf and a pale tin loaf, arranged on a pale-oak board with a linen cloth, one loaf sliced to reveal an open airy crumb.",
      "Soft diffuse daylight, warm cream tones, a dusting of flour, a bread knife and crumbs. Appetising and tactile.",
    ].join(" "),
  },
  {
    name: "cat-bollen",
    prompt: [
      "Editorial still life, 5:4. A woven basket and linen cloth holding an abundance of golden bread rolls and buns: crusty white rolls, seeded brown rolls and soft raisin buns, on a pale wooden surface.",
      "Warm soft morning light, fine crust texture, a few stray sesame and poppy seeds. An inviting breakfast still life.",
    ].join(" "),
  },
  {
    name: "cat-bolus",
    prompt: [
      "Editorial close-up still life, 5:4. Traditional Dutch Zeeuwse bolus pastries: glossy spiral coils of soft dough heavily coated in caramelised brown sugar and cinnamon, sticky and shining, arranged on crumpled baking paper on a pale wooden board.",
      "Warm directional light catching the sticky glaze, deep amber and cinnamon-brown tones, irresistible sticky texture.",
    ].join(" "),
  },
  {
    name: "cat-zoet",
    prompt: [
      "Editorial still life, 5:4. Buttery French viennoiserie and Dutch pastries: golden flaky croissants, a pain au chocolat and a glazed custard pastry, on crumpled baking paper with flaky crumbs and a dusting of icing sugar.",
      "Soft warm morning light, rich golden layers, shallow depth of field. Bakery-fresh and indulgent.",
    ].join(" "),
  },
  {
    name: "cat-hartig",
    prompt: [
      "Editorial still life, 5:4. Savoury Dutch puff-pastry snacks: a golden saucijzenbroodje sausage roll and a flaky cheese-filled pastry, glazed and freshly baked, on a wooden board with a linen cloth.",
      "Soft steam, sesame seeds, warm side light, crisp golden puff-pastry texture. Savoury and appetising.",
    ].join(" "),
  },
  {
    name: "cat-ontbijt",
    prompt: [
      "Editorial still life, 5:4, slightly elevated angle. A campsite breakfast spread on a linen cloth: a glass bottle of fresh orange juice, a small open jar of strawberry jam, a pat of butter on a dish, brown free-range eggs in a carton and a bottle of milk.",
      "Warm morning light and soft shadows, wholesome and fresh, a natural cream-and-amber palette. No text, no labels, no brand names.",
    ].join(" "),
  },
];

const filtered = ONLY ? IMAGES.filter((i) => i.name === ONLY) : IMAGES;
if (ONLY && filtered.length === 0) {
  console.error(`No image named "${ONLY}". Available:`);
  IMAGES.forEach((i) => console.error(`  ${i.name}`));
  process.exit(1);
}

async function generateOne({ name, prompt }) {
  const outPath = path.join(OUTPUT_DIR, `${name}.jpg`);
  if (fs.existsSync(outPath) && !FORCE) {
    console.log(`skip (exists): ${name}.jpg`);
    return { name, status: "skip" };
  }
  console.log(`generating: ${name}`);
  const t0 = Date.now();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-image-preview",
      contents: `${BRAND}\n\n${prompt}`,
    });
    const part = response.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
    if (!part) {
      console.warn(`  no image data returned for ${name}`);
      return { name, status: "empty" };
    }
    const buffer = Buffer.from(part.inlineData.data, "base64");
    fs.writeFileSync(outPath, buffer);
    const kb = (buffer.length / 1024).toFixed(0);
    const secs = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`saved: ${name}.jpg  (${kb} KB, ${secs}s)`);
    return { name, status: "ok" };
  } catch (err) {
    console.error(`failed: ${name}  ${err.message}`);
    return { name, status: "error" };
  }
}

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  console.log(`\nGenerating ${filtered.length} image${filtered.length === 1 ? "" : "s"} into:`);
  console.log(`  ${path.relative(PROJECT_ROOT, OUTPUT_DIR)}/\n`);

  const results = [];
  for (const img of filtered) {
    results.push(await generateOne(img));
  }

  const ok = results.filter((r) => r.status === "ok").length;
  const skip = results.filter((r) => r.status === "skip").length;
  const fail = results.filter((r) => r.status !== "ok" && r.status !== "skip").length;
  console.log(`\nDone: ${ok} generated, ${skip} skipped, ${fail} failed.\n`);
}

main();
