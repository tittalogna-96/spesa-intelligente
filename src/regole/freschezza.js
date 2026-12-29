// Quanto è recente l'etichetta su cui si basa una scheda.
// La "data di modifica" di Open Food Facts non basta: cambia anche quando un programma
// ritocca migliaia di schede insieme. Conta il giorno in cui è stata caricata la foto.
export const ANNI_RECENTE = 2;
const GIORNO = 86400;

/** Giorno (dal 1970) della foto scelta per ingredienti o valori nutrizionali, 0 se manca. */
export function giornoEtichetta(p) {
  const im = p.images; if (!im) return 0;
  const caricata = (id) => Number((im.uploaded || im)[id]?.uploaded_t) || 0;
  const scelte = (tipo) => (im.selected ? Object.values(im.selected[tipo] || {}) : Object.entries(im).filter(([k]) => k.startsWith(`${tipo}_`)).map(([, v]) => v));
  for (const tipo of ['ingredients', 'nutrition']) {
    const t = Math.max(0, ...scelte(tipo).map((x) => caricata(x?.imgid)));
    if (t > 1.3e9) return Math.floor(t / GIORNO);
  }
  return 0;
}

/** 'recente', 'vecchia' o 'ignota' */
export function freschezza(giorno, adesso = Date.now()) {
  if (!giorno) return 'ignota';
  return adesso / 864e5 - giorno <= ANNI_RECENTE * 365.25 ? 'recente' : 'vecchia';
}
