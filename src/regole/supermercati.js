// Catene riconosciute. `tag` sono i valori che i volontari di Open Food Facts
// scrivono nel campo "negozi"; `marche` sono i marchi privati della catena:
// se un prodotto ha quella marca, lo attribuiamo al supermercato anche quando
// nessuno ha compilato il campo "negozi".
export const SUPERMERCATI = [
  { id: 'esselunga', nome: 'Esselunga', tag: ['esselunga'], marche: ['esselunga'] },
  { id: 'coop', nome: 'Coop', tag: ['coop', 'coop-italia', 'ipercoop'], marche: ['coop', 'coop-italia', 'vivi-verde-coop', 'vivi-verde'] },
  { id: 'conad', nome: 'Conad', tag: ['conad', 'conad-superstore', 'conad-city', 'spazio-conad'], marche: ['conad', 'conad-verso-natura', 'verso-natura-conad'] },
  { id: 'lidl', nome: 'Lidl', tag: ['lidl', 'lidl-italia'], marche: ['lidl', 'italiamo', 'milbona', 'combino', 'freshona', 'vemondo', 'alesto', 'solevita', 'sondey', 'baresa', 'vitasia', 'chef-select', 'snack-day', 'harvest-basket', 'fin-carre', 'dulano', 'kania'] },
  { id: 'carrefour', nome: 'Carrefour', tag: ['carrefour', 'carrefour-market', 'carrefour-express', 'carrefour-italia'], marche: ['carrefour', 'carrefour-bio', 'terre-d-italia'] },
  { id: 'eurospin', nome: 'Eurospin', tag: ['eurospin'], marche: ['eurospin', 'amo-essere-biologico', 'land', 'tre-mulini', 'pascoli-italiani', 'dolciando', 'dolciando-dolciando', 'delizie-dal-sole'] },
  { id: 'md', nome: 'MD', tag: ['md', 'md-discount', 'ld-market'], marche: ['md', 'lettere-dall-italia'] },
  { id: 'aldi', nome: 'Aldi', tag: ['aldi', 'aldi-italia'], marche: ['aldi', 'i-colori-del-sapore', 'happy-harvest', 'regione-che-vai', 'just-veg'] },
  { id: 'penny', nome: 'Penny', tag: ['penny', 'penny-market'], marche: ['penny', 'san-fabio'] },
  { id: 'pam', nome: 'Pam Panorama', tag: ['pam', 'panorama', 'pam-panorama'], marche: ['pam', 'pam-panorama'] },
  { id: 'despar', nome: 'Despar', tag: ['despar', 'eurospar', 'interspar', 'spar'], marche: ['despar', 'spar'] },
  { id: 'iper', nome: 'Iper La grande i', tag: ['iper', 'iper-la-grande-i'], marche: [] },
  { id: 'bennet', nome: 'Bennet', tag: ['bennet'], marche: ['bennet'] },
  { id: 'crai', nome: 'Crai', tag: ['crai'], marche: ['crai'] },
  { id: 'selex', nome: 'Famila, A&O e altri Selex', tag: ['famila', 'famila-superstore', 'a-o', 'selex'], marche: ['selex'] },
  { id: 'gigante', nome: 'Il Gigante', tag: ['il-gigante', 'gigante'], marche: ['il-gigante'] },
  { id: 'sigma', nome: 'Sigma', tag: ['sigma'], marche: ['sigma'] },
  { id: 'tigre', nome: 'Tigre e Oasi', tag: ['tigre', 'oasi', 'gabrielli'], marche: [] },
  { id: 'todis', nome: 'Todis', tag: ['todis'], marche: ['todis'] },
  { id: 'ins', nome: "In's Mercato", tag: ['in-s', 'ins', 'in-s-mercato', 'ins-mercato'], marche: ['in-s'] },
  { id: 'unes', nome: 'Unes e Viaggiator Goloso', tag: ['unes', 'u2', 'il-viaggiator-goloso'], marche: ['unes', 'il-viaggiator-goloso', 'viaggiator-goloso'] },
  { id: 'dpiu', nome: 'Dpiù', tag: ['dpiu', 'dipiu'], marche: ['dpiu', 'maxidi'] },
  { id: 'deco', nome: 'Decò', tag: ['deco'], marche: ['deco'] },
  { id: 'ard', nome: 'Ard Discount', tag: ['ard-discount', 'ard'], marche: ['ard-discount'] },
  { id: 'prix', nome: 'Prix Quality', tag: ['prix', 'prix-quality'], marche: ['prix', 'prix-quality'] },
  { id: 'migross', nome: 'Migross', tag: ['migross'], marche: ['migross'] },
  { id: 'iperal', nome: 'Iperal', tag: ['iperal'], marche: ['iperal'] },
  { id: 'tigros', nome: 'Tigros', tag: ['tigros'], marche: ['tigros'] },
  { id: 'coal', nome: 'Coal', tag: ['coal'], marche: ['coal'] },
  { id: 'sisa', nome: 'Sisa', tag: ['sisa'], marche: ['sisa'] },
  { id: 'ali', nome: 'Alì e Alìper', tag: ['ali', 'aliper'], marche: ['ali', 'casa-ali'] },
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
