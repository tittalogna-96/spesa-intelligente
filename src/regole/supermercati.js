// Catene riconosciute. `tag` sono i valori che i volontari di Open Food Facts
// scrivono nel campo "negozi"; `marche` sono i marchi privati della catena:
// se un prodotto ha quella marca, lo attribuiamo al supermercato anche quando
// nessuno ha compilato il campo "negozi".
export const SUPERMERCATI = [
  { id: 'esselunga', nome: 'Esselunga', tag: ['esselunga'], marche: ['esselunga'] },
  { id: 'coop', nome: 'Coop', tag: ['coop', 'coop-italia', 'ipercoop'], marche: ['coop', 'coop-italia', 'vivi-verde-coop', 'vivi-verde'] },
  { id: 'conad', nome: 'Conad', tag: ['conad', 'conad-superstore', 'conad-city', 'spazio-conad'], marche: ['conad', 'conad-verso-natura', 'verso-natura-conad'] },
  { id: 'lidl', nome: 'Lidl', tag: ['lidl', 'lidl-italia'], marche: ['lidl', 'italiamo'] },
  { id: 'carrefour', nome: 'Carrefour', tag: ['carrefour', 'carrefour-market', 'carrefour-express', 'carrefour-italia'], marche: ['carrefour'] },
  { id: 'eurospin', nome: 'Eurospin', tag: ['eurospin'], marche: ['eurospin', 'amo-essere-biologico'] },
  { id: 'md', nome: 'MD', tag: ['md', 'md-discount', 'ld-market'], marche: [] },
  { id: 'aldi', nome: 'Aldi', tag: ['aldi', 'aldi-italia'], marche: ['aldi'] },
  { id: 'penny', nome: 'Penny', tag: ['penny', 'penny-market'], marche: ['penny'] },
  { id: 'pam', nome: 'Pam Panorama', tag: ['pam', 'panorama', 'pam-panorama'], marche: ['pam', 'pam-panorama'] },
  { id: 'despar', nome: 'Despar', tag: ['despar', 'eurospar', 'interspar'], marche: ['despar'] },
  { id: 'iper', nome: 'Iper La grande i', tag: ['iper', 'iper-la-grande-i'], marche: [] },
  { id: 'bennet', nome: 'Bennet', tag: ['bennet'], marche: ['bennet'] },
  { id: 'crai', nome: 'Crai', tag: ['crai'], marche: ['crai'] },
  { id: 'selex', nome: 'Famila, A&O e altri Selex', tag: ['famila', 'famila-superstore', 'a-o', 'selex'], marche: ['selex'] },
  { id: 'gigante', nome: 'Il Gigante', tag: ['il-gigante', 'gigante'], marche: ['il-gigante'] },
  { id: 'sigma', nome: 'Sigma', tag: ['sigma'], marche: ['sigma'] },
  { id: 'tigre', nome: 'Tigre e Oasi', tag: ['tigre', 'oasi', 'gabrielli'], marche: [] },
  { id: 'todis', nome: 'Todis', tag: ['todis'], marche: ['todis'] },
  { id: 'ins', nome: "In's Mercato", tag: ['in-s', 'ins', 'in-s-mercato', 'ins-mercato'], marche: [] },
  { id: 'naturasi', nome: 'NaturaSì', tag: ['naturasi', 'natura-si'], marche: ['naturasi', 'natura-si', 'ecor'] },
];

export const slug = (s) => String(s || '')
  .replace(/^[a-z]{2}:/, '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Elenco degli id dei supermercati in cui il prodotto risulta venduto. */
export function trovaSupermercati(negozi = [], marche = []) {
  const n = new Set(negozi.map(slug));
  const m = new Set(marche.map(slug));
  return SUPERMERCATI
    .filter((s) => s.tag.some((t) => n.has(t)) || s.marche.some((t) => m.has(t)))
    .map((s) => s.id);
}
