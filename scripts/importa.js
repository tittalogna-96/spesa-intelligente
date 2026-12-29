// Legge dallo standard input l'archivio completo di Open Food Facts (una
// scheda JSON per riga) e salva in dati/prodotti.jsonl i prodotti venduti in
// Italia nelle catene di src/regole/supermercati.js. Vedi scripts/importa.sh.
import { createInterface } from 'node:readline';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { normalizza } from '../src/regole/normalizza.js';

const FILE = new URL('../dati/prodotti.jsonl', import.meta.url);
let prima = 0;
try { prima = (await readFile(FILE, 'utf8')).split('\n').filter(Boolean).length; } catch (e) { if (e.code !== 'ENOENT') throw e; }

const prodotti = new Map();
let lette = 0; let rotte = 0;
for await (const riga of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
  let grezzo;
  try { grezzo = JSON.parse(riga); } catch { rotte++; continue; }
  lette++;
  if (!grezzo.countries_tags?.includes('en:italy') || grezzo.obsolete === 'on') continue;
  const p = normalizza(grezzo);
  if (p?.supermercati.length) prodotti.set(p.codice, p);
}
console.log(`${lette} schede lette, ${rotte} illeggibili, ${prodotti.size} prodotti nei supermercati (prima ${prima})`);

// Un archivio troncato non deve svuotare il sito
if (!prodotti.size || prodotti.size < prima * 0.7) {
  console.error('Troppi pochi prodotti: tengo i dati precedenti.');
  process.exit(1);
}
await mkdir(new URL('.', FILE), { recursive: true });
await writeFile(FILE, `${[...prodotti.values()]
  .sort((a, b) => (a.codice < b.codice ? -1 : 1)).map((p) => JSON.stringify(p)).join('\n')}\n`);

