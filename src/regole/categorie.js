// Genere del prodotto. Vince la prima voce che combacia, quindi l'ordine conta.
// `ambiente` è una stima 0-100 usata solo quando Open Food Facts non ha
// calcolato l'impatto ambientale del prodotto.
const c = (id, nome, ambiente, tag) => ({ id, nome, ambiente, tag });
export const CATEGORIE = [
  c('sostituti', 'Alternative vegetali', 78, /(meat-analogues|meat-alternatives|dairy-substitutes|milk-substitutes|plant-based-(milk|cream|yogurt|beverages)|non-dairy|tofu|tempeh|seitan|cheese-substitutes|vegetarian-(patties|sausages))/),
  c('infanzia', 'Prima infanzia', 50, /(baby-foods|baby-milks|infant-)/),
  c('piatti', 'Piatti pronti e pizze', 45, /(^meals$|pizzas|prepared-meals|ready-meals|sandwiches|^soups$|microwave-meals|lasagne|prepared-salads)/),
  c('salumi', 'Salumi e carni lavorate', 25, /(prepared-meats|^hams?$|prosciutt|^sausages$|salami|cured-|charcuterie|bresaola|mortadella|wurstel|frankfurter|pancetta|speck|cold-cuts)/),
  c('pesce', 'Pesce', 45, /(seafood|^fishes|fish-|-fish|tunas?$|salmon|anchov|sardine|mackerel|shrimp|mollusc|crustacean|cods?$|squid|mussel)/),
  c('carne', 'Carne', 20, /(^meats|beef|pork|poultr|chicken|turkey|^veal|lamb|meat-)/),
  c('uova', 'Uova', 45, /(^eggs$|chicken-eggs|farming-products-eggs)/),
  c('formaggi', 'Formaggi', 30, /(cheese|mozzarella|formagg|ricotta|mascarpone)/),
  c('gelati', 'Gelati e dessert', 42, /(ice-cream|frozen-desserts|^desserts$|dairy-desserts|puddings|tiramisu)/),
  c('latticini', 'Latte, yogurt e burro', 45, /(dairies|^milks|yogurt|butters|creams$|fermented-milk|kefir)/),
  c('dolci', 'Biscotti, dolci e cioccolato', 45, /(biscuits|cakes|chocolate|sweet-snacks|confectioner|candies|pastries|sweet-spreads|spreads$|honeys|jams|sweeteners|sugars|cocoa|chewing-gum|croissant|panettone|viennoiser)/),
  c('snack', 'Snack salati', 52, /(salty-snacks|crisps|crackers|appetizers|popcorn|taralli|chips)/),
  c('alcolici', 'Birra, vino e alcolici', 50, /(alcoholic|wines|beers|liqueur|spirits)/),
  c('bevande', 'Bevande, caffè e tè', 60, /(beverages|waters|juices|sodas|coffee|teas?$|syrups|drinks)/),
  c('condimenti', 'Olio, sughi e condimenti', 58, /(sauces|condiments|oils|fats|vinegar|spices|salts?$|mayonnaise|ketchup|pestos?|dressings|broth|bouillon|olives|herbs)/),
  c('legumi', 'Legumi, semi e frutta secca', 85, /(legumes|pulses|beans|lentils|chickpeas|nuts|seeds)/),
  c('cereali', 'Pasta, riso, pane e cereali', 74, /(cereals|pastas|rices?$|breads|flours|gnocchi|oat|muesli|couscous|polenta|potatoes)/),
  c('frutta-verdura', 'Frutta e verdura', 84, /(fruits|vegetables|salads|mushrooms|tomatoes|berries)/),
  c('snack', 'Snack salati', 52, /^snacks$/),
  c('altro', 'Altro', 50, /.*/),
];
export const GENERI = CATEGORIE.filter((x, i, a) => a.findIndex((y) => y.id === x.id) === i);

export const senzaLingua = (t) => String(t).replace(/^[a-z]{2}:/, '').toLowerCase();

export function trovaCategoria(p) {
  const tag = (p.categorie || []).map(senzaLingua);
  return CATEGORIE.find((x) => tag.some((t) => x.tag.test(t))) || CATEGORIE.at(-1);
}
