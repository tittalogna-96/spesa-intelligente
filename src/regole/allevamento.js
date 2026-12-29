// Come vivono gli animali: cosa si riesce a leggere e quanti punti si tolgono.
// Il voto parte da 100. Si toglie solo per ciò che risulta dall'etichetta.
export const PENALITA = { gabbia: 50, chiuso: 30, mangime: 15 };

const F_UOVA = [['Camera di commercio di Torino, guida alle etichette delle uova', 'https://portale-etichettatura.lab-to.camcom.it/media/questions/institutions/2/docs/7_guida_etichette_uova.pdf']];
export const METODI_UOVA = {
  0: { nome: 'Biologico', luogo: 'aperto', bio: true, spiega: 'Le galline escono all’aperto e mangiano mangime biologico.' },
  1: { nome: 'All’aperto', luogo: 'aperto', bio: false, spiega: 'Le galline possono uscire durante il giorno. Il mangime non è biologico.' },
  2: { nome: 'A terra', luogo: 'chiuso', bio: false, spiega: 'Le galline stanno in un capannone chiuso, senza gabbie e senza uscire.' },
  3: { nome: 'In gabbia', luogo: 'gabbia', bio: false, spiega: 'Le galline vivono in gabbia dentro un capannone.' },
};
export const FONTI_UOVA = F_UOVA;

/** Legge il codice sul guscio, per esempio "2 IT 001 TO 036". Basta anche la prima cifra. */
export function leggiCodiceUovo(testo) {
  const t = String(testo ?? '').toUpperCase().replace(/[\s.\-]/g, '');
  const m = /^([0-3])(?:([A-Z]{2})(?:(\d{3})([A-Z]{2})(\w{1,6})?|\w{1,12})?)?$/.exec(t);
  return m ? { cifra: m[1], ...METODI_UOVA[m[1]], paese: m[2] || '', comune: m[3] || '', provincia: m[4] || '', azienda: m[5] || '' } : null;
}

const pulisci = (l) => (l || []).join(' ').replace(/[-_:]/g, ' ');
const TERRESTRI = ['maiale', 'pollame', 'bovino', 'altra-carne', 'uova', 'latte'];

/**
 * luogo: 'aperto' | 'chiuso' | 'gabbia' | 'mare' | null (non dichiarato)
 * bio: mangime biologico; mangime: false se la domanda non ha senso (miele, pesce pescato)
 */
export function trovaAllevamento(p, specie, bio) {
  const uova = specie.includes('uova');
  const terrestri = specie.some((s) => TERRESTRI.includes(s));
  const testo = `${p.nome || ''} . ${p.ingredienti || ''}`.replace(/_/g, '');
  const tag = `${pulisci(p.etichette)} ${pulisci(p.categorie)}`;
  const codice = uova ? leggiCodiceUovo(p.codiceUovo) || leggiCodiceUovo(/\b[0-3] ?IT ?\d{3} ?[A-Z]{2} ?\d{0,3}/.exec(testo)?.[0]) : null;
  if (codice) return { luogo: codice.luogo, bio: codice.bio, mangime: true, codice: codice.cifra, certo: true };

  if (terrestri) {
    const senzaGabbia = /(non allevat\w+ in|senza|no) gabbi/i.test(testo) || /cage free/i.test(tag);
    let luogo = null;
    if (bio) luogo = 'aperto';
    else if (!senzaGabbia && (/\b(in|da) gabbi/i.test(testo) || /(^|\s)cage chicken eggs/i.test(tag))) luogo = 'gabbia';
    // il testo in etichetta vale più dei tag: "a terra" viene spesso registrato come "free range"
    else if (/(allevat\w+|allevamento) a terra/i.test(testo) || senzaGabbia || /stabulazione|allevat\w+ al chiuso/i.test(testo)) luogo = 'chiuso';
    else if (/all.aperto|allo stato brado|semibrado|(al|da) pascolo/i.test(testo)) luogo = 'aperto';
    else if (/barn chicken eggs|allevamento a terra|allevat\w a terra/i.test(tag)) luogo = 'chiuso';
    else if (/free range|all aperto|outdoor bred|latte fieno|haymilk|heumilch|grass fed|pascolo/i.test(tag)) luogo = 'aperto';
    const cifra = !uova || !luogo ? null : bio ? '0' : { aperto: '1', chiuso: '2', gabbia: '3' }[luogo];
    return { luogo, bio, mangime: true, codice: cifra };
  }
  if (specie.some((s) => ['pesce', 'molluschi'].includes(s))) {
    if (/allevat|allevamento|acquacoltura/i.test(testo) || /aquaculture|farmed|(^| )asc( |$)/i.test(tag)) return { luogo: 'allevato', bio, mangime: specie.includes('pesce') };
    if (/pescat[oaie]\b|selvaggi|selvatic/i.test(testo) || /marine stewardship|sustainable seafood msc|( |^)msc( |$)|pole and line|wild/i.test(tag)) return { luogo: 'mare', bio, mangime: false };
    return { luogo: null, bio, mangime: false, pesce: true };
  }
  return { luogo: 'api', bio, mangime: false };
}
