// Scarica da Open Food Facts i prodotti venduti in Italia nelle catene elencate
// in src/regole/supermercati.js e li salva in dati/prodotti.jsonl.
// Limite del servizio: 10 ricerche al minuto. Non abbassare PAUSA.
import { readFile, writeFile } from 'node:fs/promises';
import { SUPERMERCATI } from '../src/regole/supermercati.js';
import { CAMPI, normalizza } from './normalizza.js';

const PAUSA = 6500;
const PER_PAGINA = 100;
const MAX_PAGINE = Number(process.env.MAX_PAGINE || 60);
const FILE = new URL('../dati/prodotti.jsonl', import.meta.url);
const AGENTE = 'SpesaIntelligente/0.1 (https://github.com/tittalogna-96/spesa-intelligente)';
const attendi = (ms) => new Promise((r) => setTimeout(r, ms));

async function cerca(filtro, valore, pagina) {
  const u = new URL('https://world.openfoodfacts.org/api/v2/search');
  u.search = new URLSearchParams({
    countries_tags: 'en:italy', [filtro]: valore, sort_by: 'created_t',
    page: pagina, page_size: PER_PAGINA, fields: CAMPI.join(','),
  });
  let errore;
  for (let i = 1; i <= 5; i++) {
    await attendi(PAUSA * i);
    try {
      const r = await fetch(u, { headers: { 'User-Agent': AGENTE }, signal: AbortSignal.timeout(60000) });
      if (r.ok) return await r.json();
      errore = new Error(`HTTP ${r.status}`);
    } catch (e) { errore = e; }
    console.warn(`  tentativo ${i} fallito: ${errore.message}`);
  }
  throw errore;
}

const prodotti = new Map();
try {
  for (const riga of (await readFile(FILE, 'utf8')).split('\n').filter(Boolean)) {
    const p = JSON.parse(riga);
    prodotti.set(p.codice, p);
  }
} catch (e) { if (e.code !== 'ENOENT') throw e; }
const prima = prodotti.size;

const salva = () => writeFile(FILE, [...prodotti.values()]
  .sort((a, b) => a.codice.localeCompare(b.codice))
  .map((p) => JSON.stringify(p)).join('\n') + '\n');

let richieste = 0; let falliti = 0;
for (const s of SUPERMERCATI) {
  const filtri = [...s.tag.map((t) => ['stores_tags', t]), ...s.marche.map((t) => ['brands_tags', t])];
  for (const [filtro, valore] of filtri) {
    try {
      let visti = 0;
      for (let pagina = 1; pagina <= MAX_PAGINE; pagina++) {
        const r = await cerca(filtro, valore, pagina);
        richieste++;
        for (const grezzo of r.products || []) {
          const p = normalizza(grezzo);
          if (p?.supermercati.length) prodotti.set(p.codice, p);
        }
        visti += r.products?.length || 0;
        if (!r.products?.length || visti >= r.count) break;
      }
      console.log(`${s.nome} · ${filtro}=${valore}: ${visti}`);
    } catch (e) {
      falliti++;
      console.warn(`${s.nome} · ${filtro}=${valore}: saltato (${e.message})`);
    }
  }
  await salva();
}
console.log(`Totale ${prodotti.size} prodotti (prima ${prima}), ${richieste} richieste, ${falliti} ricerche saltate`);
if (!richieste) process.exit(1);
