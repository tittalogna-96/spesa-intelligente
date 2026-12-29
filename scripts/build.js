// Genera dist/: indice leggero per la ricerca + schede divise in piccoli file.
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { valuta } from '../src/regole/punteggio.js';
import { nonAlimento } from '../src/regole/categorie.js';
import { SUPERMERCATI, trovaSupermercati } from '../src/regole/supermercati.js';

const R = new URL('../', import.meta.url);
const D = new URL('dist/', R);
await rm(D, { recursive: true, force: true });
await mkdir(new URL('dati/schede/', D), { recursive: true });
await cp(new URL('src/sito/', R), D, { recursive: true });
await cp(new URL('src/regole/', R), new URL('regole/', D), { recursive: true });

const prodotti = (await readFile(new URL('dati/prodotti.jsonl', R), 'utf8')).split('\n').filter(Boolean).map((r) => JSON.parse(r))
  .map((p) => (p.negozi ? { ...p, supermercati: trovaSupermercati(p.negozi, p.marca.split(',')) } : p))
  .filter((p) => p.supermercati.length && !nonAlimento(p));
// Le schede sono divise in base alle ultime cifre del codice a barre
const CIFRE = Number(process.env.CIFRE || 2);
const gruppi = new Map();
const PREFISSO = 'https://images.openfoodfacts.org/images/products/';
const indice = [];
for (const p of prodotti) {
  const v = valuta(p);
  indice.push([p.codice, p.nome, p.marca, p.supermercati, v.categoria.id, v.totale, v.ambiente.punti, v.animali.punti,
    v.segnalati.map((s) => s.id), v.certificazioni.map((c) => c.id), p.immagine.startsWith(PREFISSO) ? p.immagine.slice(PREFISSO.length) : '']);
  const k = p.codice.slice(-CIFRE);
  (gruppi.get(k) || gruppi.set(k, []).get(k)).push(p);
}
indice.sort((a, b) => (b[5] ?? -1) - (a[5] ?? -1) || a[1].localeCompare(b[1], 'it'));
const aggiornato = Math.max(0, ...prodotti.map((p) => p.aggiornato));
await writeFile(new URL('dati/indice.json', D), JSON.stringify({ aggiornato, cifre: CIFRE, prodotti: indice }));
for (const [k, lista] of gruppi) {
  await writeFile(new URL(`dati/schede/${k}.json`, D), JSON.stringify(Object.fromEntries(lista.map((p) => [p.codice, p]))));
}
console.log(`${prodotti.length} prodotti, ${SUPERMERCATI.length} supermercati → dist/`);
