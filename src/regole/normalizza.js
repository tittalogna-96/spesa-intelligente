import { giornoEtichetta } from './freschezza.js';
import { leggiNutrienti, leggiPorzione } from './nutrizione.js';
import { trovaSupermercati } from './supermercati.js';

export const CAMPI = [
  'code', 'product_name', 'product_name_it', 'brands', 'quantity', 'stores_tags', 'categories_tags',
  'labels_tags', 'ingredients_text_it', 'ingredients_text', 'lang', 'additives_tags', 'ecoscore_score', 'environmental_score_score',
  'origins_tags', 'packaging_tags', 'nova_group', 'image_front_small_url', 'ingredients_analysis_tags',
  'last_modified_t', 'nutriments', 'nutrition', 'serving_size', 'images',
];

const ENTITA = { quot: '"', amp: '&', lt: '<', gt: '>', apos: '’', '#39': '’', nbsp: ' ' };
const pulito = (s) => String(s ?? '').replace(/&(quot|amp|lt|gt|apos|#39|nbsp);/g, (_, e) => ENTITA[e]).replace(/\s+/g, ' ').trim();

/** Indirizzo della foto frontale: l'API lo fornisce, l'archivio completo no. */
function foto(p) {
  if (p.image_front_small_url) return p.image_front_small_url;
  const lingue = ['it', p.lang, 'en', 'fr', 'de'].filter(Boolean);
  let chiave; let rev;
  const scelte = p.images?.selected?.front;
  if (scelte) {
    const l = lingue.find((x) => scelte[x]?.rev) || Object.keys(scelte).find((x) => scelte[x]?.rev);
    if (l) { chiave = `front_${l}`; rev = scelte[l].rev; }
  } else if (p.images) {
    chiave = lingue.map((l) => `front_${l}`).find((k) => p.images[k]?.rev) || Object.keys(p.images).find((k) => /^front_/.test(k) && p.images[k]?.rev);
    rev = p.images[chiave]?.rev;
  }
  if (!rev) return '';
  const c = String(p.code).padStart(13, '0');
  return `https://images.openfoodfacts.org/images/products/${c.slice(0, 3)}/${c.slice(3, 6)}/${c.slice(6, 9)}/${c.slice(9)}/${chiave}.${rev}.200.jpg`;
}

// Spesso nel campo italiano c'è un testo in un'altra lingua.
const sembraItaliano = (t) => /\b(di|zucchero|sale|acqua|farina|olio|latte|uova|carne|aromi|succo|semi|pomodor\w|conservant\w|correttore|emulsionant\w)\b/i.test(t)
  && !/\b(sugar|flour|water|salt|sucre|farine|zucker|wasser|harina|azúcar)\b/i.test(t);

function lingua(testo, dichiarata) {
  if (!testo) return '';
  if (sembraItaliano(testo)) return 'it';
  // una sola voce ("Pistacchi") non basta per dire che la lingua è sbagliata
  return dichiarata === 'it' && testo.length > 40 ? 'altra' : dichiarata || 'altra';
}

/** Riduce la scheda di Open Food Facts ai soli campi usati dal sito. */
export function normalizza(p) {
  const nome = pulito(p.product_name_it || p.product_name);
  if (!p.code || !nome) return null;
  const marche = pulito(p.brands).split(',').map((s) => s.trim()).filter(Boolean);
  const it = pulito(p.ingredients_text_it);
  const altro = pulito(p.ingredients_text);
  return {
    codice: String(p.code),
    nome,
    marca: marche.join(', '),
    quantita: pulito(p.quantity),
    supermercati: trovaSupermercati(p.stores_tags, marche),
    negozi: p.stores_tags || [],
    categorie: p.categories_tags || [],
    etichette: p.labels_tags || [],
    ingredienti: it || altro,
    lingua: lingua(it || altro, it ? 'it' : p.lang),
    additivi: p.additives_tags || [],
    analisi: p.ingredients_analysis_tags || [],
    ambiente: [p.environmental_score_score, p.ecoscore_score].find(Number.isFinite) ?? null,
    origini: p.origins_tags || [],
    imballaggi: p.packaging_tags || [],
    nova: Number(p.nova_group) || null,
    immagine: foto(p),
    nutrienti: leggiNutrienti(p),
    porzione: leggiPorzione(p.serving_size),
    etichettaDel: giornoEtichetta(p),
    aggiornato: p.last_modified_t || 0,
  };
}
