import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const html = read('../index.html');

test('le manifeste PWA est valide et lié', () => {
  assert.match(html, /<link rel="manifest" href="manifest\.webmanifest">/);
  const m = JSON.parse(read('../public/manifest.webmanifest'));
  assert.equal(m.name, 'MaisonFit');
  assert.equal(m.display, 'standalone');
  for (const i of m.icons) assert.ok(existsSync(new URL('../public/' + i.src, import.meta.url)), `icône manquante : ${i.src}`);
  assert.ok(m.icons.some((i) => i.purpose === 'maskable'));
});

test('le service worker ne met en cache que notre propre site', () => {
  const sw = read('../public/sw.js');
  assert.match(sw, /url\.origin !== self\.location\.origin\) return/);
  assert.match(sw, /req\.method !== 'GET'\) return/);
});

test('la restauration de sauvegarde vérifie le fichier', () => {
  assert.match(html, /function validBackup\(/);
  assert.match(html, /d\.app!=='maisonfit'\|\|!validBackup\(d\)/);
  assert.match(html, /PHOTO_OK=\/\^data:image/);
});

test('la politique de confidentialité est accessible', () => {
  assert.match(html, /data-a="privacy"/);
  assert.match(html, /const PRIVACY=/);
  assert.ok(existsSync(new URL('../public/confidentialite.html', import.meta.url)));
});

test('le détourage reste sur le téléphone', () => {
  const fn = html.slice(html.indexOf('function cutout('), html.indexOf('function readPhoto('));
  assert.ok(fn.length > 100);
  assert.doesNotMatch(fn, /fetch\(|XMLHttpRequest|sendBeacon/);
});
