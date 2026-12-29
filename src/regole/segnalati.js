import { FONTI } from './fonti.js';

// Ingredienti segnalati in ROSSO.
// livello 'iarc1' | 'iarc2a' | 'iarc2b': classificazione dell'Agenzia
//   internazionale per la ricerca sul cancro (OMS). Dice quanto è solida la
//   prova che una sostanza POSSA causare il cancro, non quanto rischio c'è
//   alla dose presente nel prodotto.
// livello 'studi': nessuna classificazione IARC, ma studi osservazionali o un
//   parere di un'autorità segnalano un possibile legame.
// Per aggiungere una voce serve sempre almeno una fonte.
export const LIVELLI = {
  iarc1: { breve: 'IARC 1', nome: 'Cancerogeno per l’uomo', peso: 40, spiega: 'Le prove che possa causare il cancro nell’uomo sono sufficienti.' },
  iarc2a: { breve: 'IARC 2A', nome: 'Probabile cancerogeno', peso: 30, spiega: 'Prove limitate nell’uomo, più forti negli animali o sui meccanismi.' },
  iarc2b: { breve: 'IARC 2B', nome: 'Possibile cancerogeno', peso: 20, spiega: 'Prove limitate: il legame è possibile ma non dimostrato.' },
  studi: { breve: 'Studi in corso', nome: 'Sospetto, non classificato', peso: 10, spiega: 'Non classificato come cancerogeno. Uno o più studi, o un’autorità, indicano un possibile legame da confermare.' },
};

const OSS = 'Lo studio è osservazionale: mostra un’associazione, non prova la causa, e va confermato.';

export const SEGNALATI = [
  { id: 'nitriti', nome: 'Nitriti (E249, E250)', livello: 'iarc2a', additivi: ['e249', 'e250'], testo: /\bnitrit[oi]\b|\bE ?-?(249|250)\b/i,
    perche: 'Conservano i salumi e ne fissano il colore rosa. Nell’organismo, e con la cottura ad alta temperatura, possono formare nitrosammine. Per la IARC il nitrito ingerito in queste condizioni è probabilmente cancerogeno.', fonti: [FONTI.iarc94, FONTI.conservanti] },
  { id: 'nitrati', nome: 'Nitrati (E251, E252)', livello: 'iarc2a', additivi: ['e251', 'e252'], testo: /\bnitrat[oi]\b|\bsalnitro\b|\bE ?-?(251|252)\b/i,
    perche: 'Conservanti usati nei salumi stagionati. Si trasformano in parte in nitriti e poi in nitrosammine. La valutazione della IARC riguarda proprio queste condizioni.', fonti: [FONTI.iarc94, FONTI.conservanti] },
  { id: 'bha', nome: 'BHA (E320)', livello: 'iarc2b', additivi: ['e320'], testo: /butilidrossianisolo|\bBHA\b|\bE ?-?320\b/i,
    perche: 'Antiossidante sintetico per i grassi. La classificazione si basa su tumori osservati negli animali. L’EFSA lo considera non genotossico e lo ammette entro una dose giornaliera.', fonti: [FONTI.iarc] },
  { id: 'aspartame', nome: 'Aspartame (E951, E962)', livello: 'iarc2b', additivi: ['e951', 'e962'], testo: /\baspartame\b|\bE ?-?(951|962)\b/i,
    perche: 'Dolcificante. La IARC lo ha classificato nel 2023 per prove limitate su un tumore del fegato. Nello stesso anno il comitato FAO/OMS ha lasciato invariata la dose giornaliera accettabile.', fonti: [FONTI.iarc134] },
  { id: 'caramello', nome: 'Caramello ammoniacale (E150c, E150d)', livello: 'iarc2b', additivi: ['e150c', 'e150d'], testo: /\bE ?-?150 ?[cd]\b|caramello (solfito[- ])?ammoniacale/i,
    perche: 'La produzione di questo colorante lascia tracce di 4-metilimidazolo (4-MEI). È il 4-MEI, non il colorante, a essere classificato 2B dalla IARC. Il caramello semplice (E150a) non è interessato.', fonti: [FONTI.iarc] },
  { id: 'titanio', nome: 'Biossido di titanio (E171)', livello: 'iarc2b', additivi: ['e171'], testo: /biossido di titanio|\bE ?-?171\b/i,
    perche: 'Colorante bianco, vietato negli alimenti nell’Unione europea dal 2022 perché non si può escludere che danneggi il DNA. La classificazione IARC riguarda la polvere inalata. Se compare, la scheda è probabilmente vecchia.', fonti: [FONTI.titanio, FONTI.iarc] },
  { id: 'mono-digliceridi', nome: 'Mono- e digliceridi degli acidi grassi (E471)', livello: 'studi', additivi: ['e471'], testo: /mono ?-? ?e? ?-? ?digliceridi degli acidi grassi(?! esterificati)|\bE ?-?471\b/i,
    perche: `Emulsionante. In 92.000 adulti francesi un consumo più alto era associato a più tumori in generale, al seno e alla prostata. ${OSS}`, fonti: [FONTI.emulsionanti] },
  { id: 'carragenina', nome: 'Carragenina (E407, E407a)', livello: 'studi', additivi: ['e407', 'e407a'], testo: /carrag[eh]+[ei]?n(ina|ani|ano|an|e)?\b|alghe eucheuma|\bE ?-?407a?\b/i,
    perche: `Addensante ricavato da alghe. Nello stesso studio francese un consumo più alto era associato a più tumori al seno. ${OSS}`, fonti: [FONTI.emulsionanti] },
  { id: 'sorbato', nome: 'Sorbato di potassio (E202)', livello: 'studi', additivi: ['e202'], testo: /sorbato di potassio|potassio sorbato|\bE ?-?202\b/i,
    perche: `Conservante contro muffe e lieviti. In 105.000 persone un consumo più alto era associato a un rischio di tumore maggiore del 14%. ${OSS}`, fonti: [FONTI.conservanti] },
  { id: 'metabisolfito', nome: 'Metabisolfito di potassio (E224)', livello: 'studi', additivi: ['e224'], testo: /metabisolfito di potassio|potassio metabisolfito|\bE ?-?224\b/i,
    perche: `Conservante della famiglia dei solfiti. Un consumo più alto era associato a un rischio di tumore maggiore dell’11%. ${OSS} I solfiti sono anche un allergene.`, fonti: [FONTI.conservanti] },
  { id: 'acido-sorbico', nome: 'Acido sorbico (E200)', livello: 'studi', additivi: ['e200'], testo: /acido sorbico|\bE ?-?200\b/i,
    perche: `Conservante contro muffe e lieviti, della stessa famiglia del sorbato di potassio. I sorbati, presi insieme, erano associati a un rischio di tumore maggiore del 14%. ${OSS}`, fonti: [FONTI.conservanti] },
  { id: 'solfiti', nome: 'Solfiti (E220-E223, E226-E228)', livello: 'studi', additivi: ['e220', 'e221', 'e222', 'e223', 'e226', 'e227', 'e228'], testo: /(?<!contiene )anidride solforosa|biossido di zolfo|solfito (acido )?di (sodio|calcio|potassio)|sodio (meta)?bisolfito|^solfiti$|\bE ?-?22[0-36-8]\b/i,
    perche: `Conservanti e antiossidanti. Presi insieme, erano associati a un rischio di tumore maggiore del 12%. ${OSS} Sono anche un allergene.`, fonti: [FONTI.conservanti] },
  { id: 'acetati', nome: 'Acido acetico e acetati (E260-E263)', livello: 'studi', additivi: ['e260', 'e261', 'e262', 'e263'], testo: /acido acetico|\b(di)?acetat[oi] di (sodio|potassio|calcio)|sodio (di)?acetato|\bE ?-?26[0-3]\b/i,
    perche: `Regolano l’acidità e conservano. Gli acetati usati come additivi erano associati a un rischio di tumore maggiore del 15%, l’acido acetico del 12%. ${OSS} L’aceto usato come ingrediente non è segnalato.`, fonti: [FONTI.conservanti] },
  { id: 'eritorbati', nome: 'Acido eritorbico ed eritorbato (E315, E316)', livello: 'studi', additivi: ['e315', 'e316'], testo: /eritorb|isoascorb|\bE ?-?31[56]\b/i,
    perche: `Antiossidanti usati soprattutto nei salumi. Un consumo più alto era associato a più tumori. ${OSS}`, fonti: [FONTI.conservanti] },
  { id: 'caramello-semplice', nome: 'Caramello semplice (E150a)', livello: 'studi', additivi: ['e150a'], testo: /\bE ?-?150 ?a\b|caramello semplice/i,
    perche: `Colorante bruno fatto di zuccheri scaldati. Un consumo più alto era associato a un rischio di tumore maggiore del 15%. ${OSS}`, fonti: [FONTI.coloranti] },
  { id: 'beta-carotene', nome: 'Beta-carotene e caroteni (E160a)', livello: 'studi', additivi: ['e160a'], testo: /\bE ?-?160 ?a\b|^(?!.*vitamina a\b).*((beta|β) ?-? ?carotene|\bcaroten[ei]\b)/i,
    perche: `Colorante arancione. Come additivo, un consumo più alto era associato a un rischio di tumore maggiore del 16%, e del 41% per il seno. ${OSS} Non riguarda le carote e gli altri vegetali.`, fonti: [FONTI.coloranti] },
  { id: 'talco', nome: 'Talco (E553b)', livello: 'iarc2a', additivi: ['e553b'], testo: /\btalco\b|\bE ?-?553 ?b\b/i,
    perche: 'Antiagglomerante minerale. Nel 2024 la IARC lo ha classificato come probabile cancerogeno. Le prove riguardano soprattutto le polveri per il corpo, non il cibo.', fonti: [FONTI.talco] },
  { id: 'affumicatura', nome: 'Aroma di affumicatura', livello: 'studi', additivi: [], testo: /arom[ai] (di|per) (affumicatura|fumo)|aromatizzant[ei] di affumicatura/i,
    perche: 'Per tutti gli otto aromi di affumicatura esaminati l’EFSA non ha potuto escludere danni al DNA. L’Unione europea non ne ha rinnovato l’autorizzazione e li sta ritirando gradualmente.', fonti: [FONTI.affumicatura] },
];

export const CARNE_LAVORATA = { id: 'carne-lavorata', nome: 'Carne lavorata', livello: 'iarc1',
  perche: 'Salumi, würstel e carni conservate sono nel gruppo 1 per il tumore del colon-retto. Il gruppo indica che la prova è solida, non che il pericolo sia pari a quello del fumo.', fonti: [FONTI.iarc114] };
export const CARNE_ROSSA = { id: 'carne-rossa', nome: 'Carne rossa', livello: 'iarc2a',
  perche: 'Manzo, vitello, maiale, agnello e cavallo sono nel gruppo 2A, soprattutto per il tumore del colon-retto. Conta la quantità consumata.', fonti: [FONTI.iarc114] };
export const ALCOL = { id: 'alcol', nome: 'Alcol', livello: 'iarc1',
  perche: 'Le bevande alcoliche sono nel gruppo 1 e causano diversi tipi di tumore. Il rischio cresce con la quantità.', fonti: [FONTI.iarc] };
