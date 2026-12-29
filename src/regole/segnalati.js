// Ingredienti segnalati in ROSSO.
// livello 'iarc1' | 'iarc2a' | 'iarc2b': classificazione dell'Agenzia
//   internazionale per la ricerca sul cancro (OMS). Dice quanto è solida la
//   prova che una sostanza POSSA causare il cancro, non quanto rischio c'è
//   alla dose presente nel prodotto.
// livello 'studi': nessuna classificazione IARC, ma studi osservazionali o un
//   parere di un'autorità segnalano un possibile legame.
// Per aggiungere una voce serve sempre almeno una fonte.
const F = {
  vol94: ['IARC, Monografia 94 (2010)', 'https://publications.iarc.who.int/112'],
  vol114: ['IARC, Monografia 114 (2018)', 'https://publications.iarc.who.int/564'],
  vol134: ['IARC, Monografia 134 (2024)', 'https://publications.iarc.who.int/627'],
  iarc: ['IARC, elenco delle classificazioni', 'https://monographs.iarc.who.int/list-of-classifications'],
  emul: ['Sellem e altri, PLOS Medicine 2024', 'https://doi.org/10.1371/journal.pmed.1004338'],
  cons: ['NutriNet-Santé, BMJ 2026', 'https://www.eurekalert.org/news-releases/1111472'],
  fumo: ['Commissione europea, aprile 2024', 'https://ec.europa.eu/newsroom/sante/items/827828/en'],
  e171: ['Regolamento (UE) 2022/63', 'https://eur-lex.europa.eu/eli/reg/2022/63/oj'],
};

export const LIVELLI = {
  iarc1: { breve: 'IARC 1', nome: 'Cancerogeno per l’uomo', peso: 40, spiega: 'Le prove che possa causare il cancro nell’uomo sono sufficienti.' },
  iarc2a: { breve: 'IARC 2A', nome: 'Probabile cancerogeno', peso: 30, spiega: 'Prove limitate nell’uomo, più forti negli animali o sui meccanismi.' },
  iarc2b: { breve: 'IARC 2B', nome: 'Possibile cancerogeno', peso: 20, spiega: 'Prove limitate: il legame è possibile ma non dimostrato.' },
  studi: { breve: 'Studi in corso', nome: 'Sospetto, non classificato', peso: 10, spiega: 'Non classificato come cancerogeno. Uno o più studi, o un’autorità, indicano un possibile legame da confermare.' },
};

const OSS = 'Lo studio è osservazionale: mostra un’associazione, non prova la causa, e va confermato.';

export const SEGNALATI = [
  { id: 'nitriti', nome: 'Nitriti (E249, E250)', livello: 'iarc2a', additivi: ['e249', 'e250'], testo: /\bnitrit[oi]\b|\bE ?-?(249|250)\b/i,
    perche: 'Conservano i salumi e ne fissano il colore rosa. Nell’organismo, e con la cottura ad alta temperatura, possono formare nitrosammine. Per la IARC il nitrito ingerito in queste condizioni è probabilmente cancerogeno.', fonti: [F.vol94, F.cons] },
  { id: 'nitrati', nome: 'Nitrati (E251, E252)', livello: 'iarc2a', additivi: ['e251', 'e252'], testo: /\bnitrat[oi]\b|\bsalnitro\b|\bE ?-?(251|252)\b/i,
    perche: 'Conservanti usati nei salumi stagionati. Si trasformano in parte in nitriti e poi in nitrosammine. La valutazione della IARC riguarda proprio queste condizioni.', fonti: [F.vol94, F.cons] },
  { id: 'bha', nome: 'BHA (E320)', livello: 'iarc2b', additivi: ['e320'], testo: /butilidrossianisolo|\bBHA\b|\bE ?-?320\b/i,
    perche: 'Antiossidante sintetico per i grassi. La classificazione si basa su tumori osservati negli animali. L’EFSA lo considera non genotossico e lo ammette entro una dose giornaliera.', fonti: [F.iarc] },
  { id: 'aspartame', nome: 'Aspartame (E951, E962)', livello: 'iarc2b', additivi: ['e951', 'e962'], testo: /\baspartame\b|\bE ?-?(951|962)\b/i,
    perche: 'Dolcificante. La IARC lo ha classificato nel 2023 per prove limitate su un tumore del fegato. Nello stesso anno il comitato FAO/OMS ha lasciato invariata la dose giornaliera accettabile.', fonti: [F.vol134] },
  { id: 'caramello', nome: 'Caramello ammoniacale (E150c, E150d)', livello: 'iarc2b', additivi: ['e150c', 'e150d'], testo: /\bE ?-?150 ?[cd]\b|caramello (solfito[- ])?ammoniacale/i,
    perche: 'La produzione di questo colorante lascia tracce di 4-metilimidazolo (4-MEI). È il 4-MEI, non il colorante, a essere classificato 2B dalla IARC. Il caramello semplice (E150a) non è interessato.', fonti: [F.iarc] },
  { id: 'titanio', nome: 'Biossido di titanio (E171)', livello: 'iarc2b', additivi: ['e171'], testo: /biossido di titanio|\bE ?-?171\b/i,
    perche: 'Colorante bianco, vietato negli alimenti nell’Unione europea dal 2022 perché non si può escludere che danneggi il DNA. La classificazione IARC riguarda la polvere inalata. Se compare, la scheda è probabilmente vecchia.', fonti: [F.e171, F.iarc] },
  { id: 'mono-digliceridi', nome: 'Mono- e digliceridi degli acidi grassi (E471)', livello: 'studi', additivi: ['e471'], testo: /mono ?-? ?e? ?-? ?digliceridi degli acidi grassi(?! esterificati)|\bE ?-?471\b/i,
    perche: `Emulsionante. In 92.000 adulti francesi un consumo più alto era associato a più tumori in generale, al seno e alla prostata. ${OSS}`, fonti: [F.emul] },
  { id: 'carragenina', nome: 'Carragenina (E407, E407a)', livello: 'studi', additivi: ['e407', 'e407a'], testo: /carrag[eh]+[ei]?n(ina|ani|ano|an|e)?\b|alghe eucheuma|\bE ?-?407a?\b/i,
    perche: `Addensante ricavato da alghe. Nello stesso studio francese un consumo più alto era associato a più tumori al seno. ${OSS}`, fonti: [F.emul] },
  { id: 'sorbato', nome: 'Sorbato di potassio (E202)', livello: 'studi', additivi: ['e202'], testo: /sorbato di potassio|potassio sorbato|\bE ?-?202\b/i,
    perche: `Conservante contro muffe e lieviti. In 105.000 persone un consumo più alto era associato a un rischio di tumore maggiore del 14%. ${OSS}`, fonti: [F.cons] },
  { id: 'metabisolfito', nome: 'Metabisolfito di potassio (E224)', livello: 'studi', additivi: ['e224'], testo: /metabisolfito di potassio|potassio metabisolfito|\bE ?-?224\b/i,
    perche: `Conservante della famiglia dei solfiti. Un consumo più alto era associato a un rischio di tumore maggiore dell’11%. ${OSS} I solfiti sono anche un allergene.`, fonti: [F.cons] },
  { id: 'affumicatura', nome: 'Aroma di affumicatura', livello: 'studi', additivi: [], testo: /arom[ai] (di|per) (affumicatura|fumo)|aromatizzant[ei] di affumicatura/i,
    perche: 'Per tutti gli otto aromi di affumicatura esaminati l’EFSA non ha potuto escludere danni al DNA. L’Unione europea non ne ha rinnovato l’autorizzazione e li sta ritirando gradualmente.', fonti: [F.fumo] },
];

export const CARNE_LAVORATA = { id: 'carne-lavorata', nome: 'Carne lavorata', livello: 'iarc1',
  perche: 'Salumi, würstel e carni conservate sono nel gruppo 1 per il tumore del colon-retto. Il gruppo indica che la prova è solida, non che il pericolo sia pari a quello del fumo.', fonti: [F.vol114] };
export const CARNE_ROSSA = { id: 'carne-rossa', nome: 'Carne rossa', livello: 'iarc2a',
  perche: 'Manzo, vitello, maiale, agnello e cavallo sono nel gruppo 2A, soprattutto per il tumore del colon-retto. Conta la quantità consumata.', fonti: [F.vol114] };
export const ALCOL = { id: 'alcol', nome: 'Alcol', livello: 'iarc1',
  perche: 'Le bevande alcoliche sono nel gruppo 1 e causano diversi tipi di tumore. Il rischio cresce con la quantità.', fonti: [F.iarc] };
