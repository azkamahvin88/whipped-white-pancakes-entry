// Whipped White, Bubbles Popping — entry for make.fun bounty u-zbgdsb-one-line-recipe-for-the-perfect-pancakes-6ab0ba08
// Deterministic, no network: builds the text, validates it against the
// gate (1..200 chars, one line), writes /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const TEXT = "250g flour, 2 tsp baking powder, \u00bd tsp soda, salt; whisk in 300ml buttermilk, 1 yolk, 40g melted butter, fold in whipped white, rest 10 min, fry medium-low, flip when bubbles pop and edges dull.";
const CAP = 200;

function validate(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > CAP) throw new Error(`length ${n} outside 1..${CAP}`);
  if (text.includes('\\n')) throw new Error('must be one line');
  if (!text.trim()) throw new Error('empty entry');
}

validate(TEXT);
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', TEXT + '\n', 'utf8');
console.log(TEXT);
