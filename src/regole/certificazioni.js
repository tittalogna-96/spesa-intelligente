import { FONTI } from './fonti.js';

// Certificazioni e diciture riconosciute.
// tipo: 'certificazione' = c'è un disciplinare e qualcuno che controlla;
//       'dichiarazione'  = lo afferma il produttore.
// ambiente = punti aggiunti quando l'impatto è stimato (vedi punteggio.js).
export const CERTIFICAZIONI = [
  { id: 'bio', fonte: FONTI.bio, nome: 'Biologico UE', sigla: 'BIO', tipo: 'certificazione', temi: ['ambiente', 'animali'], ambiente: 15,
    tag: /^(organic|organic-(chicken-)?eggs|eu-organic|it-bio-\d+|.*-bio-\d+|biologico|bio|ab-agriculture-biologique|eu-organic-.*|.*organic-certification.*)$/,
    significa: 'Almeno il 95% degli ingredienti agricoli viene da agricoltura biologica: niente pesticidi e concimi chimici di sintesi, niente OGM. Gli animali hanno più spazio, accesso all’aperto quando possibile e mangime biologico.',
    limiti: 'Non garantisce che il prodotto sia locale, né assenza di sofferenza in trasporto e macellazione.', chi: 'Regolamento (UE) 2018/848, organismi di controllo autorizzati' },
  { id: 'demeter', fonte: FONTI.demeter, nome: 'Demeter (biodinamico)', sigla: 'DEM', tipo: 'certificazione', temi: ['ambiente', 'animali'], ambiente: 5,
    tag: /^(demeter|biodynamic.*|biodinamico)$/,
    significa: 'Parte dalle regole del biologico e aggiunge vincoli propri, come più superficie per la biodiversità e il divieto di tagliare le corna ai bovini.',
    limiti: 'Alcune pratiche, come i preparati biodinamici, non hanno prove scientifiche di efficacia.', chi: 'Associazione privata Demeter' },
  { id: 'sqnba', fonte: FONTI.sqnba, nome: 'Sistema di Qualità Nazionale Benessere Animale', sigla: 'SQNBA', tipo: 'certificazione', temi: ['animali'],
    tag: /(sqnba|sistema-di-qualita-nazionale-(per-il-)?benessere-animale)/,
    significa: 'Marchio volontario dello Stato italiano. Gli allevamenti devono superare requisiti su salute, gestione e uso dei farmaci, verificati da organismi accreditati.',
    limiti: 'Il marchio da solo non dice se gli animali escono all’aperto.', chi: 'Decreto interministeriale 2 agosto 2022, Accredia' },
  { id: 'benessere', fonte: FONTI.classyfarm, nome: 'Benessere animale dichiarato', sigla: 'BA', tipo: 'dichiarazione', temi: ['animali'],
    tag: /(benessere-animale|benessere-degli-animali|animal-welfare|classyfarm|crenba)/,
    significa: 'La confezione parla di benessere animale, spesso con una verifica fatta su un protocollo come ClassyFarm.',
    limiti: 'I criteri cambiano da marchio a marchio e possono essere di poco superiori alla legge. Cerca in etichetta quale standard viene citato.', chi: 'Produttore o ente da lui incaricato' },
  { id: 'aperto', fonte: FONTI.uova, nome: 'Allevato all’aperto', sigla: 'APE', tipo: 'dichiarazione', temi: ['animali'],
    tag: /(free-range|all-aperto|allevat[oaie]-all-aperto|outdoor-bred|open-air)/,
    significa: 'Gli animali hanno accesso a uno spazio esterno. Per le uova corrisponde al codice 1 stampato sul guscio.',
    limiti: 'Il tempo e la qualità dello spazio esterno variano.', chi: 'Per uova e pollame, regole dell’Unione europea' },
  { id: 'terra', fonte: FONTI.uova, nome: 'Allevato a terra', sigla: 'TER', tipo: 'dichiarazione', temi: ['animali'],
    tag: /(cage-free|allevat[eoia]+-a-terra|galline-a-terra|barn-(chicken-)?eggs|uova-da-allevamento-a-terra)/,
    significa: 'Le galline non stanno in gabbia e si muovono dentro un capannone. È il codice 2 sul guscio.',
    limiti: 'Non è previsto l’accesso all’aperto. Per i polli da carne la dicitura descrive la norma, non un vantaggio.', chi: 'Per le uova, regole dell’Unione europea' },
  { id: 'fieno', fonte: FONTI.fieno, nome: 'Latte fieno o da pascolo', sigla: 'STG', tipo: 'certificazione', temi: ['animali', 'ambiente'], ambiente: 5,
    tag: /(latte-fieno|haymilk|heumilch|grass-fed|pasture|latte-da-pascolo|pascolo)/,
    significa: 'Gli animali mangiano erba, fieno e cereali, senza insilati. Il latte fieno è una Specialità Tradizionale Garantita europea.',
    limiti: '“Da pascolo” senza il marchio STG è una dichiarazione del produttore.', chi: 'Unione europea per il latte fieno STG' },
  { id: 'msc', fonte: FONTI.msc, nome: 'MSC, pesca sostenibile', sigla: 'MSC', tipo: 'certificazione', temi: ['ambiente', 'animali'], ambiente: 12,
    tag: /(^msc$|marine-stewardship|sustainable-seafood-msc|sustainable-fishery$)/,
    significa: 'Il pesce viene da una pesca valutata su stato degli stock, impatto sull’ecosistema e gestione, con tracciabilità lungo la filiera.',
    limiti: 'Alcune organizzazioni ambientaliste contestano singole pesche certificate. Non valuta la sofferenza dei pesci.', chi: 'Marine Stewardship Council, certificatori indipendenti' },
  { id: 'asc', fonte: FONTI.asc, nome: 'ASC, acquacoltura responsabile', sigla: 'ASC', tipo: 'certificazione', temi: ['ambiente', 'animali'], ambiente: 10,
    tag: /(^asc$|aquaculture-stewardship|responsible-aquaculture|farmed-responsibly-asc)/,
    significa: 'Il pesce allevato rispetta limiti su inquinamento, farmaci, mangimi e condizioni di lavoro.',
    limiti: 'Riduce gli impatti dell’allevamento intensivo in acqua, non li elimina.', chi: 'Aquaculture Stewardship Council' },
  { id: 'friend-sea', fonte: FONTI.fos, nome: 'Friend of the Sea', sigla: 'FOS', tipo: 'certificazione', temi: ['ambiente'], ambiente: 6,
    tag: /friend-of-the-sea/, significa: 'Certifica pesca e allevamento che rispettano criteri su stock, fondali e catture accidentali.',
    limiti: 'Standard privato, giudicato meno esigente di altri da alcune organizzazioni.', chi: 'Friend of the Sea' },
  { id: 'dolphin', fonte: FONTI.dolphin, nome: 'Dolphin Safe', sigla: 'DS', tipo: 'dichiarazione', temi: ['animali'],
    tag: /dolphin-safe/, significa: 'Il tonno è pescato senza inseguire o uccidere intenzionalmente i delfini.',
    limiti: 'Non dice nulla su squali, tartarughe e altre catture accidentali.', chi: 'Programmi diversi, soprattutto Earth Island Institute' },
  { id: 'canna', fonte: FONTI.pesce, nome: 'Pescato a canna', sigla: 'CAN', tipo: 'dichiarazione', temi: ['ambiente', 'animali'], ambiente: 8,
    tag: /(pole-and-line|pescato-a-canna|line-caught|hand-line)/, significa: 'I tonni sono presi uno alla volta. Le catture accidentali sono molte meno rispetto alle reti.',
    limiti: 'Da solo non garantisce che lo stock sia in salute.', chi: 'Produttore' },
  { id: 'vegan', fonte: FONTI.vlabel, nome: 'Vegano', sigla: 'VEG', tipo: 'dichiarazione', temi: ['animali'],
    tag: /^(vegan|european-vegetarian-union-vegan|v-label-vegan|the-vegan-society|vegan-action|certified-vegan|veganok|vegan-ok|vegano)$/,
    significa: 'Nessun ingrediente di origine animale. Marchi come V-Label, Vegan Society e VeganOK prevedono un disciplinare.',
    limiti: 'La sola parola “vegano” in etichetta è una dichiarazione del produttore. Non parla di impatto ambientale.', chi: 'Produttore, o ente del marchio se presente' },
  { id: 'vegetariano', fonte: FONTI.vlabel, nome: 'Vegetariano', sigla: 'V', tipo: 'dichiarazione', temi: ['animali'],
    tag: /^(vegetarian|european-vegetarian-union|v-label-vegetarian|vegetariano|european-vegetarian-union-vegetarian)$/,
    significa: 'Nessun ingrediente che richieda l’uccisione di animali. Può contenere latte, uova e miele.',
    limiti: 'Non dice come sono allevati mucche e galline.', chi: 'Produttore, o ente del marchio se presente' },
  { id: 'fairtrade', fonte: FONTI.fairtrade, nome: 'Fairtrade', sigla: 'FT', tipo: 'certificazione', temi: ['persone', 'ambiente'], ambiente: 5,
    tag: /(fair-?trade|max-havelaar|commercio-equo)/, significa: 'Ai produttori dei Paesi più poveri viene garantito un prezzo minimo e un premio da investire nella comunità. Vieta il lavoro minorile e limita i pesticidi.',
    limiti: 'Nei prodotti composti può riguardare solo alcuni ingredienti, per esempio il cacao.', chi: 'Fairtrade International, FLOCERT' },
  { id: 'rainforest', fonte: FONTI.rainforest, nome: 'Rainforest Alliance o UTZ', sigla: 'RA', tipo: 'certificazione', temi: ['ambiente', 'persone'], ambiente: 6,
    tag: /(rainforest-alliance|^utz)/, significa: 'Caffè, cacao, tè e frutta tropicale vengono da aziende con regole contro la deforestazione, sull’uso dei pesticidi e sui diritti dei lavoratori.',
    limiti: 'Non garantisce un prezzo minimo ai coltivatori.', chi: 'Rainforest Alliance' },
  { id: 'rspo', fonte: FONTI.rspo, nome: 'Olio di palma RSPO', sigla: 'RSPO', tipo: 'certificazione', temi: ['ambiente'], ambiente: 4,
    tag: /(rspo|roundtable-on-sustainable-palm-oil|sustainable-palm-oil)/, significa: 'L’olio di palma viene da piantagioni che si impegnano a non deforestare e a rispettare comunità e lavoratori.',
    limiti: 'Alcune forme di certificazione ammettono di mescolare olio certificato e non certificato.', chi: 'Roundtable on Sustainable Palm Oil' },
  { id: 'dop', fonte: FONTI.origine, nome: 'DOP', sigla: 'DOP', tipo: 'certificazione', temi: ['origine'], ambiente: 2,
    tag: /^(pdo|dop|denominazione-di-origine-protetta|aop|docg?|dop-.*)$/, significa: 'Denominazione di Origine Protetta. Produzione, trasformazione ed elaborazione avvengono tutte nella zona indicata, seguendo un disciplinare.',
    limiti: 'Tutela origine e ricetta. Non impone regole particolari su ambiente o benessere animale.', chi: 'Unione europea, consorzi e organismi di controllo' },
  { id: 'igp', fonte: FONTI.origine, nome: 'IGP', sigla: 'IGP', tipo: 'certificazione', temi: ['origine'], ambiente: 1,
    tag: /^(pgi|igp|indicazione-geografica-protetta|igt)$/, significa: 'Indicazione Geografica Protetta. Almeno una fase della produzione avviene nella zona indicata.',
    limiti: 'La materia prima può arrivare da altrove, come accade per alcuni salumi.', chi: 'Unione europea, consorzi e organismi di controllo' },
  { id: 'stg', fonte: FONTI.origine, nome: 'STG', sigla: 'STG', tipo: 'certificazione', temi: ['origine'],
    tag: /^(tsg|stg|specialita-tradizionale-garantita|traditional-speciality-guaranteed)$/, significa: 'Specialità Tradizionale Garantita. Tutela una ricetta o un metodo tradizionale, senza legame con un territorio.',
    limiti: 'Non riguarda ambiente o animali.', chi: 'Unione europea' },
  { id: 'sqnpi', fonte: FONTI.sqnpi, nome: 'SQNPI, produzione integrata', sigla: 'SQNPI', tipo: 'certificazione', temi: ['ambiente'], ambiente: 6,
    tag: /(sqnpi|produzione-integrata|integrated-production|lotta-integrata)/, significa: 'Riconoscibile dall’ape in etichetta. I pesticidi si usano solo quando servono ed entro regole regionali.',
    limiti: 'I pesticidi di sintesi restano ammessi, a differenza del biologico.', chi: 'Ministero dell’Agricoltura' },
  { id: 'residuo-zero', fonte: FONTI.etichette, nome: 'Residuo zero', sigla: 'R0', tipo: 'dichiarazione', temi: ['ambiente'], ambiente: 3,
    tag: /(residuo-zero|zero-residui|residui-zero|zero-residue|zero-pesticide)/, significa: 'Nel prodotto finito i residui di pesticidi sono sotto il limite che gli strumenti riescono a misurare.',
    limiti: 'I pesticidi possono essere stati usati durante la coltivazione.', chi: 'Produttore o certificatore privato' },
  { id: 'fsc', fonte: FONTI.fsc, nome: 'Confezione FSC o PEFC', sigla: 'FSC', tipo: 'certificazione', temi: ['ambiente'], ambiente: 2,
    tag: /(^fsc|forest-stewardship|pefc)/, significa: 'La carta o il cartone vengono da foreste gestite in modo responsabile o da materiale riciclato.',
    limiti: 'Riguarda solo la confezione, non l’alimento.', chi: 'Forest Stewardship Council, PEFC' },
  { id: 'no-antibiotici', fonte: FONTI.etichette, nome: 'Senza uso di antibiotici', sigla: 'NOAB', tipo: 'dichiarazione', temi: ['animali'],
    tag: /(antibiotic-free|raised-without-antibiotics|senza-(uso-di-)?antibiotici|no-antibiotics|without-antibiotics)/, significa: 'Gli animali sono cresciuti senza antibiotici, per tutta la vita o da una certa età. Aiuta contro i batteri resistenti.',
    limiti: 'Non dice quanto spazio hanno. Controlla se vale “dalla nascita” o solo “negli ultimi mesi”.', chi: 'Produttore, spesso con ente terzo' },
  { id: 'no-ogm', fonte: FONTI.ogm, nome: 'Senza OGM', sigla: 'NOGM', tipo: 'dichiarazione', temi: ['ambiente'], ambiente: 1,
    tag: /(no-gmos?|non-gmo-project|senza-ogm|ohne-gentechnik|fed-without-gmos)/, significa: 'Ingredienti o mangimi non derivano da organismi geneticamente modificati.',
    limiti: 'In Italia gli OGM negli alimenti sono già rari e vanno indicati in etichetta. Il vantaggio è reale soprattutto per i mangimi.', chi: 'Produttore o certificatore privato' },
  { id: 'glutine', fonte: FONTI.glutine, nome: 'Senza glutine', sigla: 'SG', tipo: 'dichiarazione', temi: ['salute'],
    tag: /^(no-gluten|crossed-grain.*|gluten-free|senza-glutine|spiga-barrata)$/, significa: 'Contiene al massimo 20 mg di glutine per kg. È adatto a chi è celiaco. La Spiga Barrata aggiunge controlli dell’associazione dei celiaci.',
    limiti: 'Per chi non è celiaco o sensibile al glutine non è un vantaggio di salute.', chi: 'Regolamento (UE) 828/2014' },
];

const togliLingua = (t) => String(t).replace(/^[a-z]{2}:/, '').toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');

export function trovaCertificazioni(p) {
  const tag = [...(p.etichette || []), ...(p.categorie || []).filter((c) => /(barn|free-range|organic)-.*eggs/.test(c))].map(togliLingua);
  const trovate = CERTIFICAZIONI.filter((c) => tag.some((t) => c.tag.test(t)));
  // In etichetta c'è scritto "a terra" ma il tag dice "free range": vale l'etichetta
  if (/(allevat\w+|allevamento) a terra/i.test(p.ingredienti || '') && trovate.some((c) => c.id === 'aperto')) {
    const terra = CERTIFICAZIONI.find((c) => c.id === 'terra');
    return [...trovate.filter((c) => !['aperto', 'terra'].includes(c.id)), terra];
  }
  return trovate;
}
