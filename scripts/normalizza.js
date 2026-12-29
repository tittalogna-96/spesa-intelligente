import { trovaSupermercati } from '../src/regole/supermercati.js';

export const CAMPI = [
  'code', 'product_name', 'product_name_it', 'brands', 'quantity', 'stores_tags', 'categories_tags',
  'labels_tags', 'ingredients_text_it', 'ingredients_text', 'lang', 'additives_tags', 'ecoscore_score',
  'origins_tags', 'packaging_tags', 'nova_group', 'image_front_small_url', 'ingredients_analysis_tags',
  'last_modified_t',
];

const pulito = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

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
    categorie: p.categories_tags || [],
    etichette: p.labels_tags || [],
    ingredienti: it || altro,
    lingua: it ? 'it' : (altro ? p.lang || '' : ''),
    additivi: p.additives_tags || [],
    analisi: p.ingredients_analysis_tags || [],
    ambiente: Number.isFinite(p.ecoscore_score) ? p.ecoscore_score : null,
    origini: p.origins_tags || [],
    imballaggi: p.packaging_tags || [],
    nova: Number(p.nova_group) || null,
    immagine: p.image_front_small_url || '',
    aggiornato: p.last_modified_t || 0,
  };
}
