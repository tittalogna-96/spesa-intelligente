import { createInterface } from 'node:readline';
import { normalizza } from '../src/regole/normalizza.js';
import { slug } from '../src/regole/supermercati.js';
let it = 0, con = 0, senza = 0, ing = 0, eco = 0, utili = 0, byte = 0; const m = {}, mi = {}, neg = {};
for await (const r of createInterface({ input: process.stdin })) {
  let g; try { g = JSON.parse(r); } catch { continue; }
  if (!g.countries_tags?.includes('en:italy') || g.obsolete === 'on') continue;
  it++; const p = normalizza(g); if (!p) continue;
  if (p.supermercati.length) { con++; continue; }
  senza++; if (p.ingredienti) ing++; if (p.ambiente != null) eco++; if (p.ingredienti || p.ambiente != null) { utili++; byte += JSON.stringify(p).length; }
  for (const b of new Set(p.marca.split(',').map(slug).filter(Boolean))) { m[b] = (m[b] || 0) + 1; if (p.ingredienti) mi[b] = (mi[b] || 0) + 1; }
  for (const n of p.negozi) neg[slug(n)] = (neg[slug(n)] || 0) + 1;
}
const t = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map((x) => x.join(':')).join(' ');
console.log('ESP', JSON.stringify({ it, con, senza, ing, eco, utili, mb: Math.round(byte / 1e6) }));
const e = t(m, 1400).split(' '); for (let i = 0; i < e.length; i += 100) console.log('MARCHE', e.slice(i, i + 100).join(' '));
console.log('NEGOZI', t(neg, 150));
