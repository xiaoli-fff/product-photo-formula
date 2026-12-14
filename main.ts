// Fixed Five Slots, One Sage Dripper
// A reusable product-photo prompt formula: swap only the product,
// every photographic decision stays locked in a named slot, and a
// filled example shows the slots resolved on one small product.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Swap only [PRODUCT]; fixed slots — ANGLE: three-quarter, 30° above;",
  "LENS: 85mm, f/8; LIGHTING: big softbox 45° upper-left + white bounce right;",
  "BACKGROUND: seamless warm-grey sweep, soft contact shadow;",
  "STYLE: clean studio e-commerce, true colour, no hands/props/text.",
  "Prompt: '[PRODUCT], centred, fills 70% of frame, [ANGLE], [LENS],",
  "[LIGHTING], [BACKGROUND], [STYLE].'",
  "Example: 'Matte sage ceramic pour-over dripper, centred, fills 70% of frame,",
  "three-quarter 30° above, 85mm f/8, big softbox 45° upper-left + white bounce",
  "right, seamless warm-grey sweep, soft contact shadow, clean studio",
  "e-commerce, true colour, no hands/props/text.'",
].join(" ");

function deliver(text: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text + "\n", "utf8");
  return target;
}

const target = deliver(entry);
console.log(`wrote ${target} (${entry.length} chars, ${entry.split(/\s+/).length} words)`);
