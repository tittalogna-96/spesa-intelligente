// Zuccheri aggiunti: riconoscimento e punti tolti all'asse ingredienti.
export const PUNTI_ZUCCHERI = { tanto: 10, poco: 5 };

const ZUCCHERO = /\bzuccher[oi]\b|saccarosio|destrosio|\bglucosio|\bfruttosio|isomaltulosio|maltosio|melassa|mosto d.uva|\bmiele\b|sciropp|\b(sugar|sucre|zucker|az[uú]car|glucose|fructose|dextrose|syrup|sirop|honey|miel)\b/i;
const SUCCO = /(succo|succhi|sciroppo) (di |d.)(mel[ae]|uva|per[ae]|datter\w+|frutta)\w* concentrat|(succo|succhi) concentrat\w+ (di |d.)(mel[ae]|uva|per[ae]|frutta)/i;
// polialcoli e dolcificanti, tabelle nutrizionali, "senza zuccheri"
const NO = /ma[lt]*itol|contiene glucosio|in natura|di natura|naturally|von natur|isobutirric|sorbitol|glicosidi|steviol|poliglucosio|polidestrosio|zuccheri totali|di cui zuccheri|contiene (naturalmente|solo)|naturalmente present|(senza|no|zero|privo di)\s[^,]{0,15}(zuccher|sugar)|zuccherin|estere|esteri|glucosio ossidasi/i;

/** presenti: true, false, oppure null se manca la lista degli ingredienti. */
export function trovaZuccheri(p, voci) {
  const dichiarato = (p.etichette || []).some((e) => /no-added-sugar|senza-zuccheri-aggiunti|zero-zuccheri-aggiunti/i.test(String(e).replace(/\s+/g, '-')));
  if (!voci.length) return { presenti: dichiarato ? false : null, dichiarato, voci: [], punti: 0 };
  const bevanda = (p.categorie || []).some((c) => /juices|nectars/.test(c));
  const trovati = voci.filter((v) => !NO.test(v.testo) && (ZUCCHERO.test(v.testo) || (!bevanda && SUCCO.test(v.testo))));
  // zucchero, miele o sciroppo venduti da soli: non sono "aggiunti" a nulla
  if (!trovati.length || voci.length === 1) return { presenti: false, dichiarato, voci: [], punti: 0 };
  const tanto = voci.indexOf(trovati[0]) <= 2;
  return { presenti: true, dichiarato, voci: trovati, tanto, punti: tanto ? PUNTI_ZUCCHERI.tanto : PUNTI_ZUCCHERI.poco };
}
