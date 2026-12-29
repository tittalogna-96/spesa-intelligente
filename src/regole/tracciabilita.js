import { FONTI } from './fonti.js';
import { METODI_UOVA } from './allevamento.js';

const S = 'Obbligatorio'; const N = 'Facoltativo'; const T = 'Decreto italiano';
export const NOTA_DECRETI = 'I decreti italiani sull’origine di latte, pasta, riso, pomodoro e salumi valgono fino al 31 dicembre 2026. Al 29 dicembre 2026 non abbiamo trovato una proroga: dal 2027 queste indicazioni potrebbero non essere più obbligatorie. Sono esclusi, tra gli altri, i prodotti DOP e IGP.';

export const ZONE_FAO = {
  18: 'Mar Artico', 21: 'Atlantico nord-occidentale', 27: 'Atlantico nord-orientale', 31: 'Atlantico centro-occidentale', 34: 'Atlantico centro-orientale',
  37: 'Mediterraneo e Mar Nero', 41: 'Atlantico sud-occidentale', 47: 'Atlantico sud-orientale', 48: 'Atlantico antartico', 51: 'Oceano Indiano occidentale', 57: 'Oceano Indiano orientale',
  58: 'Oceano Indiano antartico', 61: 'Pacifico nord-occidentale', 67: 'Pacifico nord-orientale', 71: 'Pacifico centro-occidentale', 77: 'Pacifico centro-orientale', 81: 'Pacifico sud-occidentale', 87: 'Pacifico sud-orientale', 88: 'Pacifico antartico',
};
export const ZONE_MED = {
  '37.1.1': 'Baleari', '37.1.2': 'Golfo del Leone', '37.1.3': 'Mar di Sardegna', '37.2.1': 'Mar Adriatico', '37.2.2': 'Mar Ionio',
  '37.3.1': 'Mar Egeo', '37.3.2': 'Levante', '37.4.1': 'Mar di Marmara', '37.4.2': 'Mar Nero', '37.4.3': 'Mar d’Azov',
};
// Le sette categorie del regolamento 1379/2013, allegato III.
export const ATTREZZI = [
  { nome: 'Ami e palangari', testo: /\bam[oi]\b.*palangar|palangar|lenz[ae]|\bcanna\b|\bcanne\b/i,
    come: 'Lenze con uno o molti ami. Comprende la pesca a canna.', mare: 'Quasi nessun contatto con il fondale. I palangari lunghi possono catturare anche squali, tartarughe e uccelli marini. La canna prende un pesce alla volta.',
    qualita: 'Di solito la migliore: negli studi sul merluzzo la carne risulta meno danneggiata rispetto alle reti da imbrocco.', fonti: [FONTI.tipiPesca, FONTI.qualitaImbrocco] },
  { nome: 'Nasse e trappole', testo: /\bnass[ae]\b|trappol/i,
    come: 'Gabbie con esca posate sul fondo, per polpi, gamberi, astici e granchi.', mare: 'Poco impatto diretto. Se si perdono possono continuare a catturare animali per anni.',
    qualita: 'In genere buona: gli animali restano spesso vivi fino al recupero.', fonti: [FONTI.tipiPesca, FONTI.impattoAttrezzi] },
  { nome: 'Reti da circuizione e da raccolta', testo: /circuizione|cianciol|lampar/i,
    come: 'Una rete circonda il banco e si chiude dal basso. Tipica di tonno, acciughe e sardine.', mare: 'Non tocca il fondale in mare aperto. Le catture accidentali dipendono da come si attirano i pesci.',
    qualita: 'Variabile. In genere peggiora con catture molto grandi, perché i pesci si schiacciano.', fonti: [FONTI.tipiPesca] },
  { nome: 'Reti da imbrocco e analoghe', testo: /imbrocco|tremagl|reti da posta/i,
    come: 'Reti ferme in cui il pesce resta impigliato. Comprende tremagli e reti da posta.', mare: 'Contatto limitato con il fondale. Le reti perse continuano a intrappolare animali: è la “pesca fantasma”.',
    qualita: 'Spesso più bassa: più segni della rete, lividi e filetti scoloriti. Peggiora se la rete resta in acqua a lungo.', fonti: [FONTI.impattoAttrezzi, FONTI.qualitaImbrocco] },
  { nome: 'Sciabiche', testo: /sciabic/i,
    come: 'Reti calate ad arco e tirate con cavi verso la riva o la barca.', mare: 'Toccano il fondale, soprattutto quando si recuperano.',
    qualita: 'In uno studio norvegese sul merluzzo è tra le più basse, insieme alle reti da imbrocco.', fonti: [FONTI.qualitaAttrezzi, FONTI.pesce] },
  { nome: 'Reti da traino', testo: /traino|strascico|volante/i,
    come: 'Una rete a sacco trainata da una o due barche. A strascico lavora sul fondo, pelagica a mezz’acqua.', mare: 'Lo strascico può danneggiare i fondali e cattura molte specie non volute. La versione pelagica non tocca il fondo. L’etichetta spesso non dice quale delle due sia.',
    qualita: 'Rischio alto di ferite e schiacciamento, che cresce con la quantità nella rete.', fonti: [FONTI.strascico, FONTI.qualitaTraino] },
  { nome: 'Draghe', testo: /\bdrag(a|he)\b/i,
    come: 'Telai rigidi che raschiano il fondale, per vongole e capesante.', mare: 'Contatto diretto e pesante con il fondale. L’effetto dipende dal tipo di fondo: la sabbia recupera più in fretta.',
    qualita: 'Non abbiamo trovato studi da citare.', fonti: [FONTI.tipiPesca, FONTI.impattoAttrezzi] },
];

// Guida generale. `righe` = cosa cercare in etichetta; `blocchi` = approfondimenti
// (chiuso: si apre con un clic); `marchi` = id delle certificazioni da spiegare.
export const GUIDA = [
  { id: 'tutti', nome: 'Tutti i prodotti', intro: 'Ogni azienda deve sapere da chi ha comprato e a chi ha venduto. In etichetta ne vedi solo una parte.', righe: [
    ['Lotto', 'La sigla che individua la partita, spesso preceduta da “L”. È quella che serve nei richiami dal mercato.', S],
    ['Bollo ovale', 'Su carne, pesce, latte e prodotti a base di uova. Contiene la sigla del Paese (IT), il numero dello stabilimento e CE. Indica l’ultimo stabilimento che ha lavorato o confezionato, non da dove viene l’animale.', S],
    ['Origine dell’ingrediente primario', 'Se il prodotto si presenta come italiano ma l’ingrediente principale viene da un altro Paese, va scritto.', S],
    ['Quantità degli ingredienti', 'Gli ingredienti sono in ordine di peso. La percentuale è obbligatoria per quelli messi in evidenza nel nome o nelle immagini, per esempio le nocciole in una crema alle nocciole.', S],
    ['Scadenza', '“Da consumare entro” riguarda la sicurezza: dopo quella data non va mangiato. “Preferibilmente entro” riguarda la qualità: dopo può perdere sapore o consistenza.', S],
  ], fonti: [FONTI.tracciabilita, FONTI.stabilimento, FONTI.primario, FONTI.etichette] },

  { id: 'uova', nome: 'Uova', intro: 'Ogni uovo fresco ha un codice sul guscio. Ecco cosa vuol dire, pezzo per pezzo.', codice: [
    ['2', 'Allevamento', '0 biologico, 1 all’aperto, 2 a terra, 3 in gabbia.'],
    ['IT', 'Paese', 'Dove è stato deposto l’uovo. IT è l’Italia, FR la Francia, ES la Spagna, PL la Polonia.'],
    ['001', 'Comune', 'Codice ISTAT del comune dell’allevamento. Può avere tre cifre, oppure sei se comprende la provincia.'],
    ['TO', 'Provincia', 'Sigla della provincia: TO è Torino, FC Forlì-Cesena, VR Verona.'],
    ['036', 'Azienda', 'Numero dell’allevamento in quel comune. Può seguire una lettera o un numero per il gruppo di galline.'],
  ], righe: [
    ['Codice sul guscio', 'Obbligatorio su ogni uovo di categoria A. Il metodo di allevamento va scritto per esteso anche sulla confezione.', S],
    ['Categoria A o B', 'A sono le uova fresche che compri. B sono di seconda qualità, destinate all’industria.', S],
    ['“Extra” o “extra fresche”', 'Solo nei primi 9 giorni dalla deposizione, con la data di deposizione sulla confezione. È l’indicazione più utile sulla freschezza.', N],
    ['Termine minimo di conservazione', 'Al massimo 28 giorni dalla deposizione. Contando all’indietro capisci quando è stato deposto l’uovo.', S],
    ['Peso', 'S sotto i 53 g, M da 53 a 63, L da 63 a 73, XL da 73 in su.', S],
    ['Centro di imballaggio', 'Il codice dell’azienda che ha confezionato, per esempio IT 000000. Non è l’allevamento.', S],
  ], blocchi: [
    { titolo: 'Cosa cambia per la gallina', righe: [
      ['0, biologico', 'Al massimo 6 galline per metro quadro al coperto, almeno 4 m² all’aperto per ciascuna e mangime biologico.'],
      ['1, all’aperto', 'Al massimo 9 galline per metro quadro al coperto e almeno 4 m² all’aperto per ciascuna.'],
      ['2, a terra', 'Al massimo 9 galline per metro quadro in un capannone. Non escono mai.'],
      ['3, in gabbia', 'Almeno 750 cm² per gallina, poco più di un foglio A4, con nido e posatoio.'],
    ], fonti: [FONTI.galline, FONTI.gallineSpazi] },
    { titolo: 'Incide sulla qualità?', testo: 'Il codice racconta come vive la gallina, non quanto è fresco l’uovo. Per la freschezza guarda la data. Il colore del guscio dipende dalla razza e quello del tuorlo soprattutto dal mangime: nessuno dei due indica un uovo migliore.' },
  ], marchi: ['bio', 'aperto', 'terra', 'benessere', 'no-antibiotici'], fonti: [FONTI.uova] },

  { id: 'pesce', nome: 'Pesce e prodotti ittici', intro: 'Queste informazioni servono per il pesce fresco, congelato o affumicato. Per il pesce in scatola e i piatti pronti molte sono facoltative.', righe: [
    ['Specie', 'Nome commerciale e nome scientifico, per esempio sgombro, Scomber scombrus. Il nome scientifico evita gli scambi tra specie simili.', S],
    ['Metodo di produzione', '“Pescato” vuol dire in mare, “pescato in acque dolci” in laghi o fiumi, “allevato” da acquacoltura.', S],
    ['Zona', 'Per il pescato in mare la zona FAO, con la sottozona per Mediterraneo e Atlantico nord-orientale. Per le acque dolci il lago o fiume e il Paese. Per l’allevato il Paese.', S],
    ['Attrezzo di pesca', 'Una delle sette categorie spiegate qui sotto.', S],
    ['Scongelato', 'Va scritto se il pesce è stato congelato e poi scongelato. Non va ricongelato. Fanno eccezione, tra gli altri, i prodotti affumicati, salati o cotti.', S],
    ['Data di congelamento', 'Per i prodotti congelati non trasformati: giorno, mese e anno.', S],
    ['Data di cattura o di sbarco', 'Quando c’è, è l’indicazione migliore sulla freschezza.', N],
    ['Molluschi vivi', 'Cozze e vongole devono avere la data di imballaggio ed essere vendute vive e chiuse.', S],
  ], blocchi: [
    { titolo: 'Pescato, acque dolci o allevato: cosa cambia', righe: [
      ['Pescato in mare', 'Vive libero e mangia ciò che trova. L’impatto dipende dallo stato della specie e dall’attrezzo. Grandi predatori come tonno e pesce spada accumulano più mercurio: bambini e donne in gravidanza dovrebbero preferire pesci piccoli.'],
      ['Pescato in acque dolci', 'Viene da laghi e fiumi, spesso da piccola pesca. Il nome del lago o del fiume dice molto: controlla che ci sia.'],
      ['Allevato', 'Disponibile tutto l’anno. Contano la densità delle vasche, i farmaci e il mangime, che per salmone e orata contiene anche pesce pescato. In etichetta queste cose non si leggono: aiutano ASC e biologico.'],
    ], fonti: [FONTI.mercurio, FONTI.asc] },
    { titolo: 'Gli attrezzi di pesca e come incidono', attrezzi: true },
    { titolo: 'Tutte le zone FAO', chiuso: true, testo: 'La zona non dice se il pesce è buono. Dice da quale mare viene, quanto ha viaggiato e di quale popolazione fa parte. La stessa specie può essere abbondante in una zona e sfruttata troppo in un’altra.', zone: true, fonti: [FONTI.zoneFao] },
  ], marchi: ['msc', 'asc', 'friend-sea', 'dolphin', 'canna', 'bio'], fonti: [FONTI.pesce, FONTI.guidaPesce] },

  { id: 'carni', nome: 'Carni e salumi', intro: 'Le regole cambiano per specie. Il bovino è il più tracciato.', righe: [
    ['Bovino', 'Paese di nascita, allevamento, macellazione e sezionamento, con il numero del macello e del laboratorio. Un codice permette di risalire all’animale o al gruppo.', S],
    ['Suino, pollame, ovino e caprino', '“Allevato in” e “macellato in”. “Origine: Italia” si può scrivere solo se l’animale è nato, allevato e macellato in Italia. Vale per la carne fresca o congelata.', S],
    ['Salumi di maiale', 'Paese di nascita, di allevamento e di macellazione del suino.', T],
    ['Età del bovino', 'Vitello sotto gli 8 mesi, vitellone da 8 a meno di 12. Sopra è bovino adulto. Per i primi due l’età va scritta.', S],
    ['Sistema di allevamento', 'Per il pollame ci sono termini protetti, spiegati qui sotto. Per le altre carni cerca il biologico o la certificazione SQNBA.', N],
    ['Alimentazione', 'Raramente indicata. Se c’è, per il pollame deve rispettare percentuali minime.', N],
    ['Razza, sesso, frollatura', 'Informazioni volontarie. “Scottona” indica una femmina giovane che non ha partorito.', N],
  ], blocchi: [
    { titolo: 'Come leggere i Paesi', righe: [
      ['Nato, allevato e macellato nello stesso Paese', 'Filiera corta e più facile da controllare. Può essere riassunta con “Origine”.'],
      ['Nato in un Paese, allevato in un altro', 'L’animale è stato trasportato vivo, spesso per l’ingrasso. È frequente per i bovini.'],
      ['Macellato in un Paese diverso', 'Un altro viaggio da vivo, che pesa sul benessere dell’animale.'],
    ] },
    { titolo: 'Forme di allevamento del pollame', righe: [
      ['Estensivo al coperto', 'Al chiuso, con meno animali: per i polli fino a 15 per metro quadro. Macellazione da 56 giorni in su.'],
      ['All’aperto', 'Come sopra, più uno spazio esterno con vegetazione per almeno metà della vita. Mangime con almeno il 70% di cereali.'],
      ['Rurale all’aperto', 'Razze a crescita lenta, densità più bassa, uscita all’aperto da giovani. Macellazione da 81 giorni in su.'],
      ['Rurale in libertà', 'Come il precedente, con spazio esterno illimitato durante il giorno.'],
      ['Nessuna di queste diciture', 'Non hai garanzie oltre ai minimi di legge. “Allevato a terra” per i polli da carne descrive la norma, non un vantaggio.'],
    ], fonti: [FONTI.pollame] },
    { titolo: 'Cosa vuol dire l’alimentazione dichiarata', righe: [
      ['Alimentato con il … % di cereali', 'Almeno il 65% del mangime per gran parte dell’ingrasso.'],
      ['Un cereale specifico', 'Almeno il 35%, che sale al 50% per il mais.'],
      ['Leguminose o foraggi verdi', 'Almeno il 5%.'],
      ['Biologico', 'Tutto il mangime segue le regole del biologico, senza OGM.'],
    ], fonti: [FONTI.pollame, FONTI.bio] },
  ], marchi: ['bio', 'sqnba', 'benessere', 'aperto', 'no-antibiotici', 'dop', 'igp'], fonti: [FONTI.guidaBovini, FONTI.carni, FONTI.diciture] },

  { id: 'latte', nome: 'Latte e formaggi', intro: 'Conta dove è stato munto l’animale, dove il latte è stato lavorato e quale trattamento ha subìto.', righe: [
    ['Paese di mungitura', 'Dove è stato munto il latte.', T],
    ['Paese di condizionamento o trasformazione', 'Dove il latte è stato confezionato o è diventato formaggio. Se coincide con la mungitura basta “Origine del latte”.', T],
    ['Zona di mungitura', 'Sul latte fresco, quando si può dimostrare la provenienza fino alle stalle.', S],
    ['Trattamento termico', 'Fresco, pastorizzato, microfiltrato o UHT. Vedi sotto cosa cambia.', S],
    ['Prodotto di montagna', 'Animali allevati in zone di montagna. Anche la trasformazione avviene lì, con alcune deroghe. Ha un logo dedicato.', N],
    ['Alimentazione degli animali', 'Raramente indicata. “Latte fieno” e biologico sono le diciture che danno garanzie.', N],
  ], blocchi: [
    { titolo: 'I tipi di latte e cosa cambia', righe: [
      ['Crudo', 'Nessun trattamento. Va bollito prima di berlo e venduto entro 3 giorni dalla mungitura.'],
      ['Fresco pastorizzato', 'Scaldato a 72–78 °C per 15–20 secondi, entro 48 ore dalla mungitura. Dura 6 giorni in frigorifero. Almeno il 14% delle proteine sono sieroproteine rimaste intatte: più ce ne sono, più il trattamento è stato delicato.'],
      ['Fresco alta qualità', 'Come il fresco, ma il latte di partenza rispetta requisiti più severi di igiene e composizione, con controlli periodici sulle stalle.'],
      ['Pastorizzato microfiltrato', 'Filtrato per togliere i batteri e poi pastorizzato. Dura fino a circa 20 giorni.'],
      ['Pastorizzato (senza “fresco”)', 'Trattamento più intenso: bastano l’11% di sieroproteine intatte. Spesso sta nello stesso banco del fresco.'],
      ['UHT', 'Riscaldato molto e per pochi secondi. Si conserva per mesi fuori dal frigorifero, con un sapore più cotto.'],
    ], fonti: [FONTI.guidaLatte, FONTI.tipiLatte, FONTI.leggeLatte] },
    { titolo: 'Nei formaggi', righe: [
      ['Latte crudo', 'Conserva i batteri del latte e dà sapori più complessi. Se è fresco o poco stagionato può contenere batteri pericolosi: è sconsigliato sotto i 5 anni, in gravidanza, agli anziani e a chi ha difese immunitarie basse.'],
      ['Caglio', 'Può essere animale, vegetale o microbico. L’etichetta spesso scrive solo “caglio”: chi è vegetariano deve cercare la dicitura.'],
      ['Formaggio fuso, preparazioni', 'Se negli ingredienti trovi sali di fusione o polifosfati non è un formaggio semplice, ma un prodotto rilavorato.'],
    ], fonti: [FONTI.latteCrudo, FONTI.additivi] },
  ], marchi: ['dop', 'igp', 'stg', 'bio', 'fieno', 'sqnba'], fonti: [FONTI.origineItalia, FONTI.diciture, FONTI.montagna, FONTI.guidaLatte] },

  { id: 'farine', nome: 'Farine, pasta e riso', intro: 'Sulla pasta secca l’origine del grano va indicata. Per la farina non c’è un obbligo specifico, quindi spesso manca.', righe: [
    ['Origine della farina', 'L’origine del grano è una scelta del produttore, salvo quando il prodotto si presenta come italiano e il grano non lo è.', N],
    ['Tipo di farina', '00, 0, 1, 2 o integrale. Indica quanto è raffinata.', S],
    ['Pasta secca di grano duro', 'Paese di coltivazione del grano e Paese di molitura, cioè dove è stato macinato.', T],
    ['Riso', 'Paese di coltivazione, di lavorazione e di confezionamento.', T],
  ], blocchi: [
    { titolo: 'I tipi di farina di grano tenero', testo: 'Le ceneri sono i minerali che restano bruciando la farina: più sono alte, più crusca e germe ci sono, quindi più fibre. Le proteine formano il glutine: più ce ne sono, meglio regge le lunghe lievitazioni.', righe: [
      ['00', 'La più raffinata. Ceneri fino a 0,55%, proteine almeno 9%.'],
      ['0', 'Ceneri fino a 0,65%, proteine almeno 11%.'],
      ['1', 'Ceneri fino a 0,80%, proteine almeno 12%.'],
      ['2', 'Semi-integrale. Ceneri fino a 0,95%, proteine almeno 12%.'],
      ['Integrale', 'Con crusca. Ceneri da 1,30 a 1,70%, proteine almeno 12%.'],
      ['Semola di grano duro', 'Da un grano diverso, per pasta e alcuni pani. Ceneri fino a 0,90%, proteine almeno 10,5%.'],
    ], fonti: [FONTI.tipiFarine] },
    { titolo: 'Coltivazione e molitura: perché leggerle entrambe', testo: '“Molitura: Italia” vuol dire solo che il grano è stato macinato in Italia. Può essere stato coltivato altrove. Un grano straniero non è di per sé peggiore, ma viaggia di più. La frase “UE e non UE” è legale e dice molto poco.' },
  ], marchi: ['bio', 'sqnpi', 'residuo-zero', 'igp', 'no-ogm'], fonti: [FONTI.primario, FONTI.diciture, FONTI.origineItalia] },

  { id: 'confetture', nome: 'Marmellate e confetture', intro: 'Dal 14 giugno 2026 la frutta minima è aumentata, ma puoi trovare ancora vasetti prodotti prima.', righe: [
    ['Quantità di frutta', 'Cerca “frutta utilizzata: … g per 100 g”. È il numero più utile per confrontare due vasetti.', S],
    ['Zuccheri aggiunti', 'Zucchero, sciroppi o succhi concentrati nella lista degli ingredienti. Se lo zucchero è al primo posto, ce n’è più della frutta.', S],
    ['Origine della frutta', 'Non è obbligatoria, salvo quando l’etichetta suggerisce un’origine diversa da quella reale.', N],
  ], blocchi: [
    { titolo: 'I nomi e cosa garantiscono', righe: [
      ['Confettura', 'Almeno 45 g di frutta per 100 g. Prima del 14 giugno 2026 erano 35.'],
      ['Confettura extra', 'Almeno 50 g di frutta per 100 g. Prima erano 45.'],
      ['Marmellata', 'Nella norma europea è quella di agrumi. Dal 2024 l’Unione europea permette ai singoli Paesi di usare la parola anche per altra frutta.'],
      ['Composta, preparazione di frutta', 'Non sono nomi definiti dalla direttiva sulle confetture. Spesso hanno più frutta e meno zucchero, ma va controllato in etichetta.'],
    ], fonti: [FONTI.confetture, FONTI.confettureIt] },
    { titolo: 'Senza zuccheri aggiunti: come leggerlo', testo: 'La dicitura vieta di aggiungere zuccheri e altri alimenti usati per dolcificare. Restano gli zuccheri della frutta, e l’etichetta lo deve dire. Il totale è nella tabella nutrizionale, alla voce “di cui zuccheri”. Attenzione a succo d’uva o di mela concentrato: dolcifica come lo zucchero, e qui lo segnaliamo in viola.', fonti: [FONTI.senzaZuccheri] },
  ], marchi: ['bio', 'dop', 'igp', 'fairtrade'], fonti: [FONTI.confetture, FONTI.primario] },
];

/* ---------- cosa risulta per il singolo prodotto ---------- */
const PAESI = { italy: 'Italia', 'european-union': 'Unione europea', 'european-union-and-non-european-union': 'UE e non UE', 'non-european-union': 'non UE', france: 'Francia', germany: 'Germania', spain: 'Spagna', 'united-states': 'Stati Uniti', greece: 'Grecia', norway: 'Norvegia', india: 'India', austria: 'Austria', peru: 'Perù', turkey: 'Turchia', netherlands: 'Paesi Bassi', ecuador: 'Ecuador', belgium: 'Belgio', brazil: 'Brasile', thailand: 'Thailandia', argentina: 'Argentina', chile: 'Cile', 'united-kingdom': 'Regno Unito', poland: 'Polonia', sicily: 'Sicilia', china: 'Cina', vietnam: 'Vietnam', canada: 'Canada', romania: 'Romania', morocco: 'Marocco', 'south-africa': 'Sudafrica', 'dominican-republic': 'Repubblica Dominicana', hungary: 'Ungheria', europe: 'Europa', tunisia: 'Tunisia', egypt: 'Egitto', albania: 'Albania', scotland: 'Scozia', ireland: 'Irlanda', switzerland: 'Svizzera', portugal: 'Portogallo', denmark: 'Danimarca', 'pacific-ocean': 'Oceano Pacifico', 'atlantic-ocean': 'Oceano Atlantico', 'indian-ocean': 'Oceano Indiano', 'northeast-pacific-ocean': 'Pacifico nord-orientale', 'west-central-pacific-ocean': 'Pacifico centro-occidentale', 'northeast-atlantic-ocean': 'Atlantico nord-orientale', 'mediterranean-sea': 'Mediterraneo', 'mediterranean-and-black-sea': 'Mediterraneo e Mar Nero' };
const bello = (t) => { const s = String(t).replace(/^[a-z]{2}:/, ''); return PAESI[s.toLowerCase()] || s.replace(/-/g, ' '); };
const LUOGO = '(italia|francia|germania|austria|spagna|polonia|grecia|romania|ungheria|olanda|paesi bassi|belgio|danimarca|irlanda|slovenia|canada|australia|stati uniti|usa|norvegia|scozia|cile|ecuador|vietnam|turchia|marocco|(?:altri )?paesi (?:dell.)?ue(?: e non ue)?|ue e non ue|non ue|ue\\b|unione europea)';
const dopo = (testo, chiave) => new RegExp(`(?:${chiave})[^.;]{0,35}?${LUOGO}`, 'i').exec(testo)?.[1]?.toLowerCase().replace(/\bue\b/g, 'UE').replace(/^./, (x) => x.toUpperCase()).replace('Usa', 'Stati Uniti') || null;

/** "FAO 37.2.1" diventa anche "Mar Adriatico" */
function nomeZona(testo) {
  const m = /\b(\d{2})(\.\d(?:\.\d)?)?\b/.exec(testo || '');
  const nome = m && (ZONE_MED[m[0]] || ZONE_FAO[m[1]]);
  return nome && !testo.toLowerCase().includes(nome.toLowerCase()) ? nome : '';
}

/** Righe [voce, valore | null, spiegazione]. null = non risulta dai dati, non "manca in etichetta". */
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
    const attrezzo = ATTREZZI.find((x) => x.testo.test(t));
    return { guida: 'pesce', righe: [['Pescato o allevato', a?.luogo === 'allevato' ? 'Allevato' : a?.luogo === 'mare' ? (dolce ? 'Pescato in acque dolci' : 'Pescato') : null], ['Zona o Paese', zona || origini, nomeZona(zona)],
      ['Attrezzo di pesca', attrezzo?.nome || null, attrezzo ? `${attrezzo.mare} Qualità: ${attrezzo.qualita.replace(/^./, (x) => x.toLowerCase())}` : ''], ['Certificazioni', nomi]] };
  }
  if (g === 'carne' || g === 'salumi') return { guida: 'carni', righe: [['Nato in', dopo(t, 'nat[oaie]\\b|nascita')], ['Allevato in', dopo(t, 'allevat\\w+|paese di allevamento')], ['Macellato in', dopo(t, 'macellat\\w+|macellazione')], ['Origine della carne', dopo(t, 'origine') || origini], ['Sistema di allevamento', metodo], ['Alimentazione degli animali', mangime], ['Certificazioni', nomi]] };
  if (g === 'latticini' || g === 'formaggi') return { guida: 'latte', righe: [['Paese di mungitura', dopo(t, 'mungitura|origine del latte|latte munto')], ['Paese di trasformazione', dopo(t, 'trasformazione|condizionamento')], ['Origine degli ingredienti', origini], ['Prodotto di montagna', montagna], ['Sistema di allevamento', metodo], ['Alimentazione degli animali', mangime], ['Certificazioni', nomi]] };
  if (g === 'confetture') {
    const frutta = /frutta (?:utilizzata|usata)?[^\d]{0,12}(\d{2,3}(?:[.,]\d+)?) ?(?:g|%)/i.exec(t)?.[1];
    return { guida: 'confetture', righe: [['Frutta utilizzata', frutta ? `${frutta} g per 100 g` : null], ['Tipo', /extra/i.test(p.nome) || /extra-jams/.test(tag) ? 'Extra' : null], ['Zuccheri aggiunti', v.zuccheri.presenti == null ? null : v.zuccheri.presenti ? v.zuccheri.voci.map((x) => x.testo).slice(0, 3).join(', ') : 'Nessuno riconosciuto'], ['Origine degli ingredienti', origini], ['Certificazioni', nomi]] };
  }
  if (g === 'farine') {
    const tipo = /\b(integrale)\b/i.exec(p.nome)?.[1] || /tipo\W{0,3}(00|0|1|2)\b|\b(00|0)\b/i.exec(`${p.nome} ${t}`)?.slice(1).find(Boolean);
    const riga = tipo && GUIDA.find((x) => x.id === 'farine').blocchi[0].righe.find(([k]) => k.toLowerCase() === tipo.toLowerCase());
    return { guida: 'farine', righe: [['Tipo', tipo ? tipo.replace(/^./, (x) => x.toUpperCase()) : null, riga?.[1]], ['Paese di coltivazione', dopo(t, 'coltivazione|coltivat\\w+|origine del grano')], ['Paese di molitura', dopo(t, 'molitura')], ['Origine degli ingredienti', origini], ['Certificazioni', nomi]] };
  }
  if (g === 'cereali') return { guida: 'farine', righe: [['Paese di coltivazione', dopo(t, 'coltivazione|coltivat\\w+|origine del (?:grano|riso)')], ['Paese di molitura', dopo(t, 'molitura')], ['Origine degli ingredienti', origini], ['Certificazioni', nomi]] };
  return { guida: 'tutti', righe: [['Origine degli ingredienti', origini || dopo(t, 'origine')], ['Certificazioni', nomi]] };
}
