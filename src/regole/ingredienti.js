import { SEGNALATI } from './segnalati.js';
import { ADDITIVI, daSigla, trovaAdditivo } from './additivi.js';
import { effettiIngrediente } from './effetti.js';
import { spiega, fontiDi, FUNZIONE } from './glossario.js';

// Frammenti dell'etichetta che non sono ingredienti
const SCARTI = /^((da agricoltura )?biologic[oaie]+|bio|ingredient[ie]|min(imo)?\.?|max|mg|kg|ui|ra|org|e|di cui|italia|ue|non ue|origine.*|in proporzion[ei] variabil[ei]|sul prodotto finito|certificato rainforest.*|componenti analitici|da allevament.*|equivalente a.*|pari a.*|g per ?g|[\d,.%\s]+(g|mg|ml|kg)?)$/i;

/** Separa la lista dell'etichetta in singole voci, entrando anche nelle parentesi. */
export function dividi(testo) {
  const voci = [];
  const t = String(testo || '')
    .replace(/<[^>]+>|_/g, '')
    .replace(/^\s*ingredienti\s*[:.]?\s*/i, '')
    // le tracce di allergeni non sono ingredienti
    .replace(/([.;,(]|^|\s)\s*(pu[oò]'?|possono|potrebbe) contenere.*$/i, '')
    .replace(/((prodotto|confezionat[oa]) in|conservar[esi]|conservazione|da consumar|trattato con alcool|valori nutrizionali|(dichiarazione|informazioni) nutrizional|modalità|non forare|peso netto|scadenza|\blotto\b).*$/i, '')
    .replace(/["“”«»]/g, '');
  let corrente = ''; let liv = 0; let livVoce = 0;
  const chiudi = () => {
    const v = corrente.replace(/^[\s.:*•\-–]+|[\s.:*•\-–]+$/g, '').replace(/\s+/g, ' ');
    if (SCARTI.test(v)) { corrente = ''; return; }
    if (/\p{L}{2}/u.test(v) || /^E ?\d{3}/i.test(v)) voci.push({ testo: v, livello: Math.max(0, livVoce) });
    corrente = '';
  };
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    const decimale = (x === ',' || x === '.') && /\d/.test(t[i - 1] || '') && /\d/.test(t[i + 1] || '');
    if ('([{'.includes(x)) {
      // "(12%)", "(E250)" o "(LATTE)" restano attaccati alla voce
      const fine = t.slice(i + 1).search(/[)\]}]/);
      const dentro = fine < 0 ? '' : t.slice(i + 1, i + 1 + fine);
      if (fine >= 0 && !/[,;:([]/.test(dentro.replace(/\d,\d/g, '')) && dentro.length < 30) {
        corrente += t.slice(i, i + fine + 2); i += fine + 1; continue;
      }
      chiudi(); liv++; livVoce = liv;
    } else if (')]}'.includes(x)) { chiudi(); liv = Math.max(0, liv - 1); livVoce = liv; }
    else if (!decimale && (x === ',' || x === ';' || (x === '.' && /\s|$/.test(t[i + 1] || ' ')))) { chiudi(); livVoce = liv; }
    else if (x === ':' && corrente.trim().length < 45) { chiudi(); livVoce = liv; }
    else corrente += x;
  }
  chiudi();
  return voci;
}

const NEGATO = /(^|\s)(senza|privo di|no)\s/i;

/** Voci dell'etichetta con spiegazione e ingredienti segnalati. */
export function analizzaIngredienti(p) {
  const voci = dividi(p.ingredienti).map((v) => {
    const segnalato = NEGATO.test(v.testo) ? null : SEGNALATI.find((s) => s.testo.test(v.testo)) || null;
    const voce = spiega(v.testo);
    // ogni additivo dell'elenco europeo va in giallo, anche se scritto solo con la sigla
    const a = NEGATO.test(v.testo) ? null : trovaAdditivo(v.testo);
    const giallo = a && !a.effetti.some((x) => x.tipo === 'norma') && a.id !== 'e570';
    return { ...v, segnalato, spiega: segnalato?.perche || voce?.spiega || (giallo ? a.cosa : ''), gruppo: segnalato ? 'additivo' : NEGATO.test(v.testo) ? '' : giallo ? 'additivo' : voce?.gruppo || '', voce, lettoId: giallo ? a.id : '', fonti: segnalato?.fonti || (voce ? fontiDi(voce) : giallo ? a.fonti : []) };
  });
  const trovati = new Map();
  for (const v of voci) if (v.segnalato) trovati.set(v.segnalato.id, v.segnalato);
  // Additivi riconosciuti da Open Food Facts ma non letti nel testo
  const additivi = (p.additivi || []).map((a) => String(a).replace(/^en:/, '').toLowerCase());
  for (const s of SEGNALATI) {
    if (trovati.has(s.id)) continue;
    if (additivi.some((a) => s.additivi.some((x) => a === x || (a.startsWith(x) && /^[ivx]+$/.test(a.slice(x.length)))))) {
      trovati.set(s.id, s);
      voci.push({ testo: s.nome, livello: 0, segnalato: s, spiega: s.perche, gruppo: 'additivo', fonti: s.fonti, daOFF: true });
    }
  }
  // Additivi (in giallo): quelli letti in etichetta più quelli che Open Food
  // Facts ha riconosciuto e a noi sono sfuggiti, per esempio in altre lingue.
  const gialli = new Set();
  voci.forEach((v, i) => {
    if (v.segnalato || v.gruppo !== 'additivo') return;
    v.additivo = true;
    // "emulsionante: lecitina" è un additivo solo, non due
    const seguito = voci[i + 1];
    if (!(FUNZIONE.test(v.testo) && (seguito?.gruppo === 'additivo'))) gialli.add(v.testo.toLowerCase());
  });
  const lettiId = new Set(voci.map((v) => v.lettoId).filter(Boolean));
  const letti = new Set(voci.filter((v) => v.additivo).map((v) => v.voce));
  // alcol e gelatina: ingredienti a cui Open Food Facts assegna comunque una sigla
  const rossi = new Set(['e1510', 'e428', ...trovati.values()].flatMap((s) => s.additivi));
  for (const sigla of new Set(additivi.map((a) => /^e\d{3,4}[a-f]?/.exec(a)?.[0]).filter(Boolean))) {
    const voce = spiega(sigla.toUpperCase());
    if (rossi.has(sigla) || lettiId.has(daSigla(sigla)?.id) || (voce && letti.has(voce)) || additivi.some((a) => a !== sigla && a.startsWith(sigla) && /^[a-f]/.test(a.slice(sigla.length)))) continue;
    voci.push({ testo: sigla.toUpperCase().replace(/[A-F]$/, (x) => x.toLowerCase()), livello: 0, segnalato: null, additivo: true, gruppo: 'additivo', daOFF: true, fonti: fontiDi(voce || { spiega: '', gruppo: 'additivo' }), spiega: voce?.spiega || daSigla(sigla)?.cosa || 'Additivo alimentare.' });
    gialli.add(sigla);
  }
  // scheda dell'additivo (origine, effetti, dose) o effetti dell'ingrediente
  for (const v of voci) {
    if (NEGATO.test(v.testo)) { v.effetti = []; continue; }
    const a = (v.daOFF && !v.segnalato ? daSigla(v.testo) : null) || trovaAdditivo(v.testo) || (v.segnalato ? ADDITIVI.find((x) => x.id === v.segnalato.additivi[0]) : null);
    if (a) { v.scheda = a; v.effetti = a.effetti; } else v.effetti = effettiIngrediente(v.testo, v.gruppo);
  }
  return { voci, segnalati: [...trovati.values()], additivi: gialli.size };
}
