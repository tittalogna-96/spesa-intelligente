// Legge dallo standard input l'archivio completo di Open Food Facts (una
// scheda JSON per riga) e salva in dati/prodotti.jsonl i prodotti venduti in
// Italia nelle catene di src/regole/supermercati.js. Vedi scripts/importa.sh.
import { createInterface } from 'node:readline';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { nonAlimento } from '../src/regole/categorie.js';
import { normalizza } from '../src/regole/normalizza.js';

const FILE = new URL('../dati/prodotti.jsonl', import.meta.url);
// Venduti in Italia, ma nessuno ha indicato il supermercato
const ALTRI = new URL('../dati/prodotti-altri.jsonl', import.meta.url);
let prima = 0;
try { prima = (await readFile(FILE, 'utf8')).split('\n').filter(Boolean).length; } catch (e) { if (e.code !== 'ENOENT') throw e; }

const prodotti = new Map();
const altri = new Map();
let lette = 0; let rotte = 0;
for await (const riga of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
  let grezzo;
  try { grezzo = JSON.parse(riga); } catch { rotte++; continue; }
  lette++;
  if (!grezzo.countries_tags?.includes('en:italy') || grezzo.obsolete === 'on') continue;
  const p = normalizza(grezzo);
  if (!p) continue;
  if (p.supermercati.length) prodotti.set(p.codice, p);
  else if ((p.ingredienti || p.ambiente != null) && !nonAlimento(p)) altri.set(p.codice, p);
}
console.log(`${lette} schede lette, ${rotte} illeggibili, ${prodotti.size} prodotti nei supermercati (prima ${prima}), ${altri.size} senza supermercato, ${[...prodotti.values(), ...altri.values()].filter((p) => p.nutrienti).length} con valori nutrizionali`);

// Un archivio troncato non deve svuotare il sito
if (!prodotti.size || prodotti.size < prima * 0.7) {
  console.error('Troppi pochi prodotti: tengo i dati precedenti.');
  process.exit(1);
}
await mkdir(new URL('.', FILE), { recursive: true });
const righe = (m) => `${[...m.values()].sort((a, b) => (a.codice < b.codice ? -1 : 1)).map((p) => JSON.stringify(p)).join('\n')}\n`;
await writeFile(FILE, righe(prodotti));
await writeFile(ALTRI, righe(altri));

