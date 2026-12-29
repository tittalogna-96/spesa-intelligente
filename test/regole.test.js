import test from 'node:test';
import assert from 'node:assert/strict';
import { dividi, analizzaIngredienti } from '../src/regole/ingredienti.js';
import { FASCE, haScelte, leggiIntervallo, neiVoti } from '../src/regole/filtri.js';
import { classe, GIUDIZI, valuta } from '../src/regole/punteggio.js';
import { trovaSupermercati } from '../src/regole/supermercati.js';
import { normalizza } from '../src/regole/normalizza.js';
import { leggiCodiceUovo } from '../src/regole/allevamento.js';
import { CERTIFICAZIONI, trovaCertificazioni } from '../src/regole/certificazioni.js';
import { GLOSSARIO, fontiDi } from '../src/regole/glossario.js';
import { ATTREZZI, GUIDA, tracciaProdotto } from '../src/regole/tracciabilita.js';
import { creaArchivio, riassunto } from '../src/sito/carrelli.js';
import { freschezza, giornoEtichetta } from '../src/regole/freschezza.js';
import { leggiNutrienti, leggiPorzione, rispetta } from '../src/regole/nutrizione.js';
import { ADDITIVI, daSigla, FUNZIONI, ORIGINI, trovaAdditivo } from '../src/regole/additivi.js';
import { EFFETTI, effettiIngrediente, PROVE, TIPI } from '../src/regole/effetti.js';
import { SEGNALATI, CARNE_LAVORATA } from '../src/regole/segnalati.js';

const p = (x) => ({ nome: 'x', marca: '', categorie: [], etichette: [], ingredienti: '', additivi: [], analisi: [], origini: [], imballaggi: [], ambiente: null, nova: null, ...x });
const ids = (x) => analizzaIngredienti(p(x)).segnalati.map((s) => s.id);

test('divide le voci, anche annidate, senza rompere i decimali', () => {
  assert.deepEqual(dividi('Ingredienti: farina di frumento, crema 26,5% (zucchero, cacao 2,7%), sale.').map((v) => v.testo),
    ['farina di frumento', 'crema 26,5%', 'zucchero', 'cacao 2,7%', 'sale']);
  assert.ok(!dividi('Zucchero, sale. Può contenere tracce di latte, uova.').some((v) => /latte|uova/.test(v.testo)));
});
test('segnala nitriti per nome e per sigla', () => {
  assert.deepEqual(ids({ ingredienti: 'Carne di suino, sale, conservante: nitrito di sodio' }), ['nitriti']);
  assert.deepEqual(ids({ ingredienti: 'carne, conservanti (E250, E 252)' }), ['nitriti', 'nitrati']);
});
test('non segnala ciò che è dichiarato assente', () => {
  assert.deepEqual(ids({ ingredienti: 'carne di suino, sale, senza nitriti aggiunti' }), []);
});
test('E472e, E415 e lecitina non sono in rosso; E471, carragenina ed E150a sì', () => {
  assert.deepEqual(ids({ ingredienti: 'farina, emulsionanti: E472e, lecitine di soia, addensante E415' }), []);
  assert.deepEqual(ids({ ingredienti: 'farina, colorante E150a' }), ['caramello-semplice']);
  assert.deepEqual(ids({ ingredienti: 'emulsionante: mono- e digliceridi degli acidi grassi, addensante: carragenina' }), ['mono-digliceridi', 'carragenina']);
});
test('usa gli additivi di Open Food Facts se il testo manca', () => {
  assert.deepEqual(ids({ additivi: ['en:e250', 'en:e471'] }), ['nitriti', 'mono-digliceridi']);
  assert.deepEqual(ids({ additivi: ['en:e150a', 'en:e150'] }), ['caramello-semplice']);
  assert.deepEqual(ids({ additivi: ['en:e150'] }), []);
});
test('latte di cocco e burro di cacao non sono animali', () => {
  assert.equal(valuta(p({ categorie: ['en:plant-based-milk'], ingredienti: 'latte di cocco, burro di cacao, acido lattico' })).animali.punti, 100);
});
test('il biologico alza il punteggio degli animali', () => {
  const base = { categorie: ['en:dairies'], ingredienti: 'latte intero' };
  assert.ok(valuta(p({ ...base, etichette: ['en:organic'] })).animali.punti > valuta(p(base)).animali.punti);
});
test('salume: gruppo 1 e punteggio basso', () => {
  const v = valuta(p({ categorie: ['en:meats', 'en:prepared-meats'], ingredienti: 'carne di suino, sale, nitrito di sodio' }));
  assert.equal(v.segnalati[0], CARNE_LAVORATA);
  assert.equal(v.ingredienti.punti, 30);
});
test('senza dati non inventa un voto', () => assert.equal(valuta(p({})).totale, null));
test('attribuisce il supermercato da negozio o marchio', () => {
  assert.deepEqual(trovaSupermercati(['Tigre', 'esselunga'], ['Coop']), ['esselunga', 'coop', 'tigre']);
});
test('ricostruisce la foto dall’archivio completo', () => {
  const x = normalizza({ code: '8076809573252', product_name: 'Baiocchi', stores_tags: ['lidl'], images: { front_en: { rev: '148' } } });
  assert.equal(x.immagine, 'https://images.openfoodfacts.org/images/products/807/680/957/3252/front_en.148.200.jpg');
});
test('genere: dalle categorie, poi dal nome', () => {
  const g = (categorie, nome = 'x') => valuta(p({ categorie, nome })).categoria.id;
  assert.equal(g(['en:plant-based-foods-and-beverages', 'en:plant-based-foods', 'en:legumes']), 'legumi');
  assert.equal(g(['en:farming-products', 'en:eggs', 'en:chicken-eggs']), 'uova');
  assert.equal(g(['en:beverages', 'en:non-alcoholic-beverages']), 'bevande');
  assert.equal(g([], 'Prosciutto cotto'), 'salumi');
});
test('senza ingredienti il nome basta a riconoscere un animale', () => {
  assert.notEqual(valuta(p({ nome: 'Ragù di maiale' })).animali.punti, 100);
  assert.equal(valuta(p({ nome: 'Pesto alla genovese' })).animali.punti, null);
});
test('gli additivi non in rosso sono in giallo, contati una volta sola', () => {
  const v = valuta(p({ ingredienti: 'farina, emulsionante: lecitina di soia, conservante: E250, correttore di acidità: acido citrico, sale', additivi: ['en:e250', 'en:e322', 'en:e322i', 'en:e330'] }));
  assert.equal(v.additivi, 2);
  assert.deepEqual(v.segnalati.map((s) => s.id), ['nitriti']);
  assert.ok(v.voci.find((x) => /lecitina/.test(x.testo)).additivo);
  assert.ok(!v.voci.some((x) => x.daOFF));
});
test('additivi: aggiunge quelli rilevati solo da Open Food Facts, ignora quelli dichiarati assenti', () => {
  assert.equal(valuta(p({ ingredienti: 'wheat flour, raising agent', lingua: 'en', additivi: ['en:e500', 'en:e500ii'] })).additivi, 1);
  assert.equal(valuta(p({ ingredienti: 'pomodoro, sale, senza conservanti' })).additivi, 0);
  assert.equal(valuta(p({ ingredienti: 'tartara di zucchine, guarnizione, crema esteriore, ciliegie nere 100%' })).additivi, 0);
});
test('animali: si parte da 100 e si toglie solo per l’allevamento', () => {
  const uova = (x) => valuta(p({ categorie: ['en:eggs'], nome: 'Uova', ...x })).animali;
  assert.equal(uova({ etichette: ['en:organic'] }).punti, 100);
  assert.equal(uova({ categorie: ['en:eggs', 'en:free-range-chicken-eggs'] }).punti, 85);
  assert.equal(uova({ categorie: ['en:eggs', 'en:barn-chicken-eggs'] }).punti, 55);
  assert.equal(uova({ categorie: ['en:eggs', 'en:cage-chicken-eggs'] }).punti, 35);
  assert.equal(uova({ codiceUovo: '3 IT 001 TO 036' }).punti, 35);
  const ignote = uova({});
  assert.equal(ignote.punti, 80); assert.equal(ignote.ignoto, true);
});
test('"a terra" in etichetta vince sul tag free-range, "non in gabbia" non è gabbia', () => {
  const x = { ingredienti: 'uova da allevamento a terra, farina', etichette: ['en:free-range'] };
  assert.equal(valuta(p(x)).animali.allevamento.codice, '2');
  assert.deepEqual(valuta(p(x)).certificazioni.map((c) => c.id), ['terra']);
  assert.equal(valuta(p({ ingredienti: 'uova di galline non allevate in gabbia' })).animali.allevamento.luogo, 'chiuso');
});
test('codice dell’uovo', () => {
  assert.deepEqual(['cifra', 'paese', 'comune', 'provincia', 'azienda'].map((k) => leggiCodiceUovo('2it001to036')[k]), ['2', 'IT', '001', 'TO', '036']);
  assert.equal(leggiCodiceUovo('0').nome, 'Biologico');
  assert.equal(leggiCodiceUovo('5IT001TO036'), null);
});
test('gli additivi in giallo tolgono 5 punti l’uno, al massimo 25', () => {
  assert.equal(valuta(p({ ingredienti: 'farina, acido citrico, pectina' })).ingredienti.punti, 90);
});
test('ogni certificazione, additivo e segnalazione cita una fonte valida', () => {
  for (const c of CERTIFICAZIONI) assert.match(c.fonte?.url || '', /^https:/, c.id);
  for (const s of SEGNALATI) for (const x of s.fonti) assert.match(x?.url || '', /^https:/, s.id);
  for (const v of GLOSSARIO) if (v.gruppo === 'additivo') assert.ok(fontiDi(v).every((x) => x?.url) && fontiDi(v).length, v.spiega);
});
test('zuccheri aggiunti: forme nascoste sì, dolcificanti e zuccheri naturali no', () => {
  const z = (ingredienti, x = {}) => valuta(p({ ingredienti, ...x })).zuccheri;
  assert.equal(z('farina, zucchero, burro').punti, 10);
  assert.equal(z('carne di suino, sale, pepe, destrosio').punti, 5);
  assert.equal(z('lamponi 60%, succo di mela concentrato, pectina').presenti, true);
  assert.equal(z('albicocche, sciroppo di maltitolo, succo di limone concentrato').presenti, false);
  assert.equal(z('latte intero, fermenti lattici, senza zuccheri aggiunti').presenti, false);
  assert.equal(z('zucchero di canna').presenti, false);
  assert.equal(z('').presenti, null);
});
test('tracciabilità del singolo prodotto', () => {
  const tr = (x) => { const q = p(x); return Object.fromEntries(tracciaProdotto(q, valuta(q)).righe); };
  assert.equal(tr({ categorie: ['en:jams'], nome: 'Confettura extra', ingredienti: 'Fragole, zucchero. Frutta utilizzata: 50 g per 100 g' })['Frutta utilizzata'], '50 g per 100 g');
  assert.equal(tr({ categorie: ['en:cheeses'], ingredienti: 'latte. Paese di mungitura: Italia' })['Paese di mungitura'], 'Italia');
  assert.equal(tr({ categorie: ['en:fishes'], ingredienti: 'trota, pescato in acque dolci' })['Pescato o allevato'], 'Pescato in acque dolci');
  assert.equal(tr({ categorie: ['en:beef'], ingredienti: 'carne di bovino. Nato in Francia, allevato in Italia, macellato in Italia' })['Nato in'], 'Francia');
});
test('confetture e farine sono generi a parte', () => {
  const g = (nome, categorie = []) => valuta(p({ nome, categorie })).categoria.id;
  assert.equal(g('Confettura extra di fragole'), 'confetture');
  assert.equal(g('x', ['en:sweet-spreads', 'en:fruit-jams', 'en:jams']), 'confetture');
  assert.equal(g('Crostata alla marmellata di albicocche'), 'dolci');
  assert.equal(g('Farina di grano tenero tipo 00'), 'farine');
  assert.equal(g('Spaghetti di semola'), 'cereali');
});
test('la guida usa solo certificazioni e fonti esistenti', () => {
  for (const s of GUIDA) {
    for (const id of s.marchi || []) assert.ok(CERTIFICAZIONI.some((c) => c.id === id), id);
    for (const x of [...s.fonti, ...(s.blocchi || []).flatMap((b) => b.fonti || [])]) assert.match(x?.url || '', /^https:/, s.id);
  }
  for (const a of ATTREZZI) assert.ok(a.fonti.every((x) => x?.url), a.nome);
});
test('carrelli: più carrelli, quantità, annulla e salvataggio', () => {
  const m = new Map(); const memoria = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
  const a = creaArchivio(memoria); const primo = a.attivo.id;
  a.aggiungi({ codice: '1', nome: 'Pasta', voto: 90, prezzo: [1.5, '2026-01-01'] }); a.aggiungi({ codice: '1', nome: 'Pasta', voto: 90 });
  a.crea('Lidl'); a.aggiungi({ codice: '2', nome: 'Salame', voto: 30, rossi: 2 });
  assert.equal(a.stato.carrelli.length, 2); assert.equal(a.attivo.nome, 'Lidl');
  a.scegli(primo); a.aggiungi({ codice: '2', nome: 'Salame', voto: 30, rossi: 2 });
  assert.deepEqual([riassunto(a.attivo.voci).voto, riassunto(a.attivo.voci).totale, riassunto(a.attivo.voci).rossi], [70, 3, 1]);
  const indietro = a.elimina(primo); assert.equal(a.stato.carrelli.length, 1); indietro(); assert.equal(a.stato.carrelli.length, 2);
  assert.equal(creaArchivio(memoria).trova(primo).voci[0].quanti, 2);
  a.elimina(a.stato.carrelli[0].id); a.elimina(a.stato.carrelli[0].id); assert.equal(a.stato.carrelli.length, 1);
  assert.equal(creaArchivio(null).attivo.voci.length, 0);
});
test('ingredienti animali che prima sfuggivano', () => {
  const v = (ingredienti, altro = {}) => valuta(normalizza({ code: '1', product_name: 'Prova', lang: 'it', ingredients_text_it: ingredienti, ...altro })).animali;
  assert.deepEqual(v('Acqua, fagiolo borlotto 28%, pasta di semola, pancetta affumicata 5% (carne di suino, sale)').specie, ['maiale']);
  assert.deepEqual(v('Riso, mazzancolle tropicali cotte 17%, sale').specie, ['molluschi']);
  assert.deepEqual(v('Stoccafisso reidratato 47%, olio di semi di girasole, sale').specie, ['pesce']);
  assert.deepEqual(v('Zucchero, acqua, colorante: E120').specie, ['insetti']);
  assert.deepEqual(v('Farina, cipollotto, olio di oliva, sale').specie, []);
  const nonVegano = { ingredients_analysis_tags: ['en:non-vegan'] };
  assert.equal(v('biscotto', { categories_tags: ['en:biscuits'], ...nonVegano }).punti, null);
  assert.equal(v('Lenticchie, acqua, sale. Può contenere tracce di latte', nonVegano).punti, 100);
});
test("data dell'etichetta: conta la foto, non l'ultima modifica", () => {
  const images = { selected: { ingredients: { it: { imgid: '2' } }, nutrition: { it: { imgid: '3' } } }, uploaded: { 2: { uploaded_t: '1628079393' }, 3: { uploaded_t: 1700000000 } } };
  assert.equal(giornoEtichetta({ images }), 18843);
  assert.equal(giornoEtichetta({ images: { ingredients_it: { imgid: 2 }, 2: { uploaded_t: 1628079393 } } }), 18843);
  assert.equal(giornoEtichetta({ last_modified_t: 1774461971 }), 0);
  const oggi = Date.parse('2026-12-29');
  assert.equal(freschezza(18843, oggi), 'vecchia'); assert.equal(freschezza(20200, oggi), 'recente'); assert.equal(freschezza(0, oggi), 'ignota');
});
test('certificazioni: complete, senza doppioni, e i nuovi marchi si riconoscono', () => {
  assert.equal(new Set(CERTIFICAZIONI.map((c) => c.id)).size, CERTIFICAZIONI.length);
  for (const c of CERTIFICAZIONI) assert.ok(c.fonte?.url && c.significa && c.limiti && c.chi && c.temi.length, c.id);
  const ids = (...etichette) => trovaCertificazioni({ etichette }).map((c) => c.id);
  assert.deepEqual(ids('en:de-öko-005'), ['bio']); assert.deepEqual(ids('en:kosher-parve'), ['kosher']);
  assert.deepEqual(ids('en:certified-b-corporation'), ['bcorp']); assert.deepEqual(ids('en:no-lactose', 'it:Prodotto di montagna'), ['montagna', 'lattosio']);
  assert.deepEqual(ids('en:green-dot', 'en:eac'), []);
  assert.ok(!valuta(normalizza({ code: '1', product_name: 'Prova', lang: 'it', ingredients_text_it: 'acqua', labels_tags: ['en:kosher'] })).pro.some((x) => /Kosher/.test(x)));
});
test('additivi: ogni scheda è completa e ogni effetto ha una fonte', () => {
  assert.equal(new Set(ADDITIVI.map((a) => a.id)).size, ADDITIVI.length);
  for (const a of ADDITIVI) {
    assert.ok(a.nome && a.cosa && a.origine && FUNZIONI[a.funzione], a.id); assert.ok(a.origini.every((o) => ORIGINI[o]), a.id); assert.ok(a.dose == null || a.dose > 0, a.id);
    for (const x of a.fonti) assert.match(x?.url || '', /^https:/, a.id);
  }
  for (const [k, x] of Object.entries(EFFETTI)) { assert.ok(TIPI[x.tipo] && PROVE[x.prova] && x.testo, k); assert.ok(x.fonti.length && x.fonti.every((f) => /^https:/.test(f?.url)), k); }
  for (const s of SEGNALATI) for (const id of s.additivi) assert.ok(ADDITIVI.find((a) => a.id === id)?.effetti.some((x) => ['tumori', 'norma'].includes(x.tipo)), `${id} è in rosso ma la scheda non dice perché`);
});
test('additivi con studi sui tumori: tutti in rosso, e senza falsi allarmi', () => {
  const rossi = new Set(SEGNALATI.flatMap((s) => s.additivi));
  for (const a of ADDITIVI) if (a.id !== 'e1510' && a.effetti.some((x) => x.tipo === 'tumori')) assert.ok(rossi.has(a.id), a.sigla);
  const r = (testo) => SEGNALATI.find((s) => s.testo.test(testo))?.id;
  for (const [t, id] of [['acido acetico', 'acetati'], ['diacetato di sodio', 'acetati'], ['metabisolfito di sodio', 'solfiti'], ['metabisolfito di potassio', 'metabisolfito'], ['E 160a', 'beta-carotene'], ['caramello semplice', 'caramello-semplice'], ['E150d', 'caramello'], ['talco', 'talco'],
    ['aceto di vino (contiene solfiti)', undefined], ['aceto di vino (contiene anidride solforosa)', undefined], ['conservante: anidride solforosa', 'solfiti'], ['provitamina a (beta carotene)', undefined], ['carote', undefined], ['E160c', undefined], ['caramello', undefined], ['E472a', undefined], ['zucchero caramellato', undefined]]) assert.equal(r(t), id, t);
});
test('additivi: riconosciuti per nome e per sigla', () => {
  for (const [t, id] of [['lecitina di soia', 'e322'], ['E 472e', 'e472e'], ['correttore di acidità: acido citrico', 'e330'], ['gomma di xanthan', 'e415'], ['E450i', 'e450'], ['mono- e digliceridi degli acidi grassi', 'e471'], ['amido modificato di mais', 'e14xx'], ['farina di frumento', undefined], ['amido di mais', undefined], ['farina di carrube', undefined]]) assert.equal(trovaAdditivo(t)?.id, id, t);
  assert.equal(daSigla('en:e322i').id, 'e322'); assert.equal(daSigla('en:e161j').id, 'e161j');
});
test('effetti anche sugli ingredienti comuni', () => {
  const tipi = (testo, g) => effettiIngrediente(testo, g).map((x) => x.tipo);
  assert.deepEqual(tipi('sale'), ['cuore']); assert.deepEqual(tipi('zucchero', 'zuccheri'), ['altro']); assert.deepEqual(tipi('acqua'), []); assert.deepEqual(tipi('carote'), []);
  assert.deepEqual(tipi('burro di cacao'), ['cuore']); assert.deepEqual(tipi('latte di mandorla'), ['allergie']); assert.ok(!/Latte/.test(effettiIngrediente('latte di mandorla')[0].testo));
  assert.deepEqual(tipi('farina di frumento'), ['allergie']); assert.deepEqual(tipi('salmone'), ['allergie']);
});
test('filtri: più certificazioni e intervalli di voto', () => {
  assert.ok(haScelte(['bio', 'dop'], ['bio', 'dop'])); assert.ok(!haScelte(['bio'], ['bio', 'dop']));
  assert.ok(haScelte(['bio'], ['bio', 'dop'], 'una')); assert.ok(!haScelte([], ['bio'], 'una')); assert.ok(haScelte([], []));
  assert.equal(leggiIntervallo('', ''), null); assert.deepEqual(leggiIntervallo('60', ''), [60, 100]); assert.deepEqual(leggiIntervallo('', '0'), [0, 0]);
  assert.deepEqual(leggiIntervallo('80', '40'), [40, 80]); assert.deepEqual(leggiIntervallo('-5', '300'), [0, 100]);
  assert.ok(neiVoti({ voto: 60 }, { voto: [60, 74] })); assert.ok(!neiVoti({ voto: null }, { voto: [0, 100] })); assert.ok(!neiVoti({ voto: 80, animali: 20 }, { voto: [60, 100], animali: [50, 100] }));
  for (const [nome, a, b] of FASCE) for (const n of [a, b]) assert.equal(GIUDIZI[classe(n)], nome);
});
test('valori nutrizionali: letti, controllati e filtrabili', () => {
  const n = (x) => leggiNutrienti({ nutriments: Object.fromEntries(Object.entries(x).map(([k, v]) => [`${k}_100g`, v])) });
  const baiocchi = n({ 'energy-kcal': 509, fat: 26, 'saturated-fat': 6.5, carbohydrates: 59, sugars: 23, fiber: 4, proteins: 8, salt: 0.6 });
  assert.deepEqual(baiocchi, { kcal: 509, grassi: 26, saturi: 6.5, carboidrati: 59, zuccheri: 23, fibre: 4, proteine: 8, sale: 0.6 });
  assert.equal(n({ 'energy-kj': 2130, fat: 26, proteins: 8 }).kcal, 509);
  assert.equal(n({ 'energy-kcal': 2130, fat: 26, carbohydrates: 59, proteins: 8 }).kcal, undefined);
  assert.equal(n({ fat: 60, carbohydrates: 60, proteins: 8 }), null);
  assert.equal(n({ fat: 3, carbohydrates: 10, sugars: 40, proteins: 8, salt: 1 }).zuccheri, undefined);
  assert.equal(n({ 'energy-kcal': 0, fat: 0, sugars: 0, carbohydrates: 0 }).kcal, 0);
  assert.equal(n({ 'energy-kcal': 57, fat: 0.1, carbohydrates: 13, proteins: 90 }), null); // nettare con 90 g di proteine
  assert.equal(n({ 'energy-kcal': 0, fat: 0, carbohydrates: 100, proteins: 0 }).kcal, 0); // eritritolo
  const nuovo = (source) => leggiNutrienti({ nutrition: { aggregated_set: { per: '100ml', preparation: 'as_sold', nutrients: { 'energy-kcal': { value: 25, value_computed: 20, unit: 'kcal', source }, sugars: { value: 5, unit: 'g', source }, fat: { value: 0, unit: 'g', source } } } } });
  assert.deepEqual(nuovo('packaging'), { kcal: 25, zuccheri: 5, grassi: 0, ml: 1 }); assert.equal(nuovo('estimate'), null);
  assert.ok(rispetta(baiocchi, { proteine: 8, zuccheri: 23 })); assert.ok(!rispetta(baiocchi, { zuccheri: 5 }));
  assert.ok(!rispetta({ kcal: 10 }, { zuccheri: 5 })); assert.ok(!rispetta(null, { kcal: 100 }));
  assert.equal(leggiPorzione('9.3 g (1 biscuit)'), 9.3); assert.equal(leggiPorzione('1 vasetto'), null);
});
test('ogni segnalazione ha spiegazione e fonte', () => {
  for (const s of SEGNALATI) { assert.ok(s.perche.length > 40, s.id); assert.ok(s.fonti.length, s.id); }
});
