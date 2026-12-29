import { FONTI } from './fonti.js';
import { METODI_UOVA } from './allevamento.js';

const S = 'Obbligatorio'; const N = 'Facoltativo'; const T = 'Decreto italiano';
export const NOTA_DECRETI = 'I decreti italiani sull’origine di latte, pasta, riso, pomodoro e salumi valgono fino al 31 dicembre 2026. Al 29 dicembre 2026 non abbiamo trovato una proroga: dal 2027 queste indicazioni potrebbero non essere più obbligatorie. Sono esclusi, tra gli altri, i prodotti DOP e IGP.';

// Guida generale: cosa cercare in etichetta, genere per genere.
export const GUIDA = [
  { id: 'tutti', nome: 'Tutti i prodotti', intro: 'Ogni azienda deve sapere da chi ha comprato e a chi ha venduto. In etichetta ne vedi solo una parte.', righe: [
    ['Lotto', 'La sigla che individua la partita, spesso preceduta da “L”. È quella che serve nei richiami dal mercato.', S],
    ['Bollo ovale', 'Su carne, pesce, latte e prodotti a base di uova. Indica il Paese e il numero dell’ultimo stabilimento che ha lavorato o confezionato. Non dice da dove viene l’animale.', S],
    ['Origine dell’ingrediente primario', 'Se il prodotto si presenta come italiano ma l’ingrediente principale viene da un altro Paese, va scritto.', S],
  ], fonti: [FONTI.tracciabilita, FONTI.stabilimento, FONTI.primario, FONTI.etichette] },
  { id: 'uova', nome: 'Uova', intro: 'Il codice sul guscio dice metodo di allevamento, Paese, comune, provincia e azienda.', righe: [], fonti: [FONTI.uova] },
  { id: 'pesce', nome: 'Pesce e prodotti ittici', intro: 'Queste informazioni servono per il pesce fresco, congelato o affumicato. Per il pesce in scatola e i piatti pronti molte sono facoltative.', righe: [
    ['Metodo di produzione', '“Pescato” vuol dire in mare. “Pescato in acque dolci” vuol dire in laghi o fiumi. “Allevato” vuol dire da acquacoltura.', S],
    ['Zona', 'In mare è la zona FAO: per esempio 37 è il Mediterraneo e 27 l’Atlantico nord-orientale. In acque dolci sono il lago o il fiume e il Paese. Per l’allevato è il Paese di allevamento.', S],
    ['Specie', 'Nome commerciale e nome scientifico, per esempio sgombro, Scomber scombrus.', S],
    ['Attrezzo di pesca', 'Reti a strascico, reti da posta, ami e palangari, nasse. Incide molto su fondali e catture accidentali.', S],
    ['Certificazioni', 'MSC per la pesca, ASC per l’allevamento.', N],
  ], fonti: [FONTI.pesce, FONTI.guidaPesce] },
  { id: 'carni', nome: 'Carni e salumi', intro: 'Le regole cambiano per specie. Il bovino è il più tracciato.', righe: [
    ['Bovino', 'Paese di nascita, allevamento, macellazione e sezionamento, con il numero del macello e un codice che risale all’animale o al gruppo.', S],
    ['Suino, pollame, ovino e caprino', '“Allevato in” e “macellato in”. “Origine: Italia” si può scrivere solo se l’animale è nato, allevato e macellato in Italia. Vale per la carne fresca o congelata.', S],
    ['Salumi di maiale', 'Paese di nascita, di allevamento e di macellazione del suino.', T],
    ['Sistema di allevamento', 'Per il pollame i termini ammessi sono “estensivo al coperto”, “all’aperto”, “rurale all’aperto” e “rurale in libertà”. Per le altre carni cerca il biologico o la certificazione SQNBA.', N],
    ['Alimentazione', 'Per il pollame “alimentato con il … % di cereali” richiede almeno il 65% di cereali. Il biologico garantisce mangime biologico.', N],
  ], fonti: [FONTI.guidaBovini, FONTI.carni, FONTI.pollame, FONTI.diciture, FONTI.sqnba] },
  { id: 'latte', nome: 'Latte e formaggi', intro: 'Conta dove è stato munto l’animale e dove il latte è stato lavorato. Possono essere Paesi diversi.', righe: [
    ['Paese di mungitura', 'Dove è stato munto il latte.', T],
    ['Paese di condizionamento o trasformazione', 'Dove il latte è stato confezionato o è diventato formaggio. Se coincide con la mungitura basta “Origine del latte”.', T],
    ['Prodotto di montagna', 'Animali allevati in zone di montagna. Anche la trasformazione avviene lì, con alcune deroghe. Ha un logo dedicato.', N],
    ['DOP, IGP e STG', 'Nella DOP tutte le fasi avvengono nella zona indicata. Nell’IGP almeno una. La STG tutela la ricetta, non il luogo.', N],
    ['Latte fieno', 'Gli animali mangiano erba, fieno e cereali, senza insilati.', N],
  ], fonti: [FONTI.origineItalia, FONTI.diciture, FONTI.montagna, FONTI.origine, FONTI.fieno] },
  { id: 'farine', nome: 'Farine, pasta e riso', intro: 'Sulla pasta secca l’origine del grano va indicata. Per la farina non c’è un obbligo specifico, quindi spesso manca.', righe: [
    ['Farina', 'L’origine del grano è una scelta del produttore, salvo quando il prodotto si presenta come italiano e il grano non lo è.', N],
    ['Pasta secca di grano duro', 'Paese di coltivazione del grano e Paese di molitura, cioè dove è stato macinato.', T],
    ['Riso', 'Paese di coltivazione, di lavorazione e di confezionamento.', T],
  ], fonti: [FONTI.primario, FONTI.diciture, FONTI.origineItalia] },
  { id: 'confetture', nome: 'Marmellate e confetture', intro: 'La marmellata è di agrumi, la confettura di altra frutta. Dal 14 giugno 2026 la frutta minima è aumentata, ma puoi trovare ancora vasetti prodotti prima.', righe: [
    ['Quantità di frutta', 'Cerca “frutta utilizzata: … g per 100 g”. Il minimo è 45 g per la confettura e 50 g per la confettura extra. Prima erano 35 e 45.', S],
    ['Zuccheri aggiunti', 'Zucchero, sciroppi o succhi concentrati nella lista degli ingredienti. “Senza zuccheri aggiunti” esclude anche altri alimenti usati per dolcificare. Restano gli zuccheri della frutta.', S],
    ['Origine della frutta', 'Non è obbligatoria, salvo quando l’etichetta suggerisce un’origine diversa da quella reale.', N],
  ], fonti: [FONTI.confetture, FONTI.confettureIt, FONTI.senzaZuccheri, FONTI.primario] },
];

/* ---------- cosa risulta per il singolo prodotto ---------- */
const PAESI = { italy: 'Italia', 'european-union': 'Unione europea', 'european-union-and-non-european-union': 'UE e non UE', 'non-european-union': 'non UE', france: 'Francia', germany: 'Germania', spain: 'Spagna', 'united-states': 'Stati Uniti', greece: 'Grecia', norway: 'Norvegia', india: 'India', austria: 'Austria', peru: 'Perù', turkey: 'Turchia', netherlands: 'Paesi Bassi', ecuador: 'Ecuador', belgium: 'Belgio', brazil: 'Brasile', thailand: 'Thailandia', argentina: 'Argentina', chile: 'Cile', 'united-kingdom': 'Regno Unito', poland: 'Polonia', sicily: 'Sicilia', china: 'Cina', vietnam: 'Vietnam', canada: 'Canada', romania: 'Romania', morocco: 'Marocco', 'south-africa': 'Sudafrica', 'dominican-republic': 'Repubblica Dominicana', hungary: 'Ungheria', europe: 'Europa', tunisia: 'Tunisia', egypt: 'Egitto', albania: 'Albania', scotland: 'Scozia', ireland: 'Irlanda', switzerland: 'Svizzera', portugal: 'Portogallo', denmark: 'Danimarca', 'pacific-ocean': 'Oceano Pacifico', 'atlantic-ocean': 'Oceano Atlantico', 'indian-ocean': 'Oceano Indiano', 'northeast-pacific-ocean': 'Pacifico nord-orientale', 'west-central-pacific-ocean': 'Pacifico centro-occidentale', 'northeast-atlantic-ocean': 'Atlantico nord-orientale', 'mediterranean-sea': 'Mediterraneo', 'mediterranean-and-black-sea': 'Mediterraneo e Mar Nero' };
const bello = (t) => { const s = String(t).replace(/^[a-z]{2}:/, ''); return PAESI[s.toLowerCase()] || s.replace(/-/g, ' '); };
const LUOGO = '(italia|francia|germania|austria|spagna|polonia|grecia|romania|ungheria|olanda|paesi bassi|belgio|danimarca|irlanda|slovenia|canada|australia|stati uniti|usa|norvegia|scozia|cile|ecuador|vietnam|turchia|marocco|(?:altri )?paesi (?:dell.)?ue(?: e non ue)?|ue e non ue|non ue|ue\\b|unione europea)';
const dopo = (testo, chiave) => new RegExp(`(?:${chiave})[^.;]{0,35}?${LUOGO}`, 'i').exec(testo)?.[1]?.toLowerCase().replace(/\bue\b/g, 'UE').replace(/^./, (x) => x.toUpperCase()).replace('Usa', 'Stati Uniti') || null;

export const eConfettura = (p) => (p.categorie || []).some((c) => /(^|:|-)(jams|marmalades|fruit-jams)/.test(c)) || /confettur|marmellat/i.test(p.nome || '');

/** Righe [voce, valore | null]. null = non risulta dai dati, non "manca in etichetta". */
export function tracciaProdotto(p, v) {
  const t = `${p.nome}. ${p.ingredienti}`.replace(/_/g, '');
  const tag = `${(p.etichette || []).join(' ')} ${(p.categorie || []).join(' ')}`;
  const origini = [...new Set((p.origini || []).filter((o) => !/unspecified|unknown/.test(o)).map(bello))].slice(0, 5).join(', ') || null;
  const a = v.animali.allevamento;
  const nomi = v.certificazioni.filter((c) => c.tipo === 'certificazione' && !['fsc', 'vegan'].includes(c.id)).map((c) => c.nome).join(', ') || null;
  const montagna = /(prodotto|latte) di montagna/i.test(t) || /montagna|mountain-product/i.test(tag) ? 'Sì, secondo l’etichetta' : null;
  const metodo = { aperto: 'All’aperto', chiuso: 'Al chiuso', gabbia: 'In gabbia' }[a?.luogo] || null;
  const mangime = a?.bio ? 'Biologico' : /alimentat\w+ con ([^.;,]{4,60})/i.exec(t)?.[0] || (/no-gmo|fed-without-gmos/.test(tag) ? 'Senza OGM' : null);
  const g = v.categoria.id;
  if (g === 'uova') return { guida: 'uova', righe: [['Metodo di allevamento', a?.codice != null ? `Codice ${a.codice}, ${METODI_UOVA[a.codice].nome.toLowerCase()}` : null], ['Paese', origini], ['Certificazioni', nomi]] };
  if (g === 'pesce') {
    const dolce = /acque? dolc[ei]/i.test(t);
    const zona = /\bFAO\b[^.;)]{0,40}/i.exec(t)?.[0].trim() || /((oceano )?(atlantico|pacifico)( (nord|sud|centro)[- ]?(orientale|occidentale)?)?|mar mediterraneo|mediterraneo|oceano indiano)/i.exec(t)?.[0].replace(/^./, (x) => x.toUpperCase()) || null;
    return { guida: 'pesce', righe: [['Pescato o allevato', a?.luogo === 'allevato' ? 'Allevato' : a?.luogo === 'mare' ? (dolce ? 'Pescato in acque dolci' : 'Pescato') : null], ['Zona o Paese', zona || origini],
      ['Attrezzo di pesca', /\b(reti [a-z]+( [a-z]+)?|ami e palangari|palangari|lenze e canne|canna|sciabiche|nasse)\b/i.exec(t)?.[0] || null], ['Certificazioni', nomi]] };
  }
  if (g === 'carne' || g === 'salumi') return { guida: 'carni', righe: [['Nato in', dopo(t, 'nat[oaie]\\b|nascita')], ['Allevato in', dopo(t, 'allevat\\w+|paese di allevamento')], ['Macellato in', dopo(t, 'macellat\\w+|macellazione')], ['Origine della carne', dopo(t, 'origine') || origini], ['Sistema di allevamento', metodo], ['Alimentazione degli animali', mangime], ['Certificazioni', nomi]] };
  if (g === 'latticini' || g === 'formaggi') return { guida: 'latte', righe: [['Paese di mungitura', dopo(t, 'mungitura|origine del latte|latte munto')], ['Paese di trasformazione', dopo(t, 'trasformazione|condizionamento')], ['Origine degli ingredienti', origini], ['Prodotto di montagna', montagna], ['Sistema di allevamento', metodo], ['Alimentazione degli animali', mangime], ['Certificazioni', nomi]] };
  if (eConfettura(p)) {
    const frutta = /frutta (?:utilizzata|usata)?[^\d]{0,12}(\d{2,3}(?:[.,]\d+)?) ?(?:g|%)/i.exec(t)?.[1];
    return { guida: 'confetture', righe: [['Frutta utilizzata', frutta ? `${frutta} g per 100 g` : null], ['Tipo', /extra/i.test(p.nome) || /extra-jams/.test(tag) ? 'Extra' : null], ['Zuccheri aggiunti', v.zuccheri.presenti == null ? null : v.zuccheri.presenti ? v.zuccheri.voci.map((x) => x.testo).slice(0, 3).join(', ') : 'Nessuno riconosciuto'], ['Origine degli ingredienti', origini], ['Certificazioni', nomi]] };
  }
  if (g === 'cereali') return { guida: 'farine', righe: [['Paese di coltivazione', dopo(t, 'coltivazione|coltivat\\w+|origine del (?:grano|riso)')], ['Paese di molitura', dopo(t, 'molitura')], ['Origine degli ingredienti', origini], ['Certificazioni', nomi]] };
  return { guida: 'tutti', righe: [['Origine degli ingredienti', origini || dopo(t, 'origine')], ['Certificazioni', nomi]] };
}
