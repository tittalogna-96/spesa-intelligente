// Calcolo del punteggio. Tutti i numeri modificabili stanno in PESI, SPECIE e
// nei campi `ambiente`/`animali` delle certificazioni.
import { analizzaIngredienti } from './ingredienti.js';
import { trovaCertificazioni } from './certificazioni.js';
import { trovaCategoria, senzaLingua } from './categorie.js';
import { LIVELLI, CARNE_LAVORATA, CARNE_ROSSA, ALCOL } from './segnalati.js';

export const PESI = { ambiente: 0.4, animali: 0.4, ingredienti: 0.2 };

// base: punti di partenza quando l'etichetta non dice come vive l'animale.
// tetto: massimo raggiungibile anche con tutte le certificazioni.
const SPECIE = [
  { id: 'maiale', nome: 'maiale', base: 15, tetto: 65, testo: /sui[nl]|maiale|pancetta|prosciutto|speck|guanciale|salsicci|mortadella|salame|strutto|\blardo|cotenn/i, tag: /(pork|ham|prosciutt|salami|mortadella|pancetta|speck|sausage)/ },
  { id: 'pollame', nome: 'pollame', base: 15, tetto: 65, testo: /pollo|tacchin|pollame|avicol|anatra/i, tag: /(chicken(?!-egg)|poultr|turkey)/ },
  { id: 'bovino', nome: 'bovino', base: 25, tetto: 65, testo: /bovin|manzo|vitell|scottona|bresaola/i, tag: /(beef|veal|bresaola)/ },
  { id: 'altra-carne', nome: 'altra carne', base: 22, tetto: 65, testo: /agnell|cavall|equin|conigli|\bcarn[ei]\b|gelatina(?! vegetale)(?! di frutta)/i, tag: /(^meats$|lamb|rabbit|horse)/ },
  { id: 'pesce', nome: 'pesce', base: 30, tetto: 65, testo: /tonn[oi]|salmon|acciug|\balici|merluzz|sgombr|sardin|\bpesce|nasello|platessa|\btrota|\borata|branzino|pangasio|surimi/i, tag: /(^fishes|tuna|salmon|anchov|sardine|mackerel|^seafood$)/ },
  { id: 'molluschi', nome: 'crostacei o molluschi', base: 35, tetto: 65, testo: /gamber|calamar|cozz[ae]|vongol|seppi[ae]|\bpolpo\b|totan|crostace|mollusch/i, tag: /(shrimp|mollusc|crustacean|squid|mussel)/ },
  { id: 'uova', nome: 'uova', base: 30, tetto: 85, testo: /\buov[oa]\b|albume|tuorl[oi]|ovoprodott/i, tag: /(chicken-eggs|^eggs$)/ },
  { id: 'latte', nome: 'latte', base: 38, tetto: 85, testo: /siero (di|del) latte|latticell|casein|\blatte\b|\bpanna\b|\bburro\b|yogurt|formagg|mozzarella|ricotta|mascarpone|parmigiano|grana padano|pecorino|gorgonzola|provol|emmental|cagliata|lattosio/i, tag: /(^dairies$|^cheeses|^milks$|yogurts$|^butters$)/ },
  { id: 'miele', nome: 'miele', base: 60, tetto: 85, testo: /\bmiele\b|pappa reale/i, tag: /^honeys$/ },
];
const FINTI = /\b(latte|crema|yogurt|bevanda|burro|panna) (vegetale )?(di|a base di) ?(cocco|soia|mandorl\w*|avena|riso|cacao|karit[eé]|arachidi|nocciol\w*)|burro cacao|fagiol\w* (di spagna|burro)|noce di burro|acido lattico|fermenti lattici|senza (lattosio|latte|uova|glutine|burro)|(ad alto contenuto di|delattosat\w*)|privo di lattosio/gi;
const PRINCIPALE = new Set(['salumi', 'carne', 'pesce', 'uova', 'formaggi', 'latticini']);
// Generi vegetali anche quando la lista degli ingredienti manca
const VEGETALE = new Set(['frutta-verdura', 'legumi', 'bevande', 'alcolici', 'sostituti']);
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
  if (cert.some((c) => c.id === 'vegan') || cat.id === 'sostituti' && vegano) trovate = [];
  // "altra carne" è generica: superflua se la specie è nota
  if (trovate.some((s) => ['maiale', 'pollame', 'bovino'].includes(s.id))) trovate = trovate.filter((s) => s.id !== 'altra-carne');

  if (!trovate.length) {
    if (principale) return { punti: null, specie: [], motivi: [['?', 'Non è chiaro da quale animale provenga']] };
    const straniero = p.lingua && p.lingua !== 'it';
    if (straniero && !vegano && ((p.analisi || []).some((a) => /non-vegan|vegan-status-unknown|maybe-vegan/.test(a)) || !p.analisi?.length)) {
      return { punti: null, specie: [], motivi: [['?', 'La lista non è in italiano e non è chiaro se ci siano ingredienti animali']] };
    }
    if (voci.length || vegano || VEGETALE.has(cat.id) || (cat.id === 'cereali' && CEREALI_SEMPLICI.test(p.nome))) {
      return { punti: 100, specie: [], motivi: [['+', voci.length || vegano ? 'Nessun ingrediente di origine animale riconosciuto' : 'Genere vegetale: la lista degli ingredienti però manca']] };
    }
    return { punti: null, specie: [], motivi: [['?', 'Ingredienti non disponibili']] };
  }

  const peggiore = trovate.reduce((a, b) => (b.base < a.base ? b : a));
  let punti = peggiore.base;
  motivi.push([null, `Contiene ${trovate.map((s) => s.nome).join(', ')}: si parte da ${punti}`]);
  const primo = testi.findIndex((t) => trovate.some((s) => s.testo.test(t)));
  let tetto = peggiore.tetto;
  if (voci.length && !principale && primo > 2) { punti += 15; motivi.push(['+', 'Ingrediente animale presente in quantità minore (+15)']); }

  const testoUova = `${p.nome} ${p.ingredienti} ${(p.etichette || []).join(' ')}`;
  let info = false;
  if (trovate.some((s) => s.id === 'uova') && /gabbi/i.test(testoUova) && !/senza gabbi|no gabbi/i.test(testoUova)) {
    punti -= 25; info = true; motivi.push(['-', 'Uova da galline in gabbia (−25)']);
  }
  const conPunti = cert.filter((c) => c.animali).sort((a, b) => b.animali - a.animali);
  conPunti.forEach((c, i) => {
    // la prima certificazione vale per intero, le altre metà: spesso si sovrappongono
    const v = i ? Math.round(c.animali / 2) : c.animali;
    punti += v; info = true; motivi.push(['+', `${c.nome} (+${v})`]);
  });
  const testo = testi.join(' ');
  if (!cert.some((c) => ['aperto', 'bio'].includes(c.id)) && /all.aperto/i.test(testo)) { punti += 18; info = true; motivi.push(['+', 'Etichetta: allevamento all’aperto (+18)']); }
  else if (!cert.some((c) => ['terra', 'aperto', 'bio'].includes(c.id)) && /uov\w* .*a terra|allevate a terra/i.test(testo)) { punti += 8; info = true; motivi.push(['+', 'Uova da galline allevate a terra (+8)']); }
  if (!info) motivi.push(['-', 'Non risultano informazioni su come vivono gli animali']);
  return { punti: limita(punti, 0, tetto), specie: trovate.map((s) => s.id), motivi };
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
  if (animali.punti === 100) pro.push('Senza ingredienti animali');
  for (const c of certificazioni) if (c.tipo === 'certificazione' && c.id !== 'fsc') pro.push(`Certificato ${c.nome}`);
  for (const c of certificazioni) if (c.tipo === 'dichiarazione' && c.animali) pro.push(`${c.nome}, secondo l’etichetta`);
  if (!ambiente.stima && ambiente.punti >= 70) pro.push('Impatto ambientale basso');
  if (voci.length && !segnalati.length) pro.push('Nessun ingrediente segnalato in rosso');
  if (voci.length && !segnalati.length && !gialli) pro.push('Nessun additivo riconosciuto');
  if (p.nova === 1) pro.push('Alimento non lavorato o quasi');
  if (animali.specie.length && !animali.motivi.some(([s, t]) => s === '+' && !/minore/.test(t))) contro.push('Nessuna informazione su come vivono gli animali');
  if (animali.motivi.some(([, t]) => /in gabbia/.test(t))) contro.push('Uova da galline in gabbia');
  if (!ambiente.stima && ambiente.punti < 40) contro.push('Impatto ambientale alto');
  if (ambiente.stima && ambiente.punti != null && ambiente.punti < 40) contro.push('Genere di prodotto con impatto ambientale alto');
  for (const s of segnalati) contro.push(`${s.nome}: ${LIVELLI[s.livello].nome.toLowerCase()}`);
  if (gialli) contro.push(gialli === 1 ? '1 additivo in giallo' : `${gialli} additivi in giallo`);
  if (palma) contro.push('Contiene olio di palma');
  if (p.nova === 4) contro.push('Ultra-processato');
  if (!voci.length) contro.push('Lista ingredienti mancante');

  return { totale, classe: classe(totale), categoria: cat, ambiente, animali, ingredienti, voci, segnalati, additivi: gialli, certificazioni, pro, contro, palma };
}
