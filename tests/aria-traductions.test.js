import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Les noms lus par les lecteurs d'écran (aria-label) doivent être traduits dans chaque langue.
test("chaque aria-label est traduit dans toutes les langues", () => {
  const h = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const a = h.indexOf('const TRW={'), b = h.indexOf('for(const k in TRW)');
  const TRW = new Function(h.slice(a, b) + ';return TRW')();
  for (const k in TRW) TRW[k].sort((x, y) => y[0].length - x[0].length);
  const labels = [...new Set([...h.matchAll(/aria-label="([^"$'+]*)"/g)].map(m => m[0]))];
  for (const L in TRW) {
    const manquants = labels.filter(s => !TRW[L].some(([x]) => s.includes(x) && x.length > 3));
    assert.deepEqual(manquants, [], `aria-label non traduits en ${L}`);
  }
});
