// Genera dist/: indice leggero per la ricerca + schede divise in piccoli file.
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { valuta } from '../src/regole/punteggio.js';
import { nonAlimento } from '../src/regole/categorie.js';
import { FILTRI } from '../src/regole/nutrizione.js';
import { daSigla } from '../src/regole/additivi.js';
import { SUPERMERCATI, trovaSupermercati } from '../src/regole/supermercati.js';

const R = new URL('../', import.meta.url);
const D = new URL('dist/', R);
await rm(D, { recursive: true, force: true });
await mkdir(new URL('dati/schede/', D), { recursive: true });
await cp(new URL('src/sito/', R), D, { recursive: true });
await cp(new URL('src/regole/', R), new URL('regole/', D), { recursive: true });

// Le foto in foto/<codice a barre>.jpg sostituiscono quelle di Open Food Facts
const proprie = new Map();
for (const f of await readdir(new URL('foto/', R))) {
  const m = /^(\d{4,20})\.(jpe?g|png|webp)$/i.exec(f);
  if (m) { proprie.set(m[1], `foto/${f}`); await cp(new URL(`foto/${f}`, R), new URL(`foto/${f}`, D)); }
  else if (!/^(\.|LEGGIMI)/.test(f)) console.warn(`foto/${f}: nome non valido, usa il codice a barre (es. 8076809573252.jpg)`);
}

const uova = JSON.parse(await readFile(new URL('dati/uova.json', R), 'utf8'));
const prezzi = new Map();
const righe = await readFile(new URL('dati/prezzi.jsonl', R), 'utf8').catch(() => '');
for (const { codice, ...x } of righe.split('\n').filter(Boolean).map((r) => JSON.parse(r)).sort((a, b) => (a.data < b.data ? 1 : -1))) {
  (prezzi.get(codice) || prezzi.set(codice, []).get(codice)).push(x);
}
const leggi = async (f) => (await readFile(new URL(f, R), 'utf8').catch(() => '')).split('\n').filter(Boolean).map((r) => JSON.parse(r));
// Correzioni e prodotti aggiunti a mano: vincono su Open Food Facts
const aggiunte = JSON.parse(await readFile(new URL('dati/aggiunte.json', R), 'utf8'));
const base = { nome: '', marca: '', quantita: '', negozi: [], categorie: [], etichette: [], ingredienti: '', lingua: 'it', additivi: [], analisi: [], ambiente: null, origini: [], imballaggi: [], nova: null, immagine: '', etichettaDel: 0, aggiornato: 0 };
const grezzi = [...await leggi('dati/prodotti.jsonl'), ...(process.env.SOLO_NEGOZI ? [] : await leggi('dati/prodotti-altri.jsonl'))];
for (const p of grezzi) if (aggiunte[p.codice]) { Object.assign(p, aggiunte[p.codice], { aMano: true }); delete aggiunte[p.codice]; }
for (const [codice, x] of Object.entries(aggiunte)) grezzi.push({ ...base, ...x, codice, aMano: true });
const prodotti = grezzi
  .map((p) => (p.negozi ? { ...p, supermercati: trovaSupermercati(p.negozi, p.marca.split(',')) } : p))
  .filter((p) => p.nome && !nonAlimento(p));
// Le schede sono divise in base alle ultime cifre del codice a barre
const CIFRE = Number(process.env.CIFRE || 2);
const gruppi = new Map();
const PREFISSO = 'https://images.openfoodfacts.org/images/products/';
const indice = []; const altri = [];
const conAdditivo = {}; const sconosciuti = new Set(); // additivo -> posizioni nell'indice
for (const p of prodotti) {
  if (proprie.has(p.codice)) p.immagine = proprie.get(p.codice);
  if (uova[p.codice]) p.codiceUovo = String(uova[p.codice]);
  const suoi = prezzi.get(p.codice);
  if (suoi) {
    p.prezzi = suoi.slice(0, 8);
    // un prezzo rilevato in una catena dice anche che il prodotto lì si vende
    p.supermercati = [...new Set([...p.supermercati, ...suoi.flatMap((x) => trovaSupermercati([x.catena, x.negozio]))])];
  }
  const v = valuta(p);
  const suoiAdditivi = new Set(v.voci.filter((x) => x.scheda).map((x) => x.scheda.id));
  for (const t of p.additivi) { const a = daSigla(t); if (a) suoiAdditivi.add(a.id); else if (/^en:e\d/.test(t)) sconosciuti.add(t); }
  if (p.supermercati.length) for (const id of suoiAdditivi) (conAdditivo[id] ||= []).push(indice.length);
  (p.supermercati.length ? indice : altri).push([p.codice, p.nome, p.marca, p.supermercati, v.categoria.id, v.totale, v.ambiente.punti, v.animali.punti,
    v.segnalati.map((s) => s.id), v.certificazioni.map((c) => c.id), p.immagine.startsWith(PREFISSO) ? p.immagine.slice(PREFISSO.length) : proprie.get(p.codice) || '',
    v.voci.length ? v.additivi : null, v.vegetale ? 1 : 0, v.animali.ignoto ? 1 : 0, suoi ? [suoi[0].prezzo, suoi[0].data] : 0, v.zuccheri.presenti == null ? null : v.zuccheri.presenti ? 1 : 0, p.nutrienti ? FILTRI.map((f) => p.nutrienti[f.id] ?? null) : 0, p.etichettaDel || 0, v.ingredienti.punti]);
  const k = p.codice.slice(-CIFRE);
  (gruppi.get(k) || gruppi.set(k, []).get(k)).push(p);
}

const aggiornato = Math.max(0, ...prodotti.map((p) => p.aggiornato));
await writeFile(new URL('dati/indice.json', D), JSON.stringify({ aggiornato, cifre: CIFRE, altri: altri.length, prodotti: indice }));
await writeFile(new URL('dati/additivi.json', D), JSON.stringify(conAdditivo));
if (sconosciuti.size) console.log(`::warning::Additivi senza scheda in src/regole/additivi.js: ${[...sconosciuti].join(', ')}`);
await writeFile(new URL('dati/indice-altri.json', D), JSON.stringify({ prodotti: altri }));
for (const [k, lista] of gruppi) {
  await writeFile(new URL(`dati/schede/${k}.json`, D), JSON.stringify(Object.fromEntries(lista.map((p) => [p.codice, p]))));
}
for (const c of proprie.keys()) if (!prodotti.some((p) => p.codice === c)) console.warn(`foto/${c}: nessun prodotto con questo codice`);
console.log(`${proprie.size} foto proprie, ${prodotti.filter((p) => p.prezzi).length} prodotti con prezzo, ${indice.length} prodotti nei supermercati e ${altri.length} senza supermercato, ${SUPERMERCATI.length} supermercati → dist/`);
