// Calcolo del punteggio. I numeri modificabili stanno in PESI, ADDITIVI,
// PENALITA (allevamento.js) e nel campo `ambiente` delle certificazioni.
import { analizzaIngredienti } from './ingredienti.js';
import { trovaCertificazioni } from './certificazioni.js';
import { trovaAllevamento, PENALITA, METODI_UOVA } from './allevamento.js';
import { trovaZuccheri } from './zuccheri.js';
import { trovaCategoria, senzaLingua } from './categorie.js';
import { LIVELLI, CARNE_LAVORATA, CARNE_ROSSA, ALCOL } from './segnalati.js';

export const PESI = { ambiente: 0.4, animali: 0.4, ingredienti: 0.2 };
// Punti tolti sull'asse ingredienti per gli additivi in giallo
export const ADDITIVI = { ognuno: 5, massimo: 25 };

const SPECIE = [
  { id: 'maiale', nome: 'maiale', testo: /sui[nl]|maiale|pancetta|prosciutto|speck|guanciale|salsicci|mortadella|salame|strutto|\blardo|cotenn|\bbacon\b|cotechin|zampone|culatello|\bnduja|soppressat/i, tag: /(pork|ham|prosciutt|salami|mortadella|pancetta|speck|sausage)/ },
  { id: 'pollame', nome: 'pollame', testo: /\bpoll[oi]\b|tacchin|pollame|avicol|anatra/i, tag: /(chicken(?!-egg)|poultr|turkey)/ },
  { id: 'bovino', nome: 'bovino', testo: /bovin|manzo|vitell|scottona|bresaola/i, tag: /(beef|veal|bresaola)/ },
  { id: 'altra-carne', nome: 'altra carne', testo: /agnell|cavall|equin|conigli|\bcarn[ei]\b|gelatin[ae]\b(?! vegetal)(?! di frutta)|collagene|w[uü]rstel/i, tag: /(^meats$|lamb|rabbit|horse)/ },
  { id: 'pesce', nome: 'pesce', testo: /tonn[oi]|salmon|acciug|\balici|merluzz|sgombr|sardin|\bpesce|nasello|platessa|\btrota|\borata|branzino|pangasio|surimi|stoccafisso|baccal[aà]|tonnett|aringh|bottarg|halibut|sogliol|\bspigol/i, tag: /(^fishes|tuna|salmon|anchov|sardine|mackerel|^seafood$)/ },
  { id: 'molluschi', nome: 'crostacei o molluschi', testo: /frutti di mare|gamber|calamar|cozz[ae]|vongol|seppi[ae]|\bpolpo\b|totan|crostace|mollusch|mazzancoll|\bscamp[io]\b|aragost|\bastic[ei]\b|\bgranchi|moscardin|\bostriche\b|\bpolip[io]\b/i, tag: /(shrimp|mollusc|crustacean|squid|mussel)/ },
  { id: 'uova', nome: 'uova', testo: /\buov[oa]\b|albume|tuorl[oi]|ovoprodott/i, tag: /(chicken-eggs|^eggs$)/ },
  { id: 'latte', nome: 'latte', testo: /siero (di|del) latte|latticell|casein|\blatte\b|\bpanna\b|\bburro\b|yogurt|formagg|mozzarella|ricotta|mascarpone|parmigiano|grana padano|pecorino|gorgonzola|provol|emmental|cagliata|lattosio|scamorz|stracchino|crescenza|taleggio|fontina|burrata|\bfeta\b|\bbrie\b|camembert|cheddar|caciocavallo|caciotta|\bskyr\b/i, tag: /(^dairies$|^cheeses|^milks$|yogurts$|^butters$)/ },
  { id: 'miele', nome: 'miele', testo: /\bmiele\b|pappa reale/i, tag: /^honeys$/ },
  { id: 'insetti', nome: 'sostanze ricavate da insetti (cera d’api, gommalacca o cocciniglia)', testo: /\bE ?(120|901|904)\b|cera d.api|gomma ?lacca|carminio|cocciniglia/i, tag: /^$/ },
];
const FINTI = /w[uü]rstel (di soia|di tofu|veg\w*)|confettur\w* (e|o) gelatin\w*|gelatin\w* di (frutta|mele|cotogn\w*|vin\w*)|\b(latte|crema|yogurt|bevanda|burro|panna) (vegetale )?(di|a base di) ?(cocco|soia|mandorl\w*|avena|riso|cacao|karit[eé]|arachidi|nocciol\w*)|burro cacao|fagiol\w* (di spagna|burro)|noce di burro|acido lattico|fermenti lattici|senza (lattosio|latticini|latte|uova|glutine|burro)|(ad alto contenuto di|delattosat\w*)|privo di lattosio/gi;
// Liste trascritte solo a metà: una parola sola che non è un ingrediente
const LISTA_MONCA = /^(biscott\w*|gelat[oi]|cioccolat\w*|snack|merendin\w*|tort\w|pizz\w|pane|cracker\w*|contiene .{0,30}|unknown|sconosciut\w*|ved[ie] .*|.{1,2})$/i;
// "Può contenere latte": spiega perché Open Food Facts vede ingredienti animali che non ci sono
const TRACCE = /(contenere|contener|tracce|contamina|contain|spuren|traces|stabilimento|prodotto in)[\s\S]*(latt|uov|pesc|crost|moll|milk|egg|fish|milch|\bei|lait|oeuf|œuf|poisson)/i;
const PRINCIPALE = new Set(['salumi', 'carne', 'pesce', 'uova', 'formaggi', 'latticini']);
// Generi vegetali anche quando la lista degli ingredienti manca
const VEGETALE = new Set(['frutta-verdura', 'legumi', 'bevande', 'alcolici', 'sostituti', 'farine', 'confetture']);
const CEREALI_SEMPLICI = /\b(riso|farina|semola|spaghett\w+|penne|fusilli|rigatoni|linguine|farro|orzo|quinoa|polenta|cous ?cous|avena|patate)\b/i;
const limita = (n, a = 0, b = 100) => Math.round(Math.min(b, Math.max(a, n)));

export function classe(n) {
  return n == null ? '?' : n >= 75 ? 'A' : n >= 60 ? 'B' : n >= 45 ? 'C' : n >= 30 ? 'D' : 'E';
}
export const GIUDIZI = { A: 'Ottima scelta', B: 'Buona scelta', C: 'Accettabile', D: 'Da limitare', E: 'Meglio evitare', '?': 'Dati insufficienti' };

function valutaAnimali(p, voci, cat, cert) {
  const motivi = [];
  // senza ingredienti l'unico indizio è il nome
  const testi = (voci.length ? voci.map((v) => v.testo) : [p.nome || '']).map((t) => t.replace(FINTI, ' '));
  const tag = (p.categorie || []).map(senzaLingua);
  const vegano = cert.some((c) => c.id === 'vegan') || (p.analisi || []).includes('en:vegan');
  const principale = PRINCIPALE.has(cat.id);
  let trovate = SPECIE.filter((s) => testi.some((t) => s.testo.test(t)));
  if (principale || !voci.length) {
    for (const s of SPECIE) if (!trovate.includes(s) && tag.some((t) => s.tag.test(t))) trovate.push(s);
  }
  // Open Food Facts vede ingredienti animali e noi no: si guardano anche nome e genere
  const nonVegano = (p.analisi || []).includes('en:non-vegan') && !TRACCE.test(p.ingredienti || '');
  if (!trovate.length && nonVegano) {
    const nome = (p.nome || '').replace(FINTI, ' ');
    trovate = SPECIE.filter((s) => s.testo.test(nome) || tag.some((t) => s.tag.test(t)));
  }
  if (cert.some((c) => c.id === 'vegan') || cat.id === 'sostituti' && vegano) trovate = [];
  // "altra carne" è generica: superflua se la specie è nota
  if (trovate.some((s) => ['maiale', 'pollame', 'bovino'].includes(s.id))) trovate = trovate.filter((s) => s.id !== 'altra-carne');

  if (!trovate.length) {
    if (principale) return { punti: null, specie: [], motivi: [['?', 'Non è chiaro da quale animale provenga']] };
    if (!vegano && !VEGETALE.has(cat.id) && voci.length === 1 && LISTA_MONCA.test(voci[0].testo.trim())) {
      return { punti: null, specie: [], motivi: [['?', 'La lista degli ingredienti è trascritta solo in parte']] };
    }
    if (nonVegano && !cert.some((c) => c.id === 'vegan') && cat.id !== 'sostituti') {
      return { punti: null, specie: [], motivi: [['?', 'Open Food Facts segnala ingredienti animali che nella lista trascritta non si riconoscono']] };
    }
    const straniero = p.lingua && p.lingua !== 'it';
    if (straniero && !vegano && ((p.analisi || []).some((a) => /non-vegan|vegan-status-unknown|maybe-vegan/.test(a)) || !p.analisi?.length)) {
      return { punti: null, specie: [], motivi: [['?', 'La lista non è in italiano e non è chiaro se ci siano ingredienti animali']] };
    }
    if (voci.length || vegano || VEGETALE.has(cat.id) || (cat.id === 'cereali' && CEREALI_SEMPLICI.test(p.nome))) {
      return { punti: 100, specie: [], motivi: [['+', voci.length || vegano ? 'Nessun ingrediente di origine animale riconosciuto' : 'Genere vegetale: la lista degli ingredienti però manca']] };
    }
    return { punti: null, specie: [], motivi: [['?', 'Ingredienti non disponibili']] };
  }

  // Contenere ingredienti animali non toglie punti: conta come sono allevati.
  const specie = trovate.map((s) => s.id);
  const a = trovaAllevamento(p, specie, cert.some((c) => ['bio', 'demeter'].includes(c.id)));
  const primo = testi.findIndex((t) => trovate.some((s) => s.testo.test(t)));
  const minore = voci.length > 0 && !principale && primo > 2;
  const togli = (n) => (minore ? Math.round(n / 2) : n);
  let punti = 100;
  motivi.push([null, `Contiene ${trovate.map((s) => s.nome).join(', ')}: si parte da 100`]);
  if (a.codice != null) motivi.push([null, `Uova con codice ${a.codice}: ${METODI_UOVA[a.codice].nome.toLowerCase()}`]);
  if (a.luogo === 'gabbia') { const n = togli(PENALITA.gabbia); punti -= n; motivi.push(['-', `Animali in gabbia (−${n})`]); }
  if (a.luogo === 'chiuso') { const n = togli(PENALITA.chiuso); punti -= n; motivi.push(['-', `Animali allevati al chiuso (−${n})`]); }
  if (a.luogo === 'aperto') motivi.push(['+', 'Animali con accesso all’aperto']);
  if (a.luogo === 'mare') motivi.push(['+', 'Pescato, non allevato']);
  if (a.mangime && !a.bio) { const n = togli(PENALITA.mangime); punti -= n; motivi.push(['-', `Nessun marchio biologico: mangime non biologico (−${n})`]); }
  if (a.mangime && a.bio) motivi.push(['+', 'Mangime biologico']);
  const ignoto = !a.luogo;
  if (ignoto) { const n = togli(PENALITA.ignoto); punti -= n; motivi.push(['-', `${a.pesce ? 'Non è indicato se è pescato o allevato' : 'Allevamento non dichiarato'} (−${n})`]); }
  if (minore && punti < 100) motivi.push([null, 'Penalità dimezzate: ingrediente animale in quantità minore']);
  return { punti: limita(punti), specie, motivi, ignoto, allevamento: a };
}

function valutaAmbiente(p, cat, cert, palma) {
  const motivi = [];
  if (p.ambiente != null) {
    motivi.push([null, `Impatto ambientale calcolato da Open Food Facts: ${p.ambiente}/100. Comprende produzione, trasporto, imballaggio e marchi`]);
    return { punti: limita(p.ambiente), stima: false, motivi };
  }
  if (cat.id === 'altro') return { punti: null, stima: true, motivi: [['?', 'Categoria sconosciuta e impatto non calcolato']] };
  let punti = cat.ambiente;
  motivi.push([null, `Stima basata sulla media del genere “${cat.nome}”: ${punti}`]);
  for (const c of cert.filter((x) => x.ambiente)) { punti += c.ambiente; motivi.push(['+', `${c.nome} (+${c.ambiente})`]); }
  if (palma && !cert.some((c) => ['rspo', 'bio'].includes(c.id))) { punti -= 10; motivi.push(['-', 'Olio di palma senza certificazione nota (−10)']); }
  const origini = (p.origini || []).map(senzaLingua);
  if (origini.some((o) => /^(italy|italia)$/.test(o))) { punti += 4; motivi.push(['+', 'Ingredienti di origine italiana (+4)']); }
  return { punti: limita(punti), stima: true, motivi };
}

export function valuta(p) {
  const { voci, segnalati: additivi, additivi: gialli } = analizzaIngredienti(p);
  const cat = trovaCategoria(p);
  const zuccheri = trovaZuccheri(p, voci);
  for (const v of zuccheri.voci) v.zucchero = true;
  const certificazioni = trovaCertificazioni(p);
  const animali = valutaAnimali(p, voci, cat, certificazioni);
  const palma = voci.some((v) => /\bpalm(a|isto)\b/i.test(v.testo) && !/senza/i.test(v.testo));
  const ambiente = valutaAmbiente(p, cat, certificazioni, palma);

  // Segnalazioni che riguardano l'alimento intero
  const alimento = [];
  const carne = animali.specie.some((s) => ['maiale', 'pollame', 'bovino', 'altra-carne'].includes(s));
  if (cat.id === 'salumi' && carne) alimento.push(CARNE_LAVORATA);
  else if (cat.id === 'carne' && animali.specie.some((s) => ['maiale', 'bovino'].includes(s))) alimento.push(CARNE_ROSSA);
  const tag = (p.categorie || []).map(senzaLingua);
  const analcolico = tag.some((t) => /(non-alcoholic|alcohol-free|dealcoholi)/.test(t)) || /analcolic|zero alcol|0[.,]0/i.test(p.nome);
  if (cat.id === 'alcolici' && !analcolico) alimento.push(ALCOL);
  const segnalati = [...alimento, ...additivi];

  let ingredienti = { punti: null, motivi: [['?', 'Lista ingredienti non disponibile']] };
  if (voci.length || alimento.length) {
    let punti = 100; const motivi = [];
    for (const s of segnalati) { const v = LIVELLI[s.livello].peso; punti -= v; motivi.push(['-', `${s.nome}, ${LIVELLI[s.livello].breve} (−${v})`]); }
    if (gialli) { const v = Math.min(ADDITIVI.massimo, gialli * ADDITIVI.ognuno); punti -= v; motivi.push(['-', `${gialli === 1 ? '1 additivo' : `${gialli} additivi`} in giallo (−${v})`]); }
    if (zuccheri.presenti) { punti -= zuccheri.punti; motivi.push(['-', `Zuccheri aggiunti${zuccheri.tanto ? ' tra i primi tre ingredienti' : ''} (−${zuccheri.punti})`]); }
    if (p.nova === 4) { punti -= 15; motivi.push(['-', 'Alimento ultra-processato, NOVA 4 (−15)']); }
    if (!motivi.length) motivi.push(['+', 'Nessun ingrediente segnalato']);
    ingredienti = { punti: limita(punti), motivi };
  }

  // Servono ambiente e animali: senza uno dei due non diamo un voto.
  let totale = null;
  if (ambiente.punti != null && animali.punti != null) {
    const parti = [[ambiente.punti, PESI.ambiente], [animali.punti, PESI.animali], [ingredienti.punti, PESI.ingredienti]].filter(([n]) => n != null);
    totale = limita(parti.reduce((s, [n, w]) => s + n * w, 0) / parti.reduce((s, [, w]) => s + w, 0));
  }

  const pro = []; const contro = [];
  const vegetale = animali.punti != null && !animali.specie.length;
  if (vegetale) pro.push('Senza ingredienti animali');
  const luogo = animali.allevamento?.luogo;
  if (luogo === 'aperto') pro.push(animali.allevamento.codice != null ? `Uova ${METODI_UOVA[animali.allevamento.codice].nome.toLowerCase()} (codice ${animali.allevamento.codice})` : 'Animali con accesso all’aperto');
  if (luogo === 'mare') pro.push('Pescato, non allevato');
  for (const c of certificazioni) if (c.tipo === 'certificazione' && c.id !== 'fsc' && !c.temi.includes('religione')) pro.push(`Certificato ${c.nome}`);
  for (const c of certificazioni) if (c.tipo === 'dichiarazione' && c.temi.includes('animali') && !['vegan', 'vegetariano', 'aperto', 'terra'].includes(c.id)) pro.push(`${c.nome}, secondo l’etichetta`);
  if (!ambiente.stima && ambiente.punti >= 70) pro.push('Impatto ambientale basso');
  if (voci.length && !segnalati.length) pro.push('Nessun ingrediente segnalato in rosso');
  if (voci.length && !segnalati.length && !gialli) pro.push('Nessun additivo riconosciuto');
  if (p.nova === 1) pro.push('Alimento non lavorato o quasi');
  if (luogo === 'gabbia') contro.push('Animali allevati in gabbia');
  if (luogo === 'chiuso') contro.push('Animali allevati al chiuso');
  if (animali.ignoto) contro.push(animali.allevamento.pesce ? 'Non è indicato se è pescato o allevato' : 'Allevamento non dichiarato');
  if (!ambiente.stima && ambiente.punti < 40) contro.push('Impatto ambientale alto');
  if (ambiente.stima && ambiente.punti != null && ambiente.punti < 40) contro.push('Genere di prodotto con impatto ambientale alto');
  for (const s of segnalati) contro.push(`${s.nome}: ${LIVELLI[s.livello].nome.toLowerCase()}`);
  if (zuccheri.presenti) contro.push(`Zuccheri aggiunti: ${zuccheri.voci.map((v) => v.testo.toLowerCase()).slice(0, 3).join(', ')}`);
  else if (zuccheri.dichiarato) pro.push('Senza zuccheri aggiunti, secondo l’etichetta');
  if (gialli) contro.push(gialli === 1 ? '1 additivo in giallo' : `${gialli} additivi in giallo`);
  if (palma) contro.push('Contiene olio di palma');
  if (p.nova === 4) contro.push('Ultra-processato');
  if (!voci.length) contro.push('Lista ingredienti mancante');

  return { totale, classe: classe(totale), categoria: cat, ambiente, animali, ingredienti, voci, segnalati, additivi: gialli, zuccheri, certificazioni, pro, contro, palma, vegetale };
}
