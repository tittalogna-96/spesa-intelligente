// Segnala le fonti che non rispondono. Non blocca nulla: molti siti rifiutano
// i controlli automatici (403) pur funzionando nel browser.
import { FONTI } from '../src/regole/fonti.js';
import { ADDITIVI } from '../src/regole/additivi.js';
const extra = process.argv.slice(2).map((url) => ({ titolo: 'extra', url }));
for (const { titolo, url } of [...new Map([...Object.values(FONTI), ...ADDITIVI.map((a) => a.valutazione).filter(Boolean), ...extra].map((x) => [x.url, x])).values()]) {
  let esito;
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (SpesaIntelligente, controllo link)' }, signal: AbortSignal.timeout(20000) });
    const t = /<title[^>]*>([^<]*)/i.exec((await r.text()).slice(0, 200000))?.[1]?.trim().replace(/\s+/g, ' ').slice(0, 90) || '';
    esito = `${r.status} ${t}`;
    if ([404, 410].includes(r.status)) console.log(`::warning::Fonte non trovata: ${titolo} ${url}`);
  } catch (e) { esito = `ERRORE ${e.cause?.code || e.message}`; }
  console.log(`FONTE ${esito} | ${titolo} | ${url}`);
}
