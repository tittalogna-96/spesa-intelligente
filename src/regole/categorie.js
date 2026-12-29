// Genere del prodotto. Prima si guardano le categorie di Open Food Facts, poi,
// se non bastano, le parole del nome. Vince la prima voce, quindi l'ordine conta.
// `ambiente` è una stima 0-100 usata solo quando Open Food Facts non ha
// calcolato l'impatto ambientale del prodotto.
const c = (id, nome, ambiente, tag, parole) => ({ id, nome, ambiente, tag, parole });
export const CATEGORIE = [
  c('sostituti', 'Alternative vegetali', 78, /(meat-analogues|meat-alternatives|dairy-substitutes|milk-substitutes|milk-alternatives|non-dairy|tofu|tempeh|seitan|cheese-substitutes|vegetarian-(patties|sausages))/, /\b(tofu|seitan|tempeh|(bevanda|drink|latte) (di |alla |d.)?(soia|avena|riso|mandorla|cocco)|(burger|cotolett\w|polpett\w|affettat\w) (veg\w*|di soia|vegetal\w))\b/i),
  c('infanzia', 'Prima infanzia', 50, /(baby-foods|baby-milks|infant-)/, /omogen[a-z]*zzat|latte (di )?(crescita|proseguimento)/i),
  c('uova', 'Uova', 45, /(^eggs$|chicken-eggs|farming-products-eggs)/, /^(\d+ )?uova(?! di pasqua| di cioccolat|.*\bpasta\b)/i),
  c('piatti', 'Piatti pronti e pizze', 45, /(^meals$|pizzas|prepared-meals|ready-meals|^sandwiches$|^soups$|microwave-meals|lasagne|prepared-salads)/, /\bpizz\w+|lasagn|cannelloni|tramezzin|\bzupp|vellutat|minestr|parmigiana di|arancin|supplì|insalata (di|russa)|poke|sushi|piatto pronto|risotto/i),
  c('salumi', 'Salumi e carni lavorate', 25, /(prepared-meats|^hams?$|prosciutt|^sausages$|salami|cured-|charcuterie|bresaola|mortadella|wurstel|frankfurter|pancetta|speck|cold-cuts)/, /prosciutt|salam[ei]\b|salamin|mortadell|bresaol|w[uü]rstel|pancett|\bspeck\b|\bcoppa\b|guancial|salsicc|cotechin|nduja|culatello|affettat/i),
  c('pesce', 'Pesce', 45, /(seafood|^fishes|fish-|-fish|tunas?$|salmon|anchov|sardine|mackerel|shrimp|mollusc|crustacean|cods?$|squid|mussel)/, /\btonn[oi]\b|salmon|merluzz|\balici\b|acciugh|sgombr|sardin|gamber|calamar|\bpolpo\b|seppi|vongol|\bcozz|nasello|platessa|\borat[ae]\b|branzin|\btrot[ae]\b|surimi|baccal|pesce|capesant/i),
  c('carne', 'Carne', 20, /(^meats|^beef|^pork|poultr|chicken|turkey|^veal|lamb|^meat-)/, /\bpollo\b|tacchin|hamburger|vitell|bovin|scottona|\bsuino|maiale|agnell|conigli|cotolett|spinacin|arrosto|bistecc|\bcarne\b/i),
  c('gelati', 'Gelati e dessert', 42, /(ice-cream|frozen-desserts|puddings|tiramisu)/, /gelat[oi]\b|ghiacciol|sorbett|budin|tirami|panna cotta|semifredd|profiterol/i),
  c('formaggi', 'Formaggi', 30, /(cheese|mozzarella|formagg|ricotta|mascarpone)/, /formagg|mozzarell|ricott|parmigiano|grana padano|pecorin|gorgonzol|provol|scamorz|burrat|stracchin|crescenz|robiol|mascarpon|asiago|fontin|emmental|\bbrie\b|\bfeta\b|caciott|squacqueron/i),
  c('confetture', 'Marmellate e confetture', 60, /(^|-)jams$|marmalades|fruit-jams|fruits?-preserves|fruits?-spreads/, /^\W*(bio\s+)?(confettur|composta\b|fiordifrutta)|^(?!.*\b(con|alla|all.|ripien\w*|crostat\w*|cornett\w*|croissant|biscott\w*|yogurt)\b).*(confettura|marmellata)/i),
  c('dolci', 'Biscotti, dolci e cioccolato', 45, /(biscuits|cakes|chocolate|sweet-snacks|confectioner|candies|pastries|sweet-spreads|sweet-pies|tartlets|crostat|^honeys|sweeteners|sugars|cocoa|chewing-gum|croissant|panettone|viennoiser|dessert-mixes)/, /biscott|frollin|cioccolat|croissant|cornett|merendin|\btort[ae]\b|crostat|panetton|pandor|colomb|caramell|marmellat|\bmiele\b|zucchero|wafer|plumcake|savoiard|amarett|cantucc|brioche|muffin|torron|crema (spalmabile|alle nocciole|di nocciole)|dolcific|cacao|chewing|cookies/i),
  c('latticini', 'Latte, yogurt e burro', 45, /(^dairies|^milks|yogurt|butters$|^creams$|fermented-milk|kefir)/, /yog(h)?urt|\blatte\b|\bburro\b|\bpanna\b|kefir|skyr/i),
  c('snack', 'Snack salati', 52, /(salty-snacks|crisps|crackers|appetizers|popcorn|taralli|^chips)/, /cracker|patatin|\bchips\b|taralli|tarallucc|grissin|pop ?corn|salatin|schiacciatin/i),
  c('alcolici', 'Birra, vino e alcolici', 50, /(^alcoholic|wines?$|beers?$|liqueur|spirits)/, /\bbirra\b|\bvino\b|prosecco|spumante|\bamaro\b|liquor|grappa|\brum\b|\bgin\b|vodka|lambrusco|chianti|montepulciano|limoncell/i),
  c('bevande', 'Bevande, caffè e tè', 60, /(^beverages$|^waters$|juices|nectars|sodas|coffee|(^|-)teas?$|syrups|-drinks$|carbonated)/, /\bacqua\b|succo|nettare|aranciata|\bcola\b|\bt[eèh]+a?\b|\bcaff[eè]|capsule|tisana|infuso|camomilla|limonata|chinotto|gassosa|\btonica\b|energy drink|spremuta|\borzo solubile/i),
  c('condimenti', 'Olio, sughi e condimenti', 58, /(sauces|condiments|oils$|^fats$|vinegar|spices|^salts?$|mayonnaise|ketchup|pestos?|dressings|broth|bouillon|olives$|herbs|yeast|raising-agent|food-additives|cooking-helpers)/, /\boli[oi]\b|aceto|\bsug[oh]i?\b|\bsalsa\b|\bpesto\b|ragù|maiones|ketchup|senape|\bsale\b|\bpepe\b|spezi|origano|dado|brodo|olive|capper|lievito|curcuma|cannella|paprika|rosmarino|basilico|besciamell/i),
  c('farine', 'Farine e amidi', 74, /(^|-)flours$|starches$|bread-mixes|pizza-mixes/, /^\W*(farin|semola|manitoba|fecola|amido|maizena|preparato per (pane|pizza|focacc|dolci))/i),
  c('cereali', 'Pasta, riso, pane e cereali', 74, /(cereals|pastas|rices?$|breads?$|flours|gnocchi|oat|muesli|couscous|polenta|^potatoes|cereals-and-potatoes)/, /\bpasta\b|spaghett|penne|fusill|rigaton|tagliatell|tagliolin|linguin|farfalle|orecchiett|tortellin|raviol|gnocch|\briso\b|\bpane\b|panin|pan (bauletto|carr)|piadin|focacci|farin|semola|cous|\bfarro\b|\borzo\b|avena|quinoa|muesli|granola|corn ?flakes|fette biscottate|gallett|polenta|patat|\bmais\b/i),
  c('legumi', 'Legumi, semi e frutta secca', 85, /(^legumes|pulses|beans|lentils|chickpeas|^nuts|seeds$)/, /\bceci\b|lenticch|fagiol|pisell|\bfave\b|lupin|\bsoia\b|\bnoci\b|mandorl|nocciol|pistacch|arachid|anacard|pinoli|semi di|frutta secca/i),
  c('frutta-verdura', 'Frutta e verdura', 84, /(fruits|vegetables|salads|mushrooms|tomatoes|berries)/, /insalat|pomodor|passata|spinac|zucchin|melanzan|carot|cipoll|\baglio\b|broccol|cavol|rucola|lattug|fungh|porcini|asparag|carciof|peperon|verdur|minestrone|banan|\bmel[ae]\b|\bper[ae]\b|aranc|limon|fragol|mirtill|ananas|\buva\b|kiwi|pesche|albicocc|prugn|datter|\bfichi\b|frutt/i),
  c('dolci', 'Biscotti, dolci e cioccolato', 45, /^(snacks|desserts|pies)$/, /(?!)/),
  c('altro', 'Altro', 50, /(?!)/, /(?!)/),
];
export const GENERI = CATEGORIE.filter((x, i, a) => a.findIndex((y) => y.id === x.id) === i);

export const senzaLingua = (t) => String(t).replace(/^[a-z]{2}:/, '').toLowerCase();
// Categorie-contenitore: comprendono quasi tutto e non dicono il genere.
const GENERICHE = /^(plant-based-foods(-and-beverages)?|beverages-and-beverages-preparations|fruits-and-vegetables-based-foods|vegetables-based-foods|fruits-based-foods|cereals-and-potatoes|farming-products)$/;

export function trovaCategoria(p) {
  const tutti = (p.categorie || []).map(senzaLingua);
  const tag = tutti.filter((t) => !GENERICHE.test(t));
  // un omogeneizzato di carne non è un salume, anche se la banca dati lo mette lì
  const infanzia = CATEGORIE.find((x) => x.id === 'infanzia');
  if (infanzia.parole.test(p.nome || '')) return infanzia;
  return CATEGORIE.find((x) => tag.some((t) => x.tag.test(t)))
    || CATEGORIE.find((x) => x.parole.test(p.nome || ''))
    || CATEGORIE.find((x) => tutti.some((t) => x.tag.test(t)))
    || CATEGORIE.at(-1);
}

/** Cibo per animali, cosmetici e altro finiti per errore nella banca dati. */
export const nonAlimento = (p) => (p.categorie || []).map(senzaLingua)
  .some((t) => /^(non-food-products|open-(pet-food|beauty|products)-facts|incorrect-product-type|non-open-products-facts|pet-supplies|animals-pet-supplies|pet-litter|suncare|sunscreen|in-sun-protections|cura personale|cane|gatto|casa|.*pet-food|(wet-|dry-)?(dog|cat)(-and-(dog|cat))?-food)$/.test(t))
  || /ceneri grezze|cellulosa grezza|sodium laureth|\bparfum\b/i.test(p.ingredienti || '')
  || /\b(shampoo|bagnoschiuma|dentifricio|detersiv\w+|crocchett\w+ (per )?(cani|gatti)|croccantini|ammorbident\w+)\b/i.test(p.nome || '');
