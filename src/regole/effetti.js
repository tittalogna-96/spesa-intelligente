import { FONTI } from './fonti.js';

// Effetti possibili sul corpo umano. Ogni voce dice chi lo afferma e quanto è solida:
//   legge   = avvertenza obbligatoria in etichetta o regola europea
//   ente    = parere di EFSA, OMS o IARC
//   studio  = studio su grandi gruppi di persone: mostra un'associazione, non prova la causa
//   prova   = esperimento controllato su volontari
export const PROVE = { legge: 'Regola europea', ente: 'Autorità sanitaria', studio: 'Studio osservazionale', prova: 'Esperimento su volontari' };
export const TIPI = { tumori: 'Tumori', diabete: 'Diabete', cuore: 'Cuore e pressione', intestino: 'Intestino e digestione', allergie: 'Allergie e intolleranze', bambini: 'Bambini', reni: 'Reni', altro: 'Altri effetti', dose: 'Dose giornaliera', norma: 'Fuori dall’elenco europeo' };
const e = (tipo, prova, testo, ...fonti) => ({ tipo, prova, testo, fonti });

const TUM = (testo, f = FONTI.conservanti) => e('tumori', 'studio', testo, f);
const DIA = (f, testo = 'Chi ne consumava di più aveva più spesso il diabete di tipo 2.') => e('diabete', 'studio', testo, f);
const dolci = 'Usato a lungo può essere legato a diabete, malattie del cuore e mortalità, secondo la revisione dell’OMS. L’OMS sconsiglia i dolcificanti per controllare il peso.';

export const EFFETTI = {
  // coloranti
  bambini: e('bambini', 'legge', 'In etichetta è obbligatoria la frase “può influire negativamente sull’attività e l’attenzione dei bambini”.', FONTI.additivi),
  tartrazina: e('allergie', 'ente', 'In poche persone sensibili può causare reazioni di intolleranza.', FONTI.tartrazina),
  carminio: e('allergie', 'ente', 'In poche persone può causare reazioni allergiche, anche gravi, per i residui di proteine dell’insetto.', FONTI.carminio),
  dia100: DIA(FONTI.coloranti, 'Rischio di diabete di tipo 2 più alto del 49% in chi ne consumava di più.'),
  dia150a: DIA(FONTI.coloranti, 'Rischio di diabete di tipo 2 più alto del 46% in chi ne consumava di più.'),
  dia160a: DIA(FONTI.coloranti, 'Rischio di diabete di tipo 2 più alto del 44% in chi ne consumava di più. Riguarda l’additivo, non le carote.'),
  dia160: DIA(FONTI.coloranti, 'I coloranti E160, presi insieme, erano associati a un rischio di diabete di tipo 2 più alto del 39%.'),
  dia163: DIA(FONTI.coloranti, 'Rischio di diabete di tipo 2 più alto del 40% in chi ne consumava di più. Riguarda l’additivo, non la frutta.'),
  caramello: DIA(FONTI.coloranti, 'I coloranti caramello, presi insieme, erano associati a un rischio di diabete di tipo 2 più alto del 43%.'),
  tum150a: TUM('Rischio di tumore più alto del 15% in chi ne consumava di più.', FONTI.coloranti),
  tum160a: TUM('Rischio di tumore più alto del 16%, e del 41% per il seno, in chi ne consumava di più. Riguarda l’additivo, non le carote.', FONTI.coloranti),
  mei: e('tumori', 'ente', 'La produzione lascia tracce di 4-metilimidazolo, che la IARC classifica come possibile cancerogeno (gruppo 2B). Riguarda questa sostanza, non il colorante in sé.', FONTI.iarc),
  titanio: e('norma', 'legge', 'Vietato negli alimenti dal 2022: non si può escludere che danneggi il DNA.', FONTI.titanio),
  // conservanti
  tum202: TUM('Rischio di tumore più alto del 14%, e del 26% per il seno, in chi ne consumava di più.'),
  tumsorbati: TUM('I sorbati, presi insieme, erano associati a un rischio di tumore più alto del 14%.'),
  iper202: e('cuore', 'studio', 'Rischio di pressione alta maggiore del 39% in chi ne consumava di più.', FONTI.coloranti),
  diacons: DIA(FONTI.diabeteConservanti),
  solfall: e('allergie', 'legge', 'Va dichiarato tra gli allergeni sopra 10 mg per kg: in persone sensibili può scatenare reazioni, soprattutto in chi soffre d’asma.', FONTI.etichette),
  solfefsa: e('altro', 'ente', 'Per chi ne consuma molto l’EFSA segnala un possibile rischio per il sistema nervoso, in base a studi su animali. I dati sono incompleti.', FONTI.solfiti),
  tumsolf: TUM('I solfiti, presi insieme, erano associati a un rischio di tumore più alto del 12%.'),
  tum224: TUM('Chi ne consumava di più aveva un rischio di tumore più alto.'),
  tumnitriti: e('tumori', 'ente', 'Nel corpo può formare nitrosammine. La IARC lo considera probabilmente cancerogeno in queste condizioni.', FONTI.iarc94),
  tum250: e('tumori', 'ente', 'Nel corpo può formare nitrosammine. La IARC lo considera probabilmente cancerogeno in queste condizioni. In uno studio francese era associato a più tumori alla prostata (+32%).', FONTI.iarc94, FONTI.conservanti),
  tum252: e('tumori', 'ente', 'Si trasforma in parte in nitriti, che possono formare nitrosammine. In uno studio francese era associato a più tumori (+13%), soprattutto al seno (+22%).', FONTI.iarc94, FONTI.conservanti),
  tum260: TUM('Come additivo, era associato a un rischio di tumore più alto del 12%.'),
  tumacetati: TUM('Gli acetati, presi insieme, erano associati a un rischio di tumore più alto del 15%, e del 25% per il seno.'),
  uovo: e('allergie', 'legge', 'Viene dall’uovo: chi è allergico deve evitarlo. Va dichiarato in etichetta.', FONTI.etichette),
  // antiossidanti e acidi
  cuore300: e('cuore', 'studio', 'Come additivo, era associato a un rischio di malattie del cuore più alto del 15%. Non riguarda la vitamina C di frutta e verdura.', FONTI.coloranti),
  dia301: DIA(FONTI.diabeteConservanti), dia307: DIA(FONTI.diabeteConservanti), dia316: DIA(FONTI.diabeteConservanti), dia338: DIA(FONTI.diabeteConservanti), dia392: DIA(FONTI.diabeteConservanti),
  dia330: DIA(FONTI.diabeteConservanti, 'Come additivo, chi ne consumava di più aveva più spesso il diabete di tipo 2. Non riguarda gli agrumi.'),
  iper330: e('cuore', 'studio', 'Come additivo, era associato a un rischio di pressione alta maggiore del 25%.', FONTI.coloranti),
  tumeritorbati: TUM('Gli eritorbati erano associati a un rischio di tumore più alto.'),
  tumbha: e('tumori', 'ente', 'La IARC lo classifica come possibile cancerogeno (gruppo 2B), in base a studi su animali.', FONTI.iarc),
  fosfati: e('reni', 'ente', 'Il fosforo in eccesso può danneggiare i reni. Il limite dell’EFSA, 40 mg di fosforo per kg al giorno da tutte le fonti, può essere superato da bambini e ragazzi, e non basta a proteggere chi ha già problemi ai reni.', FONTI.fosfati),
  cuore339: e('cuore', 'studio', 'Il fosfato trisodico era associato a più malattie delle coronarie.', FONTI.emulsionantiCuore),
  // addensanti ed emulsionanti
  dia331: DIA(FONTI.emulsionantiDiabete), dia340: DIA(FONTI.emulsionantiDiabete), dia407: DIA(FONTI.emulsionantiDiabete), dia412: DIA(FONTI.emulsionantiDiabete), dia414: DIA(FONTI.emulsionantiDiabete), dia415: DIA(FONTI.emulsionantiDiabete), dia472e: DIA(FONTI.emulsionantiDiabete),
  tum407: TUM('Chi ne consumava di più aveva più tumori al seno.', FONTI.emulsionanti),
  tum471: TUM('Chi ne consumava di più aveva più tumori, soprattutto al seno e alla prostata.', FONTI.emulsionanti),
  cuore460: e('cuore', 'studio', 'Chi ne consumava di più aveva più malattie del cuore.', FONTI.emulsionantiCuore),
  cuore46x: e('cuore', 'studio', 'Le cellulose usate come additivi, prese insieme, erano associate a più malattie del cuore.', FONTI.emulsionantiCuore),
  cuore466: e('cuore', 'studio', 'Chi ne consumava di più aveva più malattie del cuore.', FONTI.emulsionantiCuore),
  cmc: e('intestino', 'prova', 'In un piccolo esperimento su adulti sani, 15 g al giorno per 11 giorni hanno cambiato i batteri dell’intestino. È una dose alta.', FONTI.cmc),
  cuore471: e('cuore', 'studio', 'I mono- e digliceridi (E471 ed E472), presi insieme, erano associati a più malattie del cuore e del cervello.', FONTI.emulsionantiCuore),
  cuore472: e('cuore', 'studio', 'I mono- e digliceridi (E471 ed E472), presi insieme, erano associati a più malattie del cuore e del cervello.', FONTI.emulsionantiCuore),
  cuore472b: e('cuore', 'studio', 'Chi ne consumava di più aveva più malattie del cuore e del cervello.', FONTI.emulsionantiCuore),
  cuore472c: e('cuore', 'studio', 'Chi ne consumava di più aveva più malattie del cuore.', FONTI.emulsionantiCuore),
  allsoia: e('allergie', 'legge', 'Se viene da soia o uova può causare reazioni in chi è allergico. L’origine va scritta in etichetta.', FONTI.etichette),
  soffocamento: e('altro', 'legge', 'Vietato nelle gelatine in minicoppette, perché può causare soffocamento.', FONTI.additivi),
  // dolcificanti
  lassativo: e('intestino', 'legge', 'In quantità è lassativo. Sopra il 10% del prodotto è obbligatorio scriverlo in etichetta.', FONTI.etichette),
  eritritolo: e('intestino', 'ente', 'L’EFSA ha fissato un limite per l’effetto lassativo. Alcuni bambini e ragazzi lo superano.', FONTI.eritritolo),
  omsdolc: e('altro', 'ente', dolci, FONTI.dolcificanti),
  fenil: e('altro', 'legge', 'Contiene fenilalanina: chi ha la fenilchetonuria deve evitarlo. L’avvertenza è obbligatoria.', FONTI.etichette),
  tumaspartame: e('tumori', 'ente', 'La IARC lo classifica come possibile cancerogeno (gruppo 2B), con prove limitate.', FONTI.iarc134),
  // altri
  glutammati: e('altro', 'ente', 'A dosi alte alcune persone hanno avuto mal di testa, pressione più alta o più insulina. L’EFSA consiglia di ridurre le quantità ammesse.', FONTI.glutammati),
  silice: e('altro', 'ente', 'È formato in parte da particelle minuscole. Nel 2024 l’EFSA non ha trovato rischi alle quantità usate oggi.', FONTI.silice),
  talco: e('tumori', 'ente', 'Dal 2024 la IARC lo considera probabilmente cancerogeno (gruppo 2A). Le prove riguardano soprattutto le polveri per il corpo, non il cibo.', FONTI.talco),
  alcol: e('tumori', 'ente', 'Le bevande alcoliche sono cancerogene (gruppo 1). Nel pane a fette ne resta poco e in cottura evapora in gran parte.', FONTI.iarc),
  eccesso: e('dose', 'ente', 'Chi ne consuma molto può superare la dose giornaliera indicata dall’EFSA. È una sintesi di Open Food Facts sui dati EFSA.', FONTI.additiviOff),
  vietato: e('norma', 'legge', 'Non è tra gli additivi autorizzati nell’Unione europea. Se compare, la lista può essere vecchia, di un altro Paese o trascritta male.', FONTI.additivi),
  elenco: e('norma', 'legge', 'Non è nell’elenco europeo degli additivi: può contare come ingrediente, enzima o aroma, oppure essere una sigla di altri Paesi.', FONTI.additivi),
  e927: e('norma', 'legge', 'Con la sola sigla E927 non si può sapere quale dei due sia.', FONTI.additivi),
};

// Ingredienti che non sono additivi ma hanno un effetto documentato
const VEGETALE = /\b(latte|crema|yogurt|bevanda|burro|panna) (di|a base di|vegetale) ?(cocco|soia|mandorl\w*|avena|riso|cacao|karit[eé]|arachidi|nocciol\w*)?/i;
const all = (nome) => e('allergie', 'legge', `${nome}: in chi è allergico può causare reazioni anche gravi.`, FONTI.etichette);
const INGREDIENTI = [
  [/sale\b(?!mandr)|cloruro di sodio/i, e('cuore', 'ente', 'In eccesso alza la pressione, un fattore di rischio per cuore e ictus.', FONTI.sale)],
  [/solfit/i, EFFETTI.solfall], [/solfit/i, EFFETTI.solfefsa],
  [/idrogenat/i, e('cuore', 'ente', 'Se idrogenati solo in parte possono contenere grassi trans, che l’OMS raccomanda di evitare.', FONTI.zuccheri)],
  [/\bpalm[aei]|palmist|\bcocco\b|\bburro\b|strutto|lardo|\bpanna\b|karit|\bsego\b/i, e('cuore', 'ente', 'È ricco di grassi saturi. L’OMS consiglia di restare sotto il 10% delle calorie giornaliere.', FONTI.zuccheri)],
  [/caffein|caff[eè]\b|guaran[aà]|\bmate\b/i, e('altro', 'ente', 'Contiene caffeina: può disturbare il sonno. Per l’EFSA fino a 400 mg al giorno non preoccupano negli adulti sani, 200 mg in gravidanza.', FONTI.caffeina)],
  [/liquirizi/i, e('cuore', 'legge', 'In eccesso può alzare la pressione: sopra certe quantità l’avvertenza per chi soffre di ipertensione è obbligatoria.', FONTI.etichette)],
  [/\bvino|alco+l|\bbirra\b|\brum\b|marsala|liquore/i, e('tumori', 'ente', 'L’alcol delle bevande è cancerogeno (gruppo 1 della IARC). Negli alimenti cotti ne resta solo una parte.', FONTI.iarc)],
  [/glutine|frumento|\bgrano\b(?! saraceno)|semola|\borzo\b|segale|\bfarro\b|kamut/i, e('allergie', 'legge', 'Contiene glutine: chi è celiaco deve evitarlo.', FONTI.etichette)],
  [/\bsoia\b|tofu/i, all('Soia')], [/\buov|albume|tuorlo/i, all('Uova')], [/arachid/i, all('Arachidi')],
  [/nocciol|mandorl|\bnoci\b|anacard|pistacch|pecan|macadamia/i, all('Frutta a guscio')],
  [/gamber|scampi|granchi|aragost|mazzancoll|crostace/i, all('Crostacei')], [/calamar|cozz|vongol|seppi|\bpolp[oi]\b|totan|mollusch/i, all('Molluschi')],
  [/tonn|salmon|acciug|alici|merluzz|sgombr|sardin|\bpesce\b(?! ?(arancio|limone))|platessa|trota/i, all('Pesce')],
  [/sesamo/i, all('Sesamo')], [/senape/i, all('Senape')], [/\bsedano\b/i, all('Sedano')], [/\blupin/i, all('Lupini')],
];
const LATTE = /\blatte\b|\bpanna\b|\bburro\b|yogurt|formagg|siero|caseina|lattosio|mozzarella|ricotta|mascarpone|parmigiano|pecorino/i;
const ZUCCHERO = e('altro', 'ente', 'Un consumo alto e frequente favorisce la carie. L’OMS consiglia di restare sotto il 10% delle calorie giornaliere.', FONTI.carie, FONTI.zuccheri);

/** Effetti documentati di un ingrediente che non è un additivo. */
export function effettiIngrediente(testo, gruppo) {
  const t = String(testo); const finto = VEGETALE.test(t);
  const r = INGREDIENTI.filter(([x]) => x.test(t) && !(finto && /burro|panna/.test(x.source) && !/cocco|cacao|karit/i.test(t))).map(([, v]) => v);
  if (gruppo === 'zuccheri') r.unshift(ZUCCHERO);
  if (LATTE.test(t) && !finto && !/cacao|karit/i.test(t)) r.push(e('allergie', 'legge', 'Latte: in chi è allergico può causare reazioni anche gravi. Il lattosio dà disturbi a chi non lo tollera.', FONTI.etichette));
  return r;
}
