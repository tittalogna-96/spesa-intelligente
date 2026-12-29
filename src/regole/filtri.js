// Filtri dell'elenco: scelta multipla e intervalli di voto.
export const VOTI = [
  { id: 'voto', nome: 'Voto totale' },
  { id: 'ambiente', nome: 'Ambiente' },
  { id: 'animali', nome: 'Animali' },
  { id: 'ingr', nome: 'Ingredienti' },
];
// Stesse soglie dei giudizi in punteggio.js
export const FASCE = [['Ottima scelta', 75, 100], ['Buona scelta', 60, 74], ['Accettabile', 45, 59], ['Da limitare', 30, 44], ['Meglio evitare', 0, 29]];

/** Da due caselle di testo a [min, max], oppure null se sono vuote. */
export function leggiIntervallo(a, b) {
  const n = (t, vuoto) => { const x = String(t ?? '').trim() === '' ? NaN : Number(t); return Number.isFinite(x) ? Math.min(100, Math.max(0, x)) : vuoto; };
  const min = n(a, null); const max = n(b, null);
  if (min == null && max == null) return null;
  const r = [min ?? 0, max ?? 100];
  return r[0] > r[1] ? r.reverse() : r;
}
/** intervalli: { voto: [60, 100], ... }. Chi non ha quel voto resta escluso. */
export const neiVoti = (p, intervalli) => Object.entries(intervalli).every(([k, [min, max]]) => p[k] != null && p[k] >= min && p[k] <= max);

/** modo 'tutte': servono tutte le voci scelte; 'una': ne basta una. */
export const haScelte = (possedute, scelte, modo = 'tutte') => !scelte.length || (modo === 'una' ? scelte.some((x) => possedute.includes(x)) : scelte.every((x) => possedute.includes(x)));
