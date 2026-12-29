import { FONTI } from './fonti.js';

// Spiegazioni degli ingredienti. Vince la prima voce che combacia: le voci più
// specifiche vanno in alto. gruppo: 'additivo' | 'animale' | 'zuccheri' | ''
const g = (testo, spiega, gruppo = '') => ({ testo, spiega, gruppo });
export const GLOSSARIO = [
  // voci "vegetali" che contengono parole animali
  g(/\b(latte|crema|yogurt|bevanda|burro) (di|a base di) (cocco|soia|mandorl\w*|avena|riso|cacao|karit[eé]|arachidi|nocciol\w*)|burro di\s*cacao|burro cacao/i, 'Ingrediente vegetale, nonostante il nome ricordi un latticino.'),
  // additivi
  g(/acido citrico|citrato|citrati|\bE ?33[0-3]/i, 'Regola l’acidità e aiuta la conservazione. È presente anche negli agrumi.', 'additivo'),
  g(/acido (l ?-? ?)?ascorbico|ascorbato|\bE ?30[0-2]|vitamina c/i, 'Vitamina C, usata per evitare che il prodotto si scurisca.', 'additivo'),
  g(/eritorbato|isoascorb|\bE ?31[56]/i, 'Antiossidante simile alla vitamina C, usato soprattutto nei salumi.', 'additivo'),
  g(/acido fosforico|\bE ?338/i, 'Acidificante tipico delle bibite a base di cola.', 'additivo'),
  g(/acido lattico|\blattat[oi]\b|\bE ?270|\bE ?32[567]/i, 'Regola l’acidità. Di solito si ottiene fermentando zuccheri vegetali.', 'additivo'),
  g(/acido malico|acido tartarico|tartrat[oi]|tartarico|acido fumarico|\bE ?296|\bE ?33[4-7]/i, 'Regola l’acidità. Si trova naturalmente nella frutta.', 'additivo'),
  g(/acido sorbico|\bE ?200\b/i, 'Conservante contro le muffe, parente del sorbato di potassio.', 'additivo'),
  g(/benzoat|acido benzoico|\bE ?21[0-3]/i, 'Conservante per prodotti acidi.', 'additivo'),
  g(/propionat|acido propionico|\bE ?28[0-3]/i, 'Conservante contro le muffe, usato nel pane confezionato.', 'additivo'),
  g(/solfit|anidride solforosa|bisolfito|\bE ?22[0-8]/i, 'Conservante e antiossidante. È un allergene da dichiarare.', 'additivo'),
  g(/acetat|diacetat|acido acetico|\bE ?26[0-3]/i, 'Regola l’acidità e conserva. L’acido acetico è quello dell’aceto.', 'additivo'),
  g(/lisozima|\bE ?1105/i, 'Conservante ricavato dall’uovo, usato in alcuni formaggi.', 'additivo'),
  g(/natamicina|\bE ?235/i, 'Antimicotico usato sulla crosta di formaggi e salumi.', 'additivo'),
  g(/lecitin|\bE ?322/i, 'Emulsionante: tiene uniti grassi e acqua. Viene da soia, girasole o uova.', 'additivo'),
  g(/digliceridi|\besteri\b|datem|stearoil|polisorbat|poligliceridi|poliricinoleato|sucresteri|\bE ?4(3[2-6]|7\d|8[1-3]|9[1-5])/i, 'Emulsionante: rende il prodotto morbido e omogeneo. Indica una lavorazione industriale.', 'additivo'),
  g(/polifosfat|difosfat|trifosfat|fosfat|\bE ?45[0-2]|\bE ?34[0-3]/i, 'Trattiene l’acqua o regola l’acidità. È frequente in carni cotte e formaggi fusi.', 'additivo'),
  g(/carbonat|bicarbonato|agent[ei] lievitant|polvere lievitante|baking|\bE ?50[0-4]|\bE ?170/i, 'Fa crescere l’impasto liberando gas durante la cottura.', 'additivo'),
  g(/gomma|\bguar\b|xantan|gellan|semi di carrub|\btara\b|\bE ?41\d/i, 'Addensante che dà consistenza. Viene da semi o fermentazione.', 'additivo'),
  g(/pectin|\bE ?440/i, 'Addensante estratto da mele e agrumi.', 'additivo'),
  g(/agar|alginat|\bE ?40[0-6]/i, 'Addensante estratto dalle alghe.', 'additivo'),
  g(/cellulosa|carbossimetil|\bE ?46\d/i, 'Fibra vegetale usata come addensante. Alcune forme modificate sono emulsionanti.', 'additivo'),
  g(/gelatin/i, 'Gelificante ricavato da pelle e ossa, quasi sempre di maiale o bovino.', 'animale'),
  g(/carminio|cocciniglia|\bE ?120/i, 'Colorante rosso ottenuto da insetti.', 'additivo'),
  g(/cera d.?api|\bE ?901|gommalacca|\bE ?904/i, 'Agente di rivestimento prodotto da insetti.', 'additivo'),
  g(/cera carnauba|\bE ?903|agent[ei] di rivestimento/i, 'Rivestimento che rende lucida la superficie.', 'additivo'),
  g(/estratto di papri[ck]a|caroten|annatto|norbixina|bixina|\bluteina|\bE ?160|\bE ?161/i, 'Colorante tra il giallo e l’arancione, di origine vegetale o sintetica.', 'additivo'),
  g(/curcumin|\bE ?100\b/i, 'Colorante giallo ricavato dalla curcuma.', 'additivo'),
  g(/clorofill|antocian|rosso di barbabietola|\bE ?14[01]|\bE ?16[23]/i, 'Colorante di origine vegetale.', 'additivo'),
  g(/colorant\w*:? caramello|caramello (semplice|ammoniacale|solfito)|\bE ?150/i, 'Zucchero cotto usato come colorante. Se non è indicato il tipo, non si può sapere se è ammoniacale.', 'additivo'),
  g(/colorant/i, 'Dà o rafforza il colore. Non ha funzione nutritiva.', 'additivo'),
  g(/glutammat|inosinat|guanilat|ribonucleotid|\bE ?62\d|\bE ?63\d|esaltator/i, 'Esaltatore di sapidità: rende il gusto più intenso.', 'additivo'),
  g(/sucralosio|acesulfame|saccarin|ciclammat|stevi|glicosidi|\bE ?95[0-7]|\bE ?960/i, 'Dolcificante molto intenso, quasi senza calorie.', 'additivo'),
  g(/sorbitol|xilitol|maltitol|mannitol|isomalt|eritritol|lactitol|\bE ?42[01]|\bE ?96[5-8]/i, 'Dolcificante con meno calorie dello zucchero. In quantità può essere lassativo.', 'additivo'),
  g(/glicerol|glicerin|\bE ?422/i, 'Mantiene umido il prodotto.', 'additivo'),
  g(/amid[oi] modificat|\bE ?14\d\d/i, 'Amido trattato per resistere a cottura e gelo. Serve ad addensare.', 'additivo'),
  g(/tocoferol|\bE ?30[6-9]|vitamina e/i, 'Vitamina E, usata per non far irrancidire i grassi.', 'additivo'),
  g(/rosmarino/i, 'Erba aromatica. L’estratto è usato anche come antiossidante.'),
  g(/cloruro di (calcio|magnesio)|\bE ?509|\bE ?511|nigari|solfato di (calcio|magnesio)/i, 'Sale minerale che rende sodi verdure, tofu o formaggi.', 'additivo'),
  g(/cloruro di potassio|\bE ?508/i, 'Sale usato per ridurre il sodio.', 'additivo'),
  g(/biossido di silicio|diossido di silicio|\bE ?551|antiagglomerant/i, 'Evita che le polveri formino grumi.', 'additivo'),
  g(/ferrocianur|\bE ?53[568]/i, 'Antiagglomerante del sale da cucina.', 'additivo'),
  g(/gluconat|glucono|\bE ?57\d/i, 'Regola l’acidità o stabilizza il colore, per esempio nelle olive nere.', 'additivo'),
  g(/anidride carbonica|\bE ?290|azoto/i, 'Gas che rende frizzante o protegge dall’aria.', 'additivo'),
  g(/taurina|caffeina/i, 'Sostanza stimolante o aggiunta per le bevande energetiche. La caffeina è sconsigliata a bambini e in gravidanza.'),
  g(/estratto di lievito|lievito in estratto/i, 'Insaporitore ricco di glutammato naturale.'),
  g(/\barom[ai]\b|aromatizz|vanillin|vaniglia/i, 'Sostanze che danno o rinforzano il sapore. “Naturale” significa che la fonte è naturale, non che sia l’ingrediente intero.'),
  // zuccheri
  g(/glucosio ?-? ?fruttosio|fruttosio ?-? ?glucosio|sciroppo|destrosio|maltosio|fruttosio|glucosio|isomaltulosio|melassa|zucchero invertito/i, 'Zucchero aggiunto in altra forma. Va sommato allo zucchero della ricetta.', 'zuccheri'),
  g(/zuccher|saccarosio|succo d.uva concentrato|mosto d.uva/i, 'Zucchero aggiunto. L’OMS consiglia di restare sotto il 10% delle calorie giornaliere.', 'zuccheri'),
  g(/maltodestrin/i, 'Carboidrato ottenuto dall’amido. Si assorbe in fretta come uno zucchero.', 'zuccheri'),
  g(/miele|pappa reale|propoli/i, 'Zucchero naturale prodotto dalle api.', 'animale'),
  // grassi
  g(/palm/i, 'Grasso economico e stabile. La sua coltivazione è legata alla deforestazione, salvo filiere certificate.', 'palma'),
  g(/cocco/i, 'Dal cocco. L’olio e la crema sono ricchi di grassi saturi.'),
  g(/idrogenat/i, 'Grassi trattati per renderli solidi. Se parzialmente idrogenati possono contenere grassi trans.'),
  g(/karit|burro di cacao|illip|shea/i, 'Grasso vegetale solido, usato in creme e cioccolato.'),
  g(/oli[oi] (extra ?-?vergine )?d.?i? ?oliv|olio e\.?v\.?o/i, 'Grasso ricco di acidi grassi monoinsaturi. L’extravergine si ottiene solo con mezzi meccanici.'),
  g(/oli[oi]|\bgirasole|colza|copra|grass[oi] vegetal|margarin/i, 'Grasso vegetale. Il tipo (girasole, colza, mais) deve essere indicato.'),
  // animali
  g(/uov|uova|albume|tuorlo|\bovo/i, 'Uova. Cerca il codice di allevamento: 0 biologico, 1 all’aperto, 2 a terra, 3 in gabbia. Se manca non è noto.', 'animale'),
  g(/caglio|presame/i, 'Enzima che fa cagliare il latte. Quello animale viene dallo stomaco dei vitelli. Esiste anche vegetale o microbico.', 'animale'),
  g(/siero|latticell|caseina|caseinat|proteine del latte|lattosio|latte|panna|burro|yogurt|formagg|mozzarella|ricotta|mascarpone|parmigiano|grana padano|pecorino|gorgonzola|provol|emmental|cagliata|crema di latte/i, 'Latte o derivato del latte. Contiene lattosio o proteine del latte, che sono un allergene.', 'animale'),
  g(/strutto|lardo|sugna|cotenn/i, 'Grasso di maiale.', 'animale'),
  g(/budell|involucro/i, 'Involucro del salume. Può essere naturale (intestino) o di collagene.', 'animale'),
  g(/sui[nl]|maiale|prosciutto|pancetta|speck|guanciale|salsicci|mortadella|salame/i, 'Carne di maiale. Senza indicazioni non si può sapere come è stato allevato l’animale.', 'animale'),
  g(/bovin|manzo|vitell|scottona|bresaola/i, 'Carne bovina: in genere è l’alimento con le emissioni più alte per chilo.', 'animale'),
  g(/pollo|tacchin|pollame|avicol|gallin/i, 'Carne di pollame. Senza indicazioni non si può sapere come è stato allevato l’animale.', 'animale'),
  g(/agnell|ovin|cavall|equin|conigli|anatra|carne/i, 'Carne.', 'animale'),
  g(/tonn|salmon|acciug|alici|merluzz|sgombr|sardin|pesce|nasello|platessa|trota|orata|branzino|pangasio|surimi/i, 'Pesce. In etichetta dovresti trovare specie, zona e metodo di pesca o allevamento.', 'animale'),
  g(/frutti di mare|gamber|calamar|cozz|vongol|seppi|polp[oi]\b|totan|crostace|mollusch/i, 'Crostacei o molluschi, entrambi allergeni.', 'animale'),
  // vegetali e base
  g(/\bacqua\b|\bacqua$/i, 'Acqua. Se è tra i primi ingredienti il prodotto è diluito.'),
  g(/^sale|\bsale\b|cloruro di sodio/i, 'Sale. L’OMS consiglia di non superare 5 g al giorno in totale.'),
  g(/glutine/i, 'Proteina del grano. Migliora la struttura degli impasti ed è un allergene.'),
  g(/crusca|fibr|inulina|cicoria|psilli/i, 'Fibra vegetale, utile per l’intestino.'),
  g(/integral/i, 'Cereale macinato con crusca e germe: più fibre rispetto al raffinato.'),
  g(/farin|semola|semolato/i, 'Cereale o legume macinato. Se non è indicato “integrale” è raffinato.'),
  g(/amid[oi]|fecola|tapioca/i, 'Carboidrato vegetale usato per addensare.'),
  g(/malto|orzo|avena|cereal|farro|segale|frumento|grano|kamut|miglio|sorgo|grano saraceno|quinoa|amaranto|mais|riso|cous|bulgur/i, 'Cereale o simile. Frumento, orzo, segale, farro e avena vanno segnalati ai celiaci.'),
  g(/soia|tofu/i, 'Legume ricco di proteine. È un allergene.'),
  g(/ceci|lenticch|fagiol|pisell|fave|lupin|legum|edamame/i, 'Legume: proteine e fibre con un impatto ambientale basso.'),
  g(/nocciol|mandorl|noci|anacard|pistacch|arachid|pinoli|pecan|macadamia/i, 'Frutta secca: grassi buoni e proteine. È un allergene.'),
  g(/sesamo|semi di|chia|lino|zucca semi/i, 'Semi ricchi di grassi e fibre. Il sesamo è un allergene.'),
  g(/cacao|cioccolat/i, 'Dal cacao. L’Unione europea lo include tra le colture legate alla deforestazione.'),
  g(/caff[eè]|\bt[eè]\b|matcha/i, 'Caffè o tè, stimolante naturale coltivato in Paesi tropicali.'),
  g(/lievit|pasta madre/i, 'Fa crescere l’impasto con la fermentazione.'),
  g(/ferment|coltur|probiotic|bacillus|bifido|streptococcus|lactobacill|lactococcus/i, 'Batteri utili che trasformano latte, carne o verdure.'),
  g(/lattasi/i, 'Enzima che scompone il lattosio e rende il prodotto digeribile a chi non lo tollera.'),
  g(/enzim/i, 'Proteine che aiutano la lavorazione. L’origine può essere microbica, vegetale o animale.'),
  g(/vitamin|niacin|riboflavin|tiamin|folic|ferro|zinco|calcio|iod(io|ato|uro)|manganes|\brame\b|pantotenic|biotina|minerali|magnesio|selenio/i, 'Vitamina o minerale aggiunto per arricchire il prodotto.'),
  g(/pomodor|passata/i, 'Pomodoro. In Italia l’origine va indicata nei derivati.'),
  g(/patat/i, 'Patate. Fritte o tostate ad alta temperatura formano acrilammide.'),
  g(/cipoll|aglio|carot|sedano|spinac|zucchin|melanzan|peperon|broccol|cavol|insalat|lattuga|rucola|basilic|prezzemol|zucca|barbabiet|fungh|porcin|asparag|carciof|cetriol|verdur|ortagg|olive|capper|radicchio|bietol|finocch|porr[oi]|scalogn|indivia|lattughin|boletus|germogli|alghe/i, 'Verdura o erba aromatica.'),
  g(/fragol|mela|mele\b|\bpera|pere\b|limon|aranc|banan|pesca|pesche|albicocc|uva|uvett|mirtill|lampon|cilieg|ananas|mango|frutt|prugn|fichi|dattero|datteri|ribes|more\b|melograno|kiwi|pompelmo|bergamotto|passiflora|agrum|scorz/i, 'Frutta, intera, in succo o in purea. Concentrata apporta molti zuccheri.'),
  g(/pepe|spezi|curcuma|cannella|zenzero|noce moscata|papri[ck]a|maggioran|peperoncino|origano|timo|salvia|alloro|senape|cumino|coriandolo|curry|chiodi di garofano|zafferano|menta|erbe|piant[ae] aromatic|liquirizia/i, 'Spezia o erba per insaporire. Senape e sedano sono allergeni.'),
  g(/aceto/i, 'Condimento acido ottenuto da vino, mele o alcol.'),
  g(/vino|alco+l|birra|rum|marsala|liquore/i, 'Contiene alcol o ne deriva. In cottura ne resta sempre una parte.'),
  g(/luppolo/i, 'Pianta che dà alla birra il gusto amaro.'),
  g(/protein/i, 'Proteine isolate da latte, soia, piselli o altri alimenti.'),
  g(/pan(e|grattato)|pangrattato|biscott|cracker|pasta|panatura|ripieno/i, 'Prodotto da forno o pasta, a sua volta fatto di più ingredienti.'),
  g(/estratt|succo|concentrat|purea|polpa/i, 'Parte concentrata o spremuta di un vegetale.'),
  g(/correttor|regolator|acidificant|sali di fusione|agent[ei] di (resistenza|trattamento)|cistein|additiv|stabilizzant|addensant|gelificant|emulsionant|conservant|antiossidant|edulcorant|sequestrant|umidificant/i, 'Additivo con funzione tecnica: serve a consistenza, conservazione o acidità.', 'additivo'),
];
// Solo una funzione ("emulsionante", "conservanti"), senza dire quale additivo
export const FUNZIONE = /^(correttor[ei]|regolator[ei]|acidificant[ei]|sali di fusione|agent[ei]( \w+)*|additiv[oi]|stabilizzant[ei]|addensant[ei]|gelificant[ei]|emulsionant[ei]|conservant[ei]|antiossidant[ei]|edulcorant[ei]|dolcificant[ei]|colorant[ei]|sequestrant[ei]|umidificant[ei]|antiagglomerant[ei]|esaltator[ei])( (di|dell[ao'’]|del) ?[\wà]+)*$/i;
export const spiega = (nome) => GLOSSARIO.find((v) => v.testo.test(nome)) || null;

const REGOLE_FONTI = [
  [/OMS consiglia di non superare/, 'sale'], [/OMS consiglia di restare/, 'zuccheri'], [/acrilammide/, 'acrilammide'],
  [/emissioni/, 'emissioni'], [/deforestazione/, 'deforestazione'], [/grassi trans/, 'trans'], [/specie, zona e metodo/, 'pesce'],
  [/codice di allevamento/, 'uova'], [/allergen|celiaci|lassativ|gravidanza|va indicat|deve essere indicato/, 'etichette'],
];
/** Fonti di una spiegazione. Vuoto = descrizione generale scritta per il sito. */
export function fontiDi(voce) {
  if (!voce) return [];
  const chiavi = REGOLE_FONTI.filter(([r]) => r.test(voce.spiega)).map(([, k]) => k);
  if (voce.gruppo === 'additivo') chiavi.unshift('additivi');
  return [...new Set(chiavi)].map((k) => FONTI[k]);
}
