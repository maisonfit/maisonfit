import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || '';
const script = (html.match(/<script>([\s\S]*?)<\/script>/) || [])[1] || '';

test('une Content-Security-Policy est définie', () => assert.ok(csp.length > 0));

test('la CSP bloque les objets et les balises base', () => {
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /base-uri 'none'/);
});

test("la CSP n'autorise pas tout le web", () => {
  assert.doesNotMatch(csp, /(^|[\s;])\*(;|\s|$)/);
  assert.doesNotMatch(csp, /'unsafe-eval'/);
});

test('aucune exécution de code dynamique', () => {
  assert.doesNotMatch(script, /\beval\s*\(/);
  assert.doesNotMatch(script, /new Function\s*\(/);
  assert.doesNotMatch(script, /document\.write\s*\(/);
});

test('tous les appels réseau passent en HTTPS', () => {
  const urls = script.match(/https?:\/\/[^\s'"`)]+/g) || [];
  for (const u of urls) assert.ok(u.startsWith('https://'), `adresse non sécurisée : ${u}`);
});

test('aucun secret évident dans le code', () => {
  assert.doesNotMatch(html, /(api[_-]?key|secret|password|token)\s*[:=]\s*['"][A-Za-z0-9_\-]{16,}['"]/i);
});

test('les en-têtes de sécurité HTTP sont définis', async () => {
  const { securityHeaders, CSP } = await import('../security-headers.js');
  for (const h of ['Content-Security-Policy', 'X-Content-Type-Options', 'X-Frame-Options', 'Permissions-Policy']) {
    assert.ok(securityHeaders[h], `en-tête ${h} manquant`);
  }
  assert.match(CSP, /frame-ancestors 'none'/);
});

test('aucune police ni ressource chargée depuis Google', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
  assert.match(html, /font-src 'self'/);
});

test('les champs texte ont une longueur maximale', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const inputs = html.match(/<input(?![^>]*type="(?:file|color|checkbox|range|date)")[^>]*>/g) || [];
  const sans = inputs.filter((i) => !/maxlength=/.test(i));
  assert.deepEqual(sans, []);
});
