import { EFFETTI } from './effetti.js';
import { FONTI } from './fonti.js';

// Tutti gli additivi trovati nei prodotti. Una riga per sigla:
// sigla | nome | funzione | origine | da dove viene | caratteristiche | effetti (chiavi di effetti.js) | dose mg/kg
// origine: veg vegetale, ani animale, min minerale, sin sintetica, mic fermentazione
export const FUNZIONI = { colorante: 'Colorante', conservante: 'Conservante', antiossidante: 'Antiossidante', acidita: 'Correttore di acidità o lievitante', addensante: 'Addensante o gelificante', emulsionante: 'Emulsionante', dolcificante: 'Dolcificante', sapidita: 'Esaltatore di sapidità', antiagglomerante: 'Antiagglomerante', rivestimento: 'Rivestimento', gas: 'Gas', enzima: 'Enzima', altro: 'Altra funzione' };
export const ORIGINI = { veg: 'Vegetale', ani: 'Animale', min: 'Minerale', mic: 'Fermentazione', sin: 'Sintetica' };
const RIGHE = `
e100|Curcumina|colorante|veg|Radice di curcuma|Colorante giallo-arancio.|dia100
e101|Riboflavina (vitamina B2)|colorante|mic,sin|Fermentazione o sintesi|Vitamina gialla usata come colorante.|
e102|Tartrazina|colorante|sin|Sintesi chimica|Colorante giallo, solubile in acqua.|bambini,tartrazina
e103|Alcannina|colorante|veg|Radice di alcanna|Vecchio colorante rosso.|vietato
e104|Giallo di chinolina|colorante|sin|Sintesi chimica|Colorante giallo-verde per bibite e caramelle.|bambini
e110|Giallo tramonto FCF|colorante|sin|Sintesi chimica|Colorante arancione per bibite e dolciumi.|bambini
e120|Carminio, cocciniglia|colorante|ani|Insetti essiccati (cocciniglia)|Colorante rosso resistente a luce e calore. Non è adatto a vegetariani e vegani.|carminio
e122|Azorubina|colorante|sin|Sintesi chimica|Colorante rosso.|bambini
e123|Amaranto|colorante|sin|Sintesi chimica|Colorante rosso ammesso in pochissimi prodotti, come alcuni aperitivi.|
e124|Rosso cocciniglia A (Ponceau 4R)|colorante|sin|Sintesi chimica. Non ha a che fare con l’insetto|Colorante rosso.|bambini
e127|Eritrosina|colorante|sin|Sintesi chimica, contiene iodio|Colorante rosa ammesso solo per le ciliegie da cocktail e candite.|
e129|Rosso allura AC|colorante|sin|Sintesi chimica|Colorante rosso per bibite e caramelle.|bambini
e130|Blu indantrene|colorante|sin|Sintesi chimica|Vecchio colorante blu.|vietato
e131|Blu patentato V|colorante|sin|Sintesi chimica|Colorante blu.|dose,eccesso|5
e132|Indigotina, carminio d’indaco|colorante|sin|Sintesi chimica|Colorante blu.|dose|5
e133|Blu brillante FCF|colorante|sin|Sintesi chimica|Colorante blu per caramelle, gelati e bibite.|eccesso
e140|Clorofille e clorofilline|colorante|veg|Erba, ortica e altre piante verdi|Colorante verde naturale.|
e141|Complessi di rame delle clorofille|colorante|veg,sin|Clorofilla trattata con sali di rame|Verde più stabile della clorofilla naturale.|
e150|Caramello (tipo non indicato)|colorante|veg,sin|Zuccheri scaldati, a volte con ammoniaca o solfiti|Colorante bruno. Senza la lettera non si sa quale dei quattro tipi sia.|caramello
e150a|Caramello semplice|colorante|veg|Zuccheri scaldati|Colorante bruno, senza ammoniaca né solfiti.|tum150a,dia150a,dose|300
e150b|Caramello solfito-caustico|colorante|veg,sin|Zuccheri scaldati con solfiti|Colorante bruno usato soprattutto in alcune bevande alcoliche.|caramello,dose|300
e150c|Caramello ammoniacale|colorante|veg,sin|Zuccheri scaldati con ammoniaca|Colorante bruno per birra, salse e prodotti da forno.|mei,caramello,dose,eccesso|100
e150d|Caramello solfito-ammoniacale|colorante|veg,sin|Zuccheri scaldati con solfiti e ammoniaca|Colorante bruno, tipico delle bibite a base di cola.|mei,caramello,dose|300
e151|Nero brillante BN|colorante|sin|Sintesi chimica|Colorante nero-viola.|dose|5
e152|Nero di carbone da idrocarburi|colorante|sin|Idrocarburi|Vecchio colorante nero.|vietato
e153|Carbone vegetale|colorante|veg|Piante carbonizzate|Colorante nero per pane, dolci e croste.|
e155|Bruno HT|colorante|sin|Sintesi chimica|Colorante marrone per dolci.|eccesso
e160|Carotenoidi (tipo non indicato)|colorante|veg,sin|Vegetali o sintesi|Coloranti dal giallo al rosso.|dia160
e160a|Caroteni, beta-carotene|colorante|veg,mic,sin|Carote, alghe, funghi microscopici o sintesi|Colorante arancione. Il corpo lo trasforma in vitamina A.|tum160a,dia160a
e160b|Annatto, bixina e norbixina|colorante|veg|Semi della pianta annatto|Colorante giallo-arancio per formaggi e snack.|dia160
e160c|Estratto di paprica|colorante|veg|Peperoni rossi|Colorante rosso-arancio per salse, snack e salumi.|dia160
e160d|Licopene|colorante|veg,mic,sin|Pomodoro, un fungo o sintesi|Colorante rosso, lo stesso del pomodoro.|dia160
e160e|Beta-apo-8′-carotenale|colorante|sin|Sintesi chimica|Colorante arancione per salse e formaggi fusi.|dia160
e161|Xantofille (tipo non indicato)|colorante|veg|Piante e fiori|Coloranti gialli.|
e161b|Luteina|colorante|veg|Fiori di tagete, erba medica|Colorante giallo, presente anche nelle verdure a foglia.|
e161h|Zeaxantina|colorante|veg,sin|Piante o sintesi|Pigmento giallo-arancio, simile alla luteina.|elenco
e161j|Astaxantina|colorante|veg,sin|Alghe o sintesi|Pigmento rosa usato soprattutto nel mangime dei salmoni.|elenco
e162|Rosso di barbabietola|colorante|veg|Barbabietola rossa|Colorante rosso-viola, sensibile al calore.|
e163|Antociani|colorante|veg|Uva, ribes, carote nere e altri vegetali|Coloranti dal rosso al blu, cambiano tono con l’acidità.|dia163
e164|Zafferano|colorante|veg|Stimmi del fiore|Spezia che colora di giallo. Oggi conta come ingrediente.|elenco
e166|Legno di sandalo|colorante|veg|Legno|Vecchio colorante rosso.|vietato
e170|Carbonato di calcio|colorante|min|Calcare o gesso purificato|Colorante bianco, antiagglomerante e fonte di calcio.|
e171|Biossido di titanio|colorante|min|Minerali di titanio|Colorante bianco coprente.|titanio
e172|Ossidi di ferro|colorante|min|Composti del ferro prodotti in modo controllato|Coloranti gialli, rossi e neri.|
e173|Alluminio|colorante|min|Metallo in polvere|Colorante argentato per decorare i dolci.|
e174|Argento|colorante|min|Metallo|Colorante per decorare dolci e liquori.|
e175|Oro|colorante|min|Metallo|Colorante per decorare dolci e liquori.|
e200|Acido sorbico|conservante|sin|Sintesi. In natura si trova nelle bacche di sorbo|Conservante contro muffe e lieviti.|tumsorbati,dose|11
e202|Sorbato di potassio|conservante|sin|Sintesi, dal sale dell’acido sorbico|Conservante contro muffe e lieviti in salse, formaggi, dolci e bevande.|tum202,iper202,diacons,dose|11
e210|Acido benzoico|conservante|sin|Sintesi. In natura è nei mirtilli rossi|Conservante per alimenti acidi.|dose,eccesso|5
e211|Benzoato di sodio|conservante|sin|Sintesi, dal sale dell’acido benzoico|Conservante per bibite, salse e conserve acide.|dose,eccesso|5
e212|Benzoato di potassio|conservante|sin|Sintesi, dal sale dell’acido benzoico|Conservante per alimenti acidi.|dose,eccesso|5
e218|Metil-paraidrossibenzoato|conservante|sin|Sintesi chimica|Conservante della famiglia dei parabeni, ammesso in pochi alimenti.|
e220|Anidride solforosa|conservante|sin|Combustione dello zolfo|Conservante e antiossidante per vino, frutta secca e aceto.|solfall,solfefsa,tumsolf
e221|Solfito di sodio|conservante|sin|Sintesi chimica|Conservante e antiossidante della famiglia dei solfiti.|solfall,solfefsa,tumsolf
e222|Bisolfito di sodio|conservante|sin|Sintesi chimica|Conservante e antiossidante della famiglia dei solfiti.|solfall,solfefsa,tumsolf
e223|Metabisolfito di sodio|conservante|sin|Sintesi chimica|Conservante per crostacei, patate, frutta e vino.|solfall,solfefsa,tumsolf
e224|Metabisolfito di potassio|conservante|sin|Sintesi chimica|Conservante usato soprattutto nel vino.|solfall,solfefsa,tum224,diacons
e226|Solfito di calcio|conservante|sin|Sintesi chimica|Conservante della famiglia dei solfiti.|solfall,solfefsa,tumsolf
e227|Bisolfito di calcio|conservante|sin|Sintesi chimica|Conservante della famiglia dei solfiti.|solfall,solfefsa,tumsolf
e228|Bisolfito di potassio|conservante|sin|Sintesi chimica|Conservante della famiglia dei solfiti.|solfall,solfefsa,tumsolf
e233|Tiabendazolo|conservante|sin|Sintesi chimica|Fungicida per la buccia di agrumi e banane. Oggi è regolato come pesticida, non come additivo.|elenco
e234|Nisina|conservante|mic|Fermentazione con batteri del latte|Conservante naturale per formaggi fusi e dessert.|
e235|Natamicina|conservante|mic|Fermentazione con batteri|Antimuffa usato solo sulla superficie di formaggi e salumi.|
e239|Esametilentetrammina|conservante|sin|Sintesi, da formaldeide e ammoniaca|Conservante ammesso solo nel provolone.|
e242|Dimetildicarbonato|conservante|sin|Sintesi chimica|Sterilizza le bevande a freddo e poi si scompone.|
e249|Nitrito di potassio|conservante|sin|Sintesi chimica|Conserva i salumi e ne fissa il colore. Protegge dal botulino.|tumnitriti
e250|Nitrito di sodio|conservante|sin|Sintesi chimica|Conserva i salumi e ne fissa il colore. Protegge dal botulino.|tum250,diacons,eccesso
e251|Nitrato di sodio|conservante|min,sin|Minerale o sintesi|Conservante per salumi stagionati e formaggi.|tumnitriti,dose,eccesso|3,7
e252|Nitrato di potassio (salnitro)|conservante|min,sin|Minerale o sintesi|Conservante per salumi stagionati.|tum252,dose,eccesso|3,7
e260|Acido acetico|acidita|mic,sin|Fermentazione dell’alcol o sintesi|È l’acido dell’aceto. Regola l’acidità e conserva.|tum260,diacons
e261|Acetati di potassio|acidita|sin|Sali dell’acido acetico|Regolano l’acidità e conservano.|tumacetati
e262|Acetati di sodio|acidita|sin|Sali dell’acido acetico|Regolano l’acidità e conservano pane, carni e snack.|tumacetati,diacons
e263|Acetato di calcio|acidita|sin|Sale dell’acido acetico|Regola l’acidità e stabilizza.|tumacetati
e265|Acido deidroacetico|conservante|sin|Sintesi chimica|Conservante usato in altri Paesi.|vietato
e266|Deidroacetato di sodio|conservante|sin|Sintesi chimica|Conservante usato in altri Paesi.|vietato
e267|Aceto tamponato|conservante|mic|Aceto con carbonati|Conservante e correttore di acidità per carni e pesce.|
e270|Acido lattico|acidita|mic,sin|Fermentazione di zuccheri vegetali o sintesi|Regola l’acidità. È lo stesso acido dello yogurt.|
e280|Acido propionico|conservante|sin|Sintesi chimica|Conservante contro le muffe.|
e281|Propionato di sodio|conservante|sin|Sintesi chimica|Conservante contro le muffe del pane confezionato.|
e282|Propionato di calcio|conservante|sin|Sintesi chimica|Conservante contro le muffe del pane confezionato.|diacons
e290|Anidride carbonica|gas|min,mic|Fonti naturali o fermentazione|Rende frizzanti le bevande e protegge dall’aria.|
e296|Acido malico|acidita|sin|Sintesi. In natura è nelle mele|Dà gusto acidulo a caramelle e bevande.|
e297|Acido fumarico|acidita|sin,mic|Sintesi o fermentazione|Acidificante per dolci e bevande in polvere.|
e300|Acido ascorbico (vitamina C)|antiossidante|mic,sin|Glucosio, con fermentazione e sintesi|Evita che il prodotto si scurisca. È la vitamina C.|cuore300
e301|Ascorbato di sodio|antiossidante|sin|Sale della vitamina C|Antiossidante usato soprattutto nei salumi.|dia301
e304|Esteri dell’acido ascorbico|antiossidante|sin|Vitamina C legata a grassi vegetali o animali|Antiossidante per oli e grassi.|
e306|Estratto ricco di tocoferoli (vitamina E)|antiossidante|veg|Oli vegetali, spesso di soia|Evita che i grassi irrancidiscano.|
e307|Alfa-tocoferolo (vitamina E)|antiossidante|sin|Sintesi chimica|Evita che i grassi irrancidiscano.|dia307
e310|Gallato di propile|antiossidante|sin|Sintesi, da tannini|Antiossidante per grassi e oli.|
e315|Acido eritorbico|antiossidante|mic,sin|Zuccheri fermentati|Simile alla vitamina C, ma senza valore di vitamina.|tumeritorbati,dose|6
e316|Eritorbato di sodio|antiossidante|mic,sin|Zuccheri fermentati|Antiossidante per salumi e pesce conservato.|tumeritorbati,dia316,dose|6
e319|TBHQ|antiossidante|sin|Sintesi chimica|Antiossidante per grassi e fritti.|
e320|BHA|antiossidante|sin|Sintesi chimica|Antiossidante per grassi, brodi e snack.|tumbha
e321|BHT|antiossidante|sin|Sintesi chimica|Antiossidante per grassi e gomme da masticare.|
e322|Lecitine|emulsionante|veg,ani|Soia, girasole, colza o tuorlo d’uovo|Tengono uniti grassi e acqua in cioccolato, creme e prodotti da forno.|allsoia
e323|Anossomero|antiossidante|sin|Sintesi chimica|Vecchio antiossidante.|vietato
e325|Lattato di sodio|acidita|mic,sin|Sale dell’acido lattico|Conserva e trattiene l’umidità nelle carni.|
e326|Lattato di potassio|acidita|mic,sin|Sale dell’acido lattico|Conserva e regola l’acidità nelle carni.|
e327|Lattato di calcio|acidita|mic,sin|Sale dell’acido lattico|Regola l’acidità e rende sode frutta e verdura.|
e329|Lattato di magnesio|acidita|mic,sin|Sale dell’acido lattico|Regola l’acidità.|elenco
e330|Acido citrico|acidita|mic|Fermentazione di zuccheri con una muffa|Regola l’acidità e aiuta la conservazione. In natura è negli agrumi.|dia330,iper330
e331|Citrati di sodio|acidita|mic,sin|Sali dell’acido citrico|Regolano l’acidità e rendono fusi i formaggi.|dia331
e332|Citrati di potassio|acidita|mic,sin|Sali dell’acido citrico|Regolano l’acidità.|
e333|Citrati di calcio|acidita|mic,sin|Sali dell’acido citrico|Regolano l’acidità e rendono sodi i vegetali.|
e334|Acido tartarico|acidita|veg|Residui della produzione del vino|Regola l’acidità in dolci, conserve e vino.|
e335|Tartrati di sodio|acidita|veg|Sali dell’acido tartarico|Regolano l’acidità.|
e336|Tartrati di potassio (cremor tartaro)|acidita|veg|Residui della produzione del vino|Parte acida di molti lieviti istantanei.|
e338|Acido fosforico|acidita|min|Rocce fosfatiche|Acidificante tipico delle bibite a base di cola.|fosfati,dia338
e339|Fosfati di sodio|acidita|min|Rocce fosfatiche|Regolano l’acidità e trattengono l’acqua.|fosfati,cuore339
e340|Fosfati di potassio|acidita|min|Rocce fosfatiche|Regolano l’acidità, per esempio in bevande vegetali e creme per caffè.|fosfati,dia340
e341|Fosfati di calcio|acidita|min|Rocce fosfatiche|Antiagglomeranti, agenti lievitanti e fonte di calcio.|fosfati
e343|Fosfati di magnesio|acidita|min|Rocce fosfatiche|Regolano l’acidità ed evitano i grumi.|fosfati
e350|Malati di sodio|acidita|sin|Sali dell’acido malico|Regolano l’acidità.|
e352|Malati di calcio|acidita|sin|Sali dell’acido malico|Regolano l’acidità.|
e353|Acido metatartarico|acidita|veg|Acido tartarico scaldato|Evita i cristalli nel vino.|
e363|Acido succinico|acidita|sin,mic|Sintesi o fermentazione|Regola l’acidità in minestre e dessert.|
e369|Alanina|altro|sin|Aminoacido|La sigla non corrisponde a un additivo europeo.|vietato
e383|Glicerofosfato di calcio|altro|sin|Sintesi chimica|Fonte di calcio e fosforo.|elenco
e385|EDTA di calcio e sodio|antiossidante|sin|Sintesi chimica|Lega i metalli: evita che salse e legumi in scatola cambino colore.|
e392|Estratti di rosmarino|antiossidante|veg|Foglie di rosmarino|Antiossidante naturale per oli, carni e snack.|dia392
e400|Acido alginico|addensante|veg|Alghe brune|Addensante e gelificante.|
e401|Alginato di sodio|addensante|veg|Alghe brune|Addensante e gelificante per gelati, salse e ripieni.|
e404|Alginato di calcio|addensante|veg|Alghe brune|Gelificante, usato anche per involucri di salsicce.|
e405|Alginato di propilenglicole|addensante|veg,sin|Alghe brune trattate|Stabilizza schiume e salse.|
e406|Agar-agar|addensante|veg|Alghe rosse|Gelificante, alternativa vegetale alla gelatina.|
e407|Carragenina|addensante|veg|Alghe rosse|Addensa dessert, panna, bevande e affettati.|tum407,dia407,dose,eccesso|75
e407a|Alghe Eucheuma trasformate|addensante|veg|Alghe rosse poco raffinate|Simili alla carragenina.|tum407,dose,eccesso|75
e408|Glicano di lievito|addensante|mic|Lievito di birra|Addensante.|vietato
e409|Arabinogalattano|addensante|veg|Legno di larice|Addensante.|vietato
e410|Farina di semi di carrube|addensante|veg|Semi di carruba|Addensa gelati, formaggi freschi e salse.|
e412|Gomma di guar|addensante|veg|Semi di guar|Addensa salse, gelati e prodotti senza glutine.|dia412
e413|Gomma adragante|addensante|veg|Resina di un arbusto|Addensante per dolci e salse.|
e414|Gomma arabica|addensante|veg|Resina di acacia|Stabilizza aromi, caramelle e bevande.|dia414
e415|Gomma di xantano|addensante|mic|Fermentazione di zuccheri|Addensa salse, dessert e pane senza glutine.|dia415
e417|Gomma di tara|addensante|veg|Semi di tara|Addensante per gelati e salse.|
e418|Gomma di gellano|addensante|mic|Fermentazione di zuccheri|Gelificante per bevande vegetali, dessert e confetture.|
e419|Gomma ghatti|addensante|veg|Resina di un albero indiano|Addensante usato in altri Paesi.|vietato
e420|Sorbitolo|dolcificante|veg|Glucosio da amido|Dolcificante con meno calorie dello zucchero, trattiene l’umidità.|lassativo
e421|Mannitolo|dolcificante|veg,mic|Zuccheri vegetali o fermentazione|Dolcificante per gomme e caramelle.|lassativo
e422|Glicerolo (glicerina)|altro|veg,ani,sin|Grassi vegetali o animali, o sintesi|Mantiene morbidi i prodotti da forno.|
e425|Konjac, glucomannano|addensante|veg|Tubero asiatico|Fibra che gelifica assorbendo molta acqua.|soffocamento
e427|Gomma cassia|addensante|veg|Semi di cassia|Addensa salse, formaggi fusi e affettati.|
e428|Gelatina|addensante|ani|Pelle e ossa di maiale o bovino|Gelificante. Nell’Unione europea conta come ingrediente. Non è adatta a vegetariani e vegani.|elenco
e429|Peptoni|altro|ani,veg|Proteine scomposte|La sigla non corrisponde a un additivo europeo.|vietato
e432|Polisorbato 20|emulsionante|sin|Grassi e sorbitolo trattati|Emulsionante per dolci, salse e gelati.|dose,eccesso|25
e433|Polisorbato 80|emulsionante|sin|Grassi e sorbitolo trattati|Emulsionante per dolci, salse e gelati.|dose,eccesso|25
e435|Polisorbato 60|emulsionante|sin|Grassi e sorbitolo trattati|Emulsionante per prodotti da forno e creme.|dose,eccesso|25
e436|Polisorbato 65|emulsionante|sin|Grassi e sorbitolo trattati|Emulsionante per gelati e creme.|dose,eccesso|25
e440|Pectina|addensante|veg|Bucce di mele e agrumi|Gelificante di confetture e caramelle. È una fibra naturale della frutta.|
e442|Fosfatidi di ammonio|emulsionante|veg,sin|Grassi vegetali trattati|Emulsionante per il cioccolato.|
e444|Acetato isobutirrato di saccarosio|emulsionante|sin|Zucchero trattato|Stabilizza le bevande torbide.|
e445|Esteri glicerici della resina del legno|emulsionante|veg|Resina di pino|Stabilizza le bevande agli agrumi.|
e450|Difosfati|acidita|min|Rocce fosfatiche|Parte acida dei lieviti istantanei; trattengono l’acqua nelle carni.|fosfati
e451|Trifosfati|acidita|min|Rocce fosfatiche|Trattengono l’acqua in carni e pesce.|fosfati
e452|Polifosfati|acidita|min|Rocce fosfatiche|Trattengono l’acqua e rendono fusi i formaggi.|fosfati
e460|Cellulosa|addensante|veg|Legno o cotone|Fibra che dà volume ed evita i grumi, per esempio nel formaggio grattugiato.|cuore460
e461|Metilcellulosa|addensante|veg,sin|Cellulosa trattata|Addensante che si rassoda col calore, usato negli hamburger vegetali.|cuore46x
e463|Idrossipropilcellulosa|addensante|veg,sin|Cellulosa trattata|Addensante e rivestimento.|
e464|Idrossipropilmetilcellulosa|addensante|veg,sin|Cellulosa trattata|Addensante per prodotti senza glutine e vegetali.|cuore46x
e466|Carbossimetilcellulosa (CMC)|addensante|veg,sin|Cellulosa trattata|Addensante per gelati, salse e pane senza glutine.|cuore466,cmc
e468|Carbossimetilcellulosa reticolata|addensante|veg,sin|Cellulosa trattata|Aiuta le compresse a sciogliersi.|cuore46x
e470|Sali degli acidi grassi (tipo non indicato)|emulsionante|veg,ani|Grassi vegetali o animali|Emulsionanti e antiagglomeranti.|
e470a|Sali di sodio, potassio e calcio degli acidi grassi|emulsionante|veg,ani|Grassi vegetali o animali|Emulsionanti e antiagglomeranti.|
e470b|Sali di magnesio degli acidi grassi|antiagglomerante|veg,ani|Grassi vegetali o animali|Evitano che polveri e compresse si attacchino.|
e471|Mono- e digliceridi degli acidi grassi|emulsionante|veg,ani|Grassi vegetali (anche palma) o animali|Rendono morbidi pane, dolci e gelati.|tum471,cuore471
e472|Esteri dei mono- e digliceridi (tipo non indicato)|emulsionante|veg,ani,sin|Grassi vegetali o animali trattati|Emulsionanti per prodotti da forno.|cuore472
e472a|Esteri acetici dei mono- e digliceridi|emulsionante|veg,ani,sin|Grassi vegetali o animali trattati|Emulsionanti per dolci e rivestimenti.|cuore472
e472b|Esteri lattici dei mono- e digliceridi|emulsionante|veg,ani,sin|Grassi vegetali o animali trattati|Aiutano a montare dessert e panna.|cuore472b
e472c|Esteri citrici dei mono- e digliceridi|emulsionante|veg,ani,sin|Grassi vegetali o animali trattati|Emulsionanti per carni e margarine.|cuore472c
e472e|Esteri diacetiltartarici dei mono- e digliceridi (DATEM)|emulsionante|veg,ani,sin|Grassi vegetali o animali trattati|Rendono più voluminoso il pane industriale.|cuore472,dia472e
e473|Esteri di saccarosio degli acidi grassi|emulsionante|veg,ani,sin|Zucchero e grassi|Emulsionanti per dolci e bevande.|dose,eccesso|40
e475|Esteri poliglicerici degli acidi grassi|emulsionante|veg,ani,sin|Glicerolo e grassi|Emulsionanti per dolci e creme.|
e476|Poliricinoleato di poliglicerolo (PGPR)|emulsionante|veg,sin|Olio di ricino e glicerolo|Rende più fluido il cioccolato.|
e477|Esteri del propilenglicole degli acidi grassi|emulsionante|veg,ani,sin|Grassi trattati|Aiutano a montare torte e dessert.|
e481|Stearoil-2-lattilato di sodio|emulsionante|veg,ani,sin|Acido lattico e grassi|Mantiene morbido il pane confezionato.|
e482|Stearoil-2-lattilato di calcio|emulsionante|veg,ani,sin|Acido lattico e grassi|Mantiene morbido il pane confezionato.|
e487|Laurilsolfato di sodio|emulsionante|sin|Sintesi chimica|Tensioattivo usato in altri Paesi.|vietato
e490|Propan-1,2-diolo (vecchia sigla)|altro|sin|Sintesi chimica|Sigla non più in uso: oggi è E1520.|vietato
e491|Monostearato di sorbitano|emulsionante|veg,ani,sin|Sorbitolo e grassi|Emulsionante per lievito secco e dolci.|eccesso
e492|Tristearato di sorbitano|emulsionante|veg,ani,sin|Sorbitolo e grassi|Evita la patina bianca sul cioccolato.|eccesso
e493|Monolaurato di sorbitano|emulsionante|veg,ani,sin|Sorbitolo e grassi|Emulsionante per dolci.|eccesso
e494|Monooleato di sorbitano|emulsionante|veg,ani,sin|Sorbitolo e grassi|Emulsionante per dolci.|eccesso
e495|Monopalmitato di sorbitano|emulsionante|veg,ani,sin|Sorbitolo e grassi|Emulsionante per dolci.|eccesso
e500|Carbonati di sodio (bicarbonato)|acidita|min|Sale e calcare, o minerale|Fa crescere gli impasti e regola l’acidità.|
e501|Carbonati di potassio|acidita|min|Minerali di potassio|Regola l’acidità, per esempio nel cacao.|
e502|Carbonati (tipo non indicato)|acidita|min|Minerali|Regolano l’acidità.|elenco
e503|Carbonati di ammonio|acidita|sin|Sintesi chimica|Fanno crescere i biscotti. In cottura diventano gas e si disperdono.|
e504|Carbonati di magnesio|acidita|min|Minerali di magnesio|Regolano l’acidità ed evitano i grumi.|
e508|Cloruro di potassio|altro|min|Miniere o acqua di mare|Sostituisce in parte il sale da cucina.|
e509|Cloruro di calcio|altro|min|Minerale|Rende sode le verdure e aiuta a fare il formaggio.|
e510|Cloruro di ammonio|altro|min,sin|Sintesi o minerale|Dà il gusto salato ad alcune liquirizie nordiche.|elenco
e511|Cloruro di magnesio (nigari)|altro|min|Acqua di mare|Fa rapprendere il tofu.|
e516|Solfato di calcio (gesso alimentare)|altro|min|Gesso|Fa rapprendere il tofu e migliora gli impasti.|
e524|Idrossido di sodio (soda)|acidita|min|Sale marino, con elettrolisi|Serve per olive e bretzel. Nel prodotto finito è neutralizzato.|
e525|Idrossido di potassio|acidita|min|Sali di potassio|Regola l’acidità, per esempio nel cacao.|
e526|Idrossido di calcio (calce)|acidita|min|Calcare|Regola l’acidità.|
e527|Idrossido di ammonio|acidita|sin|Sintesi chimica|Regola l’acidità, per esempio nel cacao.|
e530|Ossido di magnesio|antiagglomerante|min|Minerale|Evita i grumi.|
e535|Ferrocianuro di sodio|antiagglomerante|sin|Sintesi chimica|Evita i grumi nel sale. È ammesso in tracce ed è molto stabile.|
e536|Ferrocianuro di potassio|antiagglomerante|sin|Sintesi chimica|Evita i grumi nel sale. È ammesso in tracce ed è molto stabile.|
e540|Difosfato di calcio (vecchia sigla)|acidita|min|Rocce fosfatiche|Sigla non più in uso.|vietato
e541|Fosfato acido di sodio e alluminio|acidita|min|Rocce fosfatiche e alluminio|Lievitante ammesso solo in pochi dolci.|fosfati
e545|Polifosfati di ammonio (vecchia sigla)|acidita|min|Rocce fosfatiche|Sigla non più in uso.|vietato
e550|Silicato di sodio|antiagglomerante|min|Sabbia e soda|Evita i grumi.|vietato
e551|Biossido di silicio|antiagglomerante|min|Sabbia trattata|Evita i grumi nelle polveri.|silice
e552|Silicato di calcio|antiagglomerante|min|Silice e calcio|Evita i grumi.|
e553|Silicati di magnesio (tipo non indicato)|antiagglomerante|min|Minerali|Evitano i grumi. Senza la lettera non si sa se è talco.|
e553b|Talco|antiagglomerante|min|Minerale di magnesio e silicio|Evita che riso, caramelle e gomme si attacchino.|talco
e555|Silicato di potassio e alluminio (mica)|antiagglomerante|min|Minerale|Supporto per coloranti perlati.|
e558|Bentonite|antiagglomerante|min|Argilla|Oggi si usa solo per chiarificare il vino, non come additivo.|elenco
e559|Silicato di alluminio (caolino)|antiagglomerante|min|Argilla|Vecchio antiagglomerante.|elenco
e570|Acidi grassi|altro|veg,ani|Grassi vegetali o animali|Rivestimento e supporto per compresse e gomme.|
e572|Stearato di magnesio|antiagglomerante|veg,ani|Grassi vegetali o animali|Evita che le compresse si attacchino.|
e573|Stearato di alluminio|antiagglomerante|veg,ani,min|Grassi e alluminio|Antiagglomerante usato in altri Paesi.|elenco
e575|Glucono-delta-lattone|acidita|mic|Fermentazione del glucosio|Acidifica lentamente tofu, salumi e impasti.|
e576|Gluconato di sodio|acidita|mic|Fermentazione del glucosio|Regola l’acidità.|
e577|Gluconato di potassio|acidita|mic|Fermentazione del glucosio|Regola l’acidità.|
e578|Gluconato di calcio|acidita|mic|Fermentazione del glucosio|Rende sodi i vegetali.|
e579|Gluconato ferroso|altro|min,mic|Ferro e acido gluconico|Fissa il colore nero delle olive.|
e585|Lattato ferroso|altro|min,mic|Ferro e acido lattico|Fissa il colore nero delle olive.|
e620|Acido glutammico|sapidita|mic|Fermentazione di zuccheri|Dà il gusto umami. È anche nelle proteine del cibo.|glutammati,dose|30
e621|Glutammato monosodico|sapidita|mic|Fermentazione di zuccheri|Rende più intenso il gusto di dadi, snack e piatti pronti.|glutammati,dose,eccesso|30
e624|Glutammato di ammonio|sapidita|mic|Fermentazione di zuccheri|Esaltatore di sapidità.|glutammati,dose|30
e627|Guanilato disodico|sapidita|mic,ani|Lieviti, a volte pesce|Rafforza l’effetto del glutammato.|
e630|Acido inosinico|sapidita|ani,mic|Carne, pesce o fermentazione|Esaltatore di sapidità.|
e631|Inosinato disodico|sapidita|ani,mic|Carne, pesce o fermentazione|Rafforza l’effetto del glutammato.|
e635|5′-ribonucleotidi disodici|sapidita|mic,ani|Lieviti, carne o pesce|Miscela di E627 ed E631.|
e636|Maltolo|sapidita|sin|Sintesi. In natura è nel malto|Aroma di caramello. In Europa conta come aroma.|elenco
e640|Glicina|sapidita|sin|Sintesi. È un aminoacido|Addolcisce ed esalta il gusto.|
e641|L-leucina|altro|mic|Fermentazione. È un aminoacido|Supporto per le compresse di dolcificante.|
e650|Acetato di zinco|sapidita|sin|Sale di zinco|Ammesso solo nelle gomme da masticare.|
e900|Dimetilpolisilossano|altro|sin|Silicone|Evita la schiuma in oli e bevande.|
e901|Cera d’api|rivestimento|ani|Alveari|Rende lucide caramelle e frutta. Non è adatta ai vegani.|
e902|Cera di candelilla|rivestimento|veg|Foglie di un arbusto|Rivestimento lucido.|
e903|Cera carnauba|rivestimento|veg|Foglie di una palma brasiliana|Rivestimento lucido per caramelle e frutta.|
e904|Gommalacca|rivestimento|ani|Secrezione di un insetto|Rivestimento lucido per caramelle e agrumi. Non è adatta ai vegani.|
e905|Cera microcristallina|rivestimento|sin|Petrolio raffinato|Rivestimento per gomme, caramelle e alcuni frutti.|
e914|Cera polietilenica ossidata|rivestimento|sin|Sintesi chimica|Rivestimento per la buccia degli agrumi e altri frutti.|
e916|Iodato di calcio|altro|min|Sale di iodio|Usato altrove nelle farine.|vietato
e920|L-cisteina|altro|ani,mic|Piume o setole animali, o fermentazione|Rende più lavorabile l’impasto del pane.|
e925|Cloro|altro|min|Gas|Usato altrove per sbiancare le farine.|vietato
e927|Azodicarbonammide o carbammide (non specificato)|altro|sin|Sintesi chimica|La sigla è incompleta. La E927a non è ammessa in Europa, la E927b sì.|e927
e927b|Carbammide (urea)|altro|sin|Sintesi chimica|Ammessa solo nelle gomme senza zucchero.|
e941|Azoto|gas|min|Aria|Protegge il cibo dall’ossigeno nella confezione.|
e942|Protossido di azoto|gas|sin|Sintesi chimica|Gas che monta la panna spray.|
e943a|Butano|gas|min|Gas di petrolio|Propellente per oli spray.|
e943b|Isobutano|gas|min|Gas di petrolio|Propellente per oli spray.|
e944|Propano|gas|min|Gas di petrolio|Propellente per oli spray.|
e948|Ossigeno|gas|min|Aria|Mantiene rossa la carne confezionata.|
e949|Idrogeno|gas|min,sin|Acqua o metano|Gas per confezioni.|
e950|Acesulfame K|dolcificante|sin|Sintesi chimica|Dolcificante circa 200 volte più dolce dello zucchero, senza calorie.|omsdolc,dose|15
e951|Aspartame|dolcificante|sin|Sintesi, da due aminoacidi|Dolcificante circa 200 volte più dolce dello zucchero.|tumaspartame,fenil,omsdolc,dose|40
e952|Ciclammati|dolcificante|sin|Sintesi chimica|Dolcificante per bevande e dolcificanti da tavola.|omsdolc
e953|Isomalto|dolcificante|veg|Zucchero di barbabietola|Dolcificante con metà delle calorie dello zucchero.|lassativo
e954|Saccarina|dolcificante|sin|Sintesi chimica|Il dolcificante intenso più antico.|omsdolc
e955|Sucralosio|dolcificante|sin|Zucchero modificato con cloro|Dolcificante circa 600 volte più dolce dello zucchero.|omsdolc,dose|15
e957|Taumatina|dolcificante|veg|Frutto africano (katemfe)|Proteina molto dolce, usata anche per gli aromi.|
e960|Glicosidi steviolici (stevia)|dolcificante|veg|Foglie di stevia purificate|Dolcificante senza calorie, molto più dolce dello zucchero.|omsdolc,dose,eccesso|4
e960a|Glicosidi steviolici da stevia|dolcificante|veg|Foglie di stevia purificate|Dolcificante senza calorie, molto più dolce dello zucchero.|omsdolc,dose|4
e960c|Glicosidi steviolici prodotti con enzimi|dolcificante|veg,mic|Stevia trasformata con enzimi|Versione della stevia dal gusto meno amaro.|omsdolc,dose|4
e961|Neotame|dolcificante|sin|Sintesi, simile all’aspartame|Dolcificante migliaia di volte più dolce dello zucchero.|omsdolc
e962|Sale di aspartame e acesulfame|dolcificante|sin|Sintesi, da aspartame e acesulfame|Dolcificante che unisce E950 ed E951.|tumaspartame,fenil,omsdolc|
e963|Tagatosio|dolcificante|ani,mic|Lattosio o fermentazione|Zucchero raro con poche calorie. In Europa conta come ingrediente.|elenco
e965|Maltitolo|dolcificante|veg|Amido di mais o frumento|Dolcificante per cioccolato e dolci “senza zuccheri”.|lassativo
e967|Xilitolo|dolcificante|veg|Legno di betulla o mais|Dolcificante per gomme e caramelle.|lassativo
e968|Eritritolo|dolcificante|mic|Fermentazione del glucosio|Dolcificante quasi senza calorie.|lassativo,eritritolo,dose|500
e1100|Amilasi|enzima|mic|Fermentazione con muffe o batteri|Enzima che scompone l’amido e migliora il pane.|elenco
e1101|Proteasi|enzima|mic,veg|Fermentazione, papaia o ananas|Enzima che scompone le proteine.|elenco
e1103|Invertasi|enzima|mic|Lievito|Rende cremosi i ripieni dei cioccolatini.|
e1104|Lipasi|enzima|mic,ani|Fermentazione o tessuti animali|Enzima che scompone i grassi.|elenco
e1105|Lisozima|conservante|ani|Albume d’uovo|Conservante per formaggi stagionati come il grana.|uovo
e1200|Polidestrosio|addensante|sin|Glucosio e sorbitolo|Dà volume ai prodotti con meno zucchero. Agisce come una fibra.|
e1201|Polivinilpirrolidone|addensante|sin|Sintesi chimica|Rivestimento per compresse.|
e1202|Polivinilpolipirrolidone|addensante|sin|Sintesi chimica|Aiuta le compresse a sciogliersi.|
e1203|Alcol polivinilico|rivestimento|sin|Sintesi chimica|Rivestimento per integratori.|
e1204|Pullulano|rivestimento|mic|Fermentazione dell’amido|Pellicola per capsule e strisce per l’alito.|
e1208|Copolimero di polivinilpirrolidone e vinilacetato|rivestimento|sin|Sintesi chimica|Rivestimento per integratori.|
e1209|Copolimero di alcol polivinilico e polietilenglicole|rivestimento|sin|Sintesi chimica|Rivestimento per integratori.|
e1210|Carbomer|addensante|sin|Sintesi chimica|Addensante per integratori.|
e14xx|Amido modificato (tipo non indicato)|addensante|veg,sin|Amido di mais, tapioca, patata o frumento trattato|Addensante che resiste a cottura, gelo e acidità.|
e1400|Destrina|addensante|veg|Amido tostato|Addensante. In Europa conta come ingrediente.|elenco
e1404|Amido ossidato|addensante|veg,sin|Amido trattato|Addensante per salse e caramelle.|
e1412|Fosfato di diamido|addensante|veg,sin|Amido trattato|Addensante che resiste al calore.|
e1414|Fosfato di diamido acetilato|addensante|veg,sin|Amido trattato|Addensante che resiste a gelo e calore.|
e1420|Amido acetilato|addensante|veg,sin|Amido trattato|Addensante per salse e piatti pronti.|
e1421|Amido acetilato (vecchia sigla)|addensante|veg,sin|Amido trattato|Addensante. Oggi si usa la sigla E1420.|elenco
e1422|Adipato di diamido acetilato|addensante|veg,sin|Amido trattato|Addensante per yogurt, salse e ripieni.|
e1442|Fosfato di diamido idrossipropilato|addensante|veg,sin|Amido trattato|Addensante per dessert e salse, stabile al gelo.|
e1450|Ottenilsuccinato di amido e sodio|emulsionante|veg,sin|Amido trattato|Stabilizza bevande, aromi e salse.|
e1451|Amido acetilato ossidato|addensante|veg,sin|Amido trattato|Addensante e gelificante.|
e1505|Citrato di trietile|altro|sin|Sintesi, da acido citrico|Stabilizza l’albume in polvere e i rivestimenti.|
e1510|Etanolo (alcol)|altro|veg,mic|Fermentazione di zuccheri|Alcol usato come solvente o per conservare il pane a fette.|alcol
e1518|Triacetato di glicerile|altro|sin|Glicerolo e acido acetico|Solvente per aromi e gomme.|
e1519|Alcol benzilico|altro|sin|Sintesi chimica|Solvente per aromi.|
e1520|Glicole propilenico|altro|sin|Sintesi chimica|Solvente per aromi e coloranti, trattiene l’umidità.|dose|25
e1521|Polietilenglicole|rivestimento|sin|Sintesi chimica|Rivestimento per integratori e dolcificanti da tavola.|
`;
// Valutazioni dell'EFSA: anno.numero dell'articolo -> sigle
const EFSA = {'2009.1331': ['e102'], '2009.1329': ['e104'], '2014.3765': ['e110'], '2015.4288': ['e120'], '2009.1332': ['e122'], '2009.1328': ['e124'], '2011.1854': ['e127'], '2015.4007': ['e129'], '2013.2818': ['e131'], '2014.3768': ['e132'], '2010.1853': ['e133'], '2015.4089': ['e140'], '2015.4151': ['e141'], '2012.3030': ['e150', 'e150a', 'e150c', 'e150d'], '2011.2004': ['e150b'], '2015.3960': ['e151'], '2012.2592': ['e153'], '2014.3719': ['e155'], '2014.3492': ['e160e'], '2016.4434': ['e160a'], '2015.4318': ['e162'], '2015.4317': ['e172'], '2016.4364': ['e174'], '2016.4362': ['e175'], '2019.5626': ['e160b'], '2016.4433': ['e210', 'e211', 'e212'], '2022.7594': ['e220', 'e221', 'e222', 'e223', 'e224', 'e226', 'e227', 'e228'], '2006.314': ['e234'], '2009.1412': ['e235'], '2014.3696': ['e239'], '2015.4319': ['e242'], '2017.4787': ['e251', 'e252'], '2014.3779': ['e280', 'e281', 'e282'], '2015.4087': ['e300', 'e301'], '2015.4289': ['e304'], '2015.4247': ['e306', 'e307'], '2014.3642': ['e310'], '2016.4360': ['e315', 'e316'], '2016.4363': ['e319'], '2012.2759': ['e320'], '2012.2588': ['e321'], '2019.5674': ['e338', 'e339', 'e340', 'e341', 'e343', 'e450', 'e451', 'e452'], '2015.4090': ['e392'], '2017.5049': ['e400', 'e401', 'e404'], '2018.5238': ['e407', 'e407a'], '2017.4646': ['e410'], '2017.4789': ['e413'], '2017.4909': ['e415'], '2017.4863': ['e417'], '2015.4152': ['e432', 'e433', 'e435', 'e436'], '2016.4489': ['e444'], '2015.4088': ['e464'], '2018.5087': ['e473'], '2017.4788': ['e491', 'e492', 'e493', 'e494', 'e495'], '2019.5751': ['e508', 'e509', 'e511'], '2017.4910': ['e620', 'e621', 'e624'], '2007.615': ['e901'], '2012.2946': ['e902'], '2012.2880': ['e903'], '2013.3146': ['e905'], '2015.4145': ['e914'], '2025.9317': ['e950'], '2013.3496': ['e951'], '2026.9854': ['e955'], '2015.4290': ['e957'], '2015.4146': ['e960'], '2006.354': ['e965'], '2023.8430': ['e968'], '2018.5235': ['e1520'], '2018.5293': ['e1521'], '2017.4786': ['e250', 'e249'], '2024.8880': ['e551']};
// Parere EFSA del 2019 sui sorbati, nella copia ad accesso libero
const SORBATI = { titolo: 'EFSA, valutazione del 2019', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7009143' };
const efsaDi = Object.fromEntries(Object.entries(EFSA).flatMap(([n, sigle]) => sigle.map((s) => [s, n])));

export const ADDITIVI = RIGHE.trim().split('\n').map((riga) => {
  const [id, nome, funzione, origini, origine, cosa, effetti, dose] = riga.split('|');
  const voci = (effetti ? effetti.split(',') : []).filter((k) => k !== 'dose').map((k) => EFFETTI[k]);
  if (voci.some((x) => !x)) throw new Error(`Effetto sconosciuto in ${id}`);
  const n = efsaDi[id];
  const valutazione = n ? { titolo: `EFSA, valutazione del ${n.slice(0, 4)}`, url: `https://doi.org/10.2903/j.efsa.${n}` } : ['e200', 'e202'].includes(id) ? SORBATI : null;
  const estraneo = voci.some((x) => x.tipo === 'norma');
  return { id, sigla: id === 'e14xx' ? 'E14xx' : `E${id.slice(1)}`, nome, funzione, origini: origini.split(','), origine, cosa, effetti: voci, dose: dose ? Number(dose.replace(',', '.')) : null, valutazione,
    fonti: [...(estraneo ? [FONTI.additivi] : [FONTI.specifiche, FONTI.additivi]), ...(valutazione ? [valutazione] : [])] };
});
const perId = new Map(ADDITIVI.map((a) => [a.id, a]));
const ALIAS = { e307b: 'e307', e307c: 'e307', e440a: 'e440', e900a: 'e900', e161a: 'e161' };

/** Da "en:e322i", "E 472e" o "e14xx" alla scheda dell'additivo. */
export function daSigla(testo) {
  const m = /^(?:[a-z]{2}:)?e ?-?(\d{3,4}|14xx) ?([a-hj]?)[ivx]*$/i.exec(String(testo).trim().replace(/[()]/g, ''));
  if (!m) return null;
  const id = `e${m[1]}${m[2]}`.toLowerCase();
  return perId.get(id) || perId.get(ALIAS[id]) || perId.get(`e${m[1]}`) || null;
}

// Nomi scritti per esteso in etichetta. Vince il primo: i più specifici in alto.
const NOMI = [
  ['e407', /carrag[eh]+[ei]?n/], ['e472e', /diacetil ?-?tartaric|\bdatem\b/], ['e472b', /esteri lattici/], ['e472c', /esteri citrici/], ['e472a', /esteri acetici/], ['e475', /esteri poligliceri/], ['e473', /sucresteri|esteri di saccarosio/], ['e476', /poliricinoleato/], ['e481', /stearoil.{0,6}lattilato di sodio/], ['e482', /stearoil.{0,6}lattilato di calcio/], ['e471', /mono ?-? ?e? ?-? ?digliceridi/], ['e322', /lecitin/],
  ['e202', /sorbato di potassio|potassio sorbato/], ['e200', /acido sorbico/], ['e211', /benzoato di sodio|sodio benzoato|sodium benzoate/], ['e210', /acido benzoico/], ['e224', /metabisolfito di potassio|potassio metabisolfito/], ['e223', /metabisolfito di sodio|sodio metabisolfito/], ['e220', /anidride solforosa|biossido di zolfo/], ['e250', /nitrito di sodio|sodio nitrito/], ['e249', /nitrito di potassio/], ['e252', /nitrato di potassio|potassio nitrato|salnitro/], ['e251', /nitrato di sodio|sodio nitrato/], ['e282', /propionato di calcio/], ['e281', /propionato di sodio/], ['e235', /natamicina/], ['e234', /\bnisina/], ['e1105', /lisozima/], ['e262', /acetat[oi] di sodio|diacetato/], ['e260', /acido acetico/], ['e261', /acetat[oi] di potassio/],
  ['e301', /ascorbato di sodio|sodio ascorbato/], ['e316', /(er|is)i?t?o(rb|asc).{0,8}ato di sodio|eritorbato/], ['e315', /acido eritorbico/], ['e300', /acido l? ?-? ?ascorbico/], ['e304', /palmitato di ascorbile|ascorbil palmitato/], ['e306', /estratt[oi] ricc[oi] (in|di) tocoferol/], ['e307', /alfa ?-?tocoferolo/], ['e392', /estratt[oi] di rosmarino/],
  ['e330', /acido citrico/], ['e331', /citrat[oi] (tri)?(di sodio|sodico)|sodio citrato/], ['e332', /citrat[oi] (tri)?(di potassio|potassico)/], ['e333', /citrat[oi] (tri)?(di calcio|calcico)|calcio citrato/], ['e270', /acido lattico/], ['e325', /lattato di sodio/], ['e326', /lattato di potassio/], ['e327', /lattato di calcio/], ['e296', /acido (dl ?-? ?)?malico/], ['e334', /acido (l ?\(?\+?\)? ?-? ?)?tartarico/], ['e336', /tartrat[oi] (di potassio|monopotassico)|cremor ?tartaro/], ['e338', /acido (orto)?fosforico/],
  ['e450', /\b(di|piro)fosfat/], ['e451', /trifosfat/], ['e452', /polifosfat/], ['e341', /fosfat[oi] (mono|di|tri)?-?(di )?calci/], ['e340', /fosfat[oi] (mono|di|tri)?-?(di )?potassi/], ['e339', /fosfat[oi] (mono|di|tri)?-?(di )?sodi/],
  ['e500', /bicarbonato di sodio|carbonat[oi] (acido )?di sodio|carbonato acido di sodio|natriumcarbonat|carbonates? de sodium|sodium (bi)?carbonate/], ['e503', /bicarbonato d.ammonio|carbonat[oi] (acido )?(di |d.)ammonio/], ['e501', /carbonat[oi] (acido )?di potassio/], ['e170', /carbonato di calcio|calcio carbonato|calcium carbonate|carbonate de calcium/], ['e504', /carbonat[oi] di magnesio/], ['e509', /cloruro di calcio/], ['e511', /cloruro di magnesio|nigari/], ['e508', /cloruro di potassio/], ['e516', /solfato di calcio/], ['e524', /idrossido di sodio/], ['e575', /glucono ?-? ?(delta|d) ?-? ?lattone/], ['e579', /gluconato ferroso/],
  ['e415', /xant[ah]*n/], ['e412', /gomma (di )?guar|farina di (semi di )?guar/], ['e410', /(semi|gomma) (di |d.)?carrub/], ['e414', /gomma arabica|gomma d.acacia/], ['e418', /gellan/], ['e417', /gomma di tara|\btara\b/], ['e440', /pectin/], ['e401', /alginato di sodio/], ['e406', /agar/], ['e425', /gomma (di )?konjac|glucomannano/], ['e466', /carbossi ?-?metil ?-?cellulosa/], ['e464', /idrossi ?-?propil ?-?metil ?-?cellulosa/], ['e461', /metil ?-?cellulosa/], ['e460', /\bcellulosa/], ['e14xx', /amid[oi] (?!.*non modificat).{0,20}modificat/],
  ['e621', /glutammato monosodico|glutammato di sodio/], ['e627', /guanilato/], ['e631', /inosinato/], ['e635', /ribonucleotid/],
  ['e951', /aspartame/], ['e950', /acesulfame/], ['e955', /sucralosio/], ['e954', /saccarin/], ['e952', /ciclammat/], ['e960', /glicosidi steviolici|glicosidi dello steviolo/], ['e965', /maltitol/], ['e967', /xilitol/], ['e968', /eritritol/], ['e420', /sorbitol/], ['e421', /mannitol/], ['e953', /isomalt(o|olo)?\b/], ['e422', /glicerol|glicerina/], ['e1200', /polidestrosio/],
  ['e150d', /caramello solfito ?-? ?ammoniacale/], ['e150c', /caramello ammoniacale/], ['e150a', /caramello semplice/], ['e160a', /(beta|β) ?-? ?carotene|\bcaroten[ei]\b/], ['e160b', /annatto|norbixina|bixina/], ['e160c', /estratto di papri[ck]a|capsantina/], ['e160d', /licopene/], ['e161b', /luteina/], ['e100', /curcumina/], ['e120', /carminio|cocciniglia(?! a\b)/], ['e163', /antocian/], ['e162', /rosso di (barbabietola|bietola)/], ['e141', /clorofill.{0,20}ram/], ['e140', /clorofill/], ['e153', /carbone vegetale/], ['e171', /biossido di titanio/], ['e172', /ossid[oi] di ferro/],
  ['e901', /cera d.api/], ['e903', /cera (di )?carnauba/], ['e904', /gomma ?lacca/], ['e551', /(bi|di)ossido di silicio/], ['e553b', /\btalco\b/], ['e570', /^acidi grassi$/], ['e470b', /sali di magnesio degli acidi grassi/], ['e572', /stearato di magnesio/], ['e535', /ferrocianuro di sodio/], ['e536', /ferrocianuro di potassio/], ['e920', /cisteina/], ['e290', /anidride carbonica/], ['e941', /^azoto$/], ['e428', /gelatina (alimentare|di (suino|bovino|maiale)|suina|bovina)|^gelatina$/],
].map(([id, r]) => [id, new RegExp(r.source, 'i')]);

/** Additivo citato in una voce dell'etichetta, per sigla o per nome. */
export function trovaAdditivo(testo) {
  const t = String(testo);
  const m = /\bE ?-?(\d{3,4}) ?([a-f]?)(?:i{1,3}|iv|v)?\b/i.exec(t);
  const a = m && daSigla(`e${m[1]}${m[2]}`);
  if (a) return a;
  if (t.length > 80) return null; // più ingredienti in una voce sola: non si può scegliere
  const n = NOMI.find(([, r]) => r.test(t));
  return n ? perId.get(n[0]) : null;
}
