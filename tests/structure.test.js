import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
test("la page a un titre", () => assert.match(html, /<title>[^<]+<\/title>/));
test("les 6 onglets existent", () => {
  for (const k of ['today', 'week', 'social', 'chat', 'wardrobe', 'account']) assert.ok(html.includes(`${k}:`), `onglet ${k} manquant`);
});
test("les 5 langues sont présentes", () => {
  for (const l of ['en:[[', 'es:[[', 'it:[[', 'de:[[']) assert.ok(html.includes(l), `langue ${l} manquante`);
});
test("le script de l'appli est bien formé", () => {
  const s = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  assert.doesNotThrow(() => new Function(s));
});
test("les données sont sauvegardées sur le téléphone", () => {
  assert.ok(html.includes("localStorage.setItem(LS_KEY"), 'sauvegarde absente');
  assert.ok(html.includes("start(window.claude?.hot?.data??loadLocal())"), 'chargement au démarrage absent');
});
test("on peut ajouter un vêtement en photo", () => {
  assert.ok(html.includes('id="aphoto" accept="image/*"'), 'champ photo absent');
  assert.ok(html.includes('if(it.photo)return'), 'affichage photo absent');
});
test("la vraie météo est branchée et on peut supprimer ses données", () => {
  assert.ok(html.includes('https://api.open-meteo.com/v1/forecast?latitude='), 'météo absente');
  assert.ok(html.includes("case 'wipe'"), 'suppression des données absente');
});
test("la barre de démo est cachée dans l'appli mobile", () => {
  assert.ok(html.includes("html.native .status,html.native .demo{display:none!important}"));
});
test("un écran Réglages complet existe", () => {
  for (const s of ["function settings()", "data-tog=", "data-wsrc=", "data-setlang=", "case 'clearex'"]) assert.ok(html.includes(s), s);
});
test("le tuto montre chaque onglet et finit sur l'ajout de photos", () => {
  assert.ok(html.includes("const TUTO2="));
  assert.ok(html.includes("tuto-on"));
  assert.ok(html.includes('data-multiadd="1"'));
});
test("la météo peut venir d'une ville choisie", () => {
  assert.ok(html.includes("geocoding-api.open-meteo.com/v1/search"));
});
test("Échap ne ferme que les fenêtres qui ont un bouton Fermer ou Annuler", () => {
  assert.ok(html.includes("e.key==='Escape'&&ov.querySelector('[data-close]')"), "Échap ferme aussi l'accueil ou le quiz");
});
test("on peut demander un look autour d'une pièce oubliée", () => {
  assert.ok(html.includes("function forgotten()"), 'fonction absente');
  assert.ok(html.includes('data-a="revive"'), 'bouton absent');
  assert.ok(html.includes("case 'revive'"), 'action absente');
  assert.ok(html.includes("case 'revive':{if(!S.plus&&S.rerolls>=1)"), 'la limite gratuite doit rester la même que « Autre look »');
});
test("le journal garde le look porté et permet de le remettre", () => {
  assert.ok(html.includes("function logLook()"), 'enregistrement du look absent');
  assert.ok(html.includes("S.journal.push(1);logLook();"), 'look non enregistré au moment du port');
  assert.ok(html.includes("[data-jday],[data-relook]"), 'clics du journal non branchés');
  assert.ok(html.includes("wlog:{}"), 'remise à zéro du journal absente');
});
test("les champs de ville ont un nom lu par les lecteurs d'écran", () => {
  assert.ok(html.includes('id="wcity" aria-labelledby="wtitle"') && html.includes('<h2 id="wtitle">'), 'champ ville météo sans nom');
  assert.ok(html.includes('<label for="tcity">Destination</label>'), 'champ destination sans nom');
});
