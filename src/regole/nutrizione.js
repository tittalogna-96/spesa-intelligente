// Valori nutrizionali per 100 g (o 100 ml), nell'ordine delle etichette europee.
// ar = assunzione di riferimento giornaliera, regolamento (UE) 1169/2011, allegato XIII.
export const NUTRIENTI = [
  { id: 'kcal', nome: 'Energia', unita: 'kcal', ar: 2000 },
  { id: 'grassi', nome: 'Grassi', unita: 'g', ar: 70 },
  { id: 'saturi', nome: 'di cui saturi', unita: 'g', ar: 20, figlio: true },
  { id: 'carboidrati', nome: 'Carboidrati', unita: 'g', ar: 260 },
  { id: 'zuccheri', nome: 'di cui zuccheri', unita: 'g', ar: 90, figlio: true },
  { id: 'fibre', nome: 'Fibre', unita: 'g' },
  { id: 'proteine', nome: 'Proteine', unita: 'g', ar: 50 },
  { id: 'sale', nome: 'Sale', unita: 'g', ar: 6 },
];
const OFF = { kcal: 'energy-kcal', grassi: 'fat', saturi: 'saturated-fat', carboidrati: 'carbohydrates', zuccheri: 'sugars', fibre: 'fiber', proteine: 'proteins', sale: 'salt' };

// L'archivio usa dal 2026 il campo "nutrition"; l'API espone ancora "nutriments".
// Si tengono solo i valori della confezione, non le stime fatte dagli ingredienti.
function daNuovoFormato(set) {
  if (!/^100(g|ml)$/.test(set.per || '')) return null;
  const n = {};
  for (const [k, x] of Object.entries(set.nutrients)) if (x && x.source !== 'estimate' && ['g', 'kcal', 'kJ'].includes(x.unit)) n[`${k}_100g`] = x.value ?? x.value_computed;
  return n;
}

/** Legge i valori di Open Food Facts e scarta quelli impossibili. */
export function leggiNutrienti(p) {
  const set = p.nutrition?.aggregated_set;
  const n = set?.nutrients ? daNuovoFormato(set) : p.nutriments; if (!n) return null;
  const v = {};
  for (const [k, off] of Object.entries(OFF)) {
    const x = n[`${off}_100g`]; const y = x === '' || x == null ? NaN : Number(x);
    if (Number.isFinite(y) && y >= 0) v[k] = Math.round(y * 100) / 100;
  }
  if (v.kcal == null) {
    const kj = Number(n['energy-kj_100g'] ?? n.energy_100g);
    if (Number.isFinite(kj) && kj >= 0) v.kcal = Math.round(kj / 4.184);
  }
  if (v.kcal != null) v.kcal = Math.round(v.kcal);
  // oltre 100 g su 100 g, o più calorie dell'olio puro: errore di trascrizione
  for (const k of Object.keys(v)) if (v[k] > (k === 'kcal' ? 905 : 100)) delete v[k];
  if (v.zuccheri > (v.carboidrati ?? 100) + 0.6) { delete v.zuccheri; delete v.carboidrati; }
  if (v.saturi > (v.grassi ?? 100) + 0.6) { delete v.saturi; delete v.grassi; }
  if ((v.grassi || 0) + (v.carboidrati || 0) + (v.proteine || 0) + (v.sale || 0) > 105) return null;
  if (v.fibre && (v.grassi || 0) + (v.carboidrati || 0) + (v.proteine || 0) + v.fibre > 105) delete v.fibre;
  if (v.kcal != null) {
    // grassi e proteine danno sempre energia: se le calorie sono molte meno, la tabella è sbagliata
    const minime = 9 * (v.grassi || 0) + 4 * (v.proteine || 0);
    if (minime > 40 && v.kcal < minime * 0.6) return null;
    // molte più calorie del possibile: di solito sono kJ scritti al posto delle kcal
    if (v.grassi != null && v.carboidrati != null && v.proteine != null && v.kcal > 300
      && v.kcal > (minime + 4 * v.carboidrati + 2 * (v.fibre || 0)) * 1.6 + 60) delete v.kcal;
  } else if (v.proteine > 40) return null; // proteine altissime senza calorie per verificarle
  if (Object.keys(v).length < 3) return null;
  if (set?.per === '100ml') v.ml = 1;
  if (set?.preparation === 'prepared') v.pronto = 1;
  return v;
}

/** Grammi o ml di una porzione, se scritti in modo chiaro. */
export function leggiPorzione(testo) {
  const m = /(\d+(?:[.,]\d+)?)\s*(g|gr|ml)\b/i.exec(testo || '');
  const n = m ? Number(m[1].replace(',', '.')) : 0;
  return n > 0 && n <= 1000 ? n : null;
}
export const eLiquido = (p) => /\d\s*(ml|cl|l|lt|litri|litro)\b/i.test(p.quantita || '');

/** Valori presenti nell'indice, usati da filtri e ordinamento. */
export const FILTRI = [
  { id: 'kcal', nome: 'Calorie', verso: 'max', unita: 'kcal', passo: 10, tetto: 900 },
  { id: 'zuccheri', nome: 'Zuccheri', verso: 'max', unita: 'g', passo: 0.5, tetto: 100 },
  { id: 'proteine', nome: 'Proteine', verso: 'min', unita: 'g', passo: 0.5, tetto: 100 },
  { id: 'grassi', nome: 'Grassi', verso: 'max', unita: 'g', passo: 0.5, tetto: 100 },
  { id: 'saturi', nome: 'Grassi saturi', verso: 'max', unita: 'g', passo: 0.5, tetto: 100 },
  { id: 'fibre', nome: 'Fibre', verso: 'min', unita: 'g', passo: 0.5, tetto: 100 },
  { id: 'sale', nome: 'Sale', verso: 'max', unita: 'g', passo: 0.1, tetto: 100 },
];
export const SCORCIATOIE = [['zuccheri', 5], ['proteine', 10], ['kcal', 100], ['fibre', 6], ['grassi', 3], ['sale', 0.3]];

/** limiti: { zuccheri: 5, ... }. Chi non ha il dato richiesto resta escluso. */
export const rispetta = (nutrienti, limiti) => Object.entries(limiti).every(([k, x]) => {
  const v = nutrienti?.[k]; if (v == null) return false;
  return FILTRI.find((f) => f.id === k).verso === 'max' ? v <= x : v >= x;
});
