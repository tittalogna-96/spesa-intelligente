// Scarica i prezzi rilevati in Italia da Open Prices e li salva in dati/prezzi.jsonl.
// Non salviamo chi ha inserito il prezzo né la foto dello scontrino.
import { readFile, writeFile } from 'node:fs/promises';
const FILE = new URL('../dati/prezzi.jsonl', import.meta.url);
const AGENTE = 'SpesaIntelligente/0.1 (https://github.com/tittalogna-96/spesa-intelligente)';
const prezzi = new Map();
let pagine = 1;
for (let page = 1; page <= pagine; page++) {
  const u = new URL('https://prices.openfoodfacts.org/api/v1/prices');
  u.search = new URLSearchParams({ location__osm_address_country_code: 'IT', currency: 'EUR', size: 100, page, order_by: '-date' });
  let r;
  for (let i = 1; i <= 4; i++) {
    r = await fetch(u, { headers: { 'User-Agent': AGENTE }, signal: AbortSignal.timeout(60000) }).catch(() => null);
    if (r?.ok) break;
    await new Promise((k) => setTimeout(k, 5000 * i));
  }
  if (!r?.ok) throw new Error(`Open Prices non risponde (pagina ${page}, ${r?.status})`);
  const d = await r.json();
  pagine = d.pages;
  for (const x of d.items) {
    if (x.type !== 'PRODUCT' || !x.product_code || !(x.price > 0) || x.duplicate_of) continue;
    prezzi.set(x.id, {
      id: x.id, codice: x.product_code, prezzo: x.price, data: x.date, offerta: !!x.price_is_discounted,
      pieno: x.price_without_discount ?? null, negozio: x.location?.osm_name || x.location?.osm_brand || '', catena: x.location?.osm_brand || '',
      citta: x.location?.osm_address_city || '', quantita: x.product?.product_quantity || null, unita: x.product?.product_quantity_unit || '',
    });
  }
  await new Promise((k) => setTimeout(k, 1500));
}
const prima = await readFile(FILE, 'utf8').then((t) => t.split('\n').filter(Boolean).length, () => 0);
console.log(`PREZZI ${prezzi.size} (prima ${prima})`);
if (!prezzi.size || prezzi.size < prima * 0.7) throw new Error('Troppi pochi prezzi: tengo i precedenti');
await writeFile(FILE, `${[...prezzi.values()].sort((a, b) => a.id - b.id).map((p) => JSON.stringify(p)).join('\n')}\n`);
