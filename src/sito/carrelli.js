// Carrelli della spesa: solo dati e calcoli, senza HTML. Restano nel browser
// di chi li crea (localStorage); se non è disponibile vivono finché la pagina è aperta.
const CHIAVE = 'spesa-carrelli';
const nuovoId = () => `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const vuoto = (nome = 'La mia spesa') => ({ id: nuovoId(), nome, voci: [] });

export function valido(d) {
  const carrelli = (Array.isArray(d?.carrelli) ? d.carrelli : []).filter((c) => c && c.id && Array.isArray(c.voci))
    .map((c) => ({ id: String(c.id), nome: String(c.nome || 'Senza nome').slice(0, 60), voci: c.voci.filter((v) => v?.codice).map((v) => ({ ...v, quanti: Math.min(99, Math.max(1, Math.round(v.quanti) || 1)) })) }));
  if (!carrelli.length) carrelli.push(vuoto());
  return { carrelli, attivo: carrelli.some((c) => c.id === d?.attivo) ? d.attivo : carrelli[0].id };
}

export function creaArchivio(memoria) {
  let stato;
  const leggi = () => { try { return JSON.parse(memoria.getItem(CHIAVE)); } catch { return null; } };
  stato = valido(leggi());
  const ascolta = new Set();
  const salva = () => { try { memoria.setItem(CHIAVE, JSON.stringify(stato)); } catch { /* resta in memoria */ } ascolta.forEach((f) => f()); };
  const trova = (id = stato.attivo) => stato.carrelli.find((c) => c.id === id);
  const api = {
    get stato() { return stato; },
    get attivo() { return trova(); },
    trova,
    quandoCambia: (f) => ascolta.add(f),
    /** Un'altra scheda del browser ha modificato i carrelli */
    ricarica() { stato = valido(leggi()); ascolta.forEach((f) => f()); },
    scegli(id) { if (trova(id)) { stato.attivo = id; salva(); } },
    crea(nome) { const c = vuoto(nome?.trim().slice(0, 60) || `Carrello ${stato.carrelli.length + 1}`); stato.carrelli.push(c); stato.attivo = c.id; salva(); return c; },
    rinomina(id, nome) { const c = trova(id); if (c && nome.trim()) { c.nome = nome.trim().slice(0, 60); salva(); } },
    duplica(id) { const c = trova(id); if (!c) return; const n = { ...structuredClone(c), id: nuovoId(), nome: `${c.nome} (copia)`.slice(0, 60) }; n.voci.forEach((v) => { v.preso = false; }); stato.carrelli.push(n); stato.attivo = n.id; salva(); },
    /** Elimina e restituisce la funzione che annulla */
    elimina(id) {
      const prima = structuredClone(stato);
      stato.carrelli = stato.carrelli.filter((c) => c.id !== id);
      stato = valido(stato); salva();
      return () => { stato = prima; salva(); };
    },
    svuota(id) { const c = trova(id); const prima = c.voci; c.voci = []; salva(); return () => { c.voci = prima; salva(); }; },
    aggiungi(prodotto, id = stato.attivo) {
      const c = trova(id); const v = c.voci.find((x) => x.codice === prodotto.codice);
      if (v) v.quanti = Math.min(99, v.quanti + 1); else c.voci.push({ ...prodotto, quanti: 1, preso: false });
      salva(); return c;
    },
    quantita(id, codice, n) { const c = trova(id); const v = c?.voci.find((x) => x.codice === codice); if (!v) return; if (n < 1) return api.togli(id, codice); v.quanti = Math.min(99, n); salva(); },
    togli(id, codice) { const c = trova(id); const prima = c.voci; c.voci = c.voci.filter((x) => x.codice !== codice); salva(); return () => { c.voci = prima; salva(); }; },
    preso(id, codice, si) { const v = trova(id)?.voci.find((x) => x.codice === codice); if (v) { v.preso = si; salva(); } },
  };
  return api;
}

/** Riassunto di un carrello. Le medie contano le quantità. */
export function riassunto(voci) {
  const media = (k) => {
    const x = voci.filter((v) => v[k] != null); const n = x.reduce((s, v) => s + v.quanti, 0);
    return n ? Math.round(x.reduce((s, v) => s + v[k] * v.quanti, 0) / n) : null;
  };
  const conPrezzo = voci.filter((v) => v.prezzo);
  return {
    pezzi: voci.reduce((s, v) => s + v.quanti, 0), voto: media('voto'), ambiente: media('ambiente'), animali: media('animali'), senzaVoto: voci.filter((v) => v.voto == null).length,
    rossi: voci.filter((v) => v.rossi).length, additivi: voci.filter((v) => v.additivi).length, zuccheri: voci.filter((v) => v.zuccheri).length,
    totale: conPrezzo.reduce((s, v) => s + v.prezzo[0] * v.quanti, 0), conPrezzo: conPrezzo.length,
  };
}
export const comeTesto = (c) => [c.nome, ...c.voci.map((v) => `${v.preso ? '[x]' : '[ ]'} ${v.quanti} × ${v.nome}${v.marca ? `, ${v.marca}` : ''}`)].join('\n');
