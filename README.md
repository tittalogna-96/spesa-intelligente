# Spesa intelligente

Catalogo dei prodotti venduti nei supermercati italiani, con un voto da 0 a 100 per ambiente, rispetto degli animali e ingredienti.

- Ricerca per supermercato, genere, certificazione, nome o codice a barre
- Pro e contro, e il dettaglio dei punti che formano il voto
- Ogni ingrediente spiegato; in rosso quelli sospettati di favorire il cancro, con livello di prova e fonte, in giallo gli altri additivi
- Significato e limiti di ogni certificazione

## Mettere il sito online

1. In GitHub apri **Settings → Pages** e in **Source** scegli **GitHub Actions**.
2. Unisci la pull request in `main`, oppure avvia a mano **Actions → Pubblica il sito**.

Il sito sarà su `https://tittalogna-96.github.io/spesa-intelligente/`. Ogni lunedì **Aggiorna prodotti** scarica le novità e ripubblica.

## Provarlo sul computer

Serve Node 20 o successivo. Non ci sono dipendenze da installare.

```sh
npm run dev      # http://localhost:4173
npm test
npm run importa  # aggiorna i prodotti: scarica molti GB, meglio lasciarlo fare a GitHub
```

## Mettere le tue foto

Quasi tutti i prodotti hanno già la foto di Open Food Facts. Per aggiungerne una o sostituirla:

1. Chiama il file con il codice a barre del prodotto, per esempio `8076809573252.jpg`. Il codice è in fondo a ogni scheda. Vanno bene JPG, PNG e WebP, non HEIC.
2. Su GitHub apri la cartella `foto`, poi **Add file → Upload files**, trascina una o più foto e conferma.

Il sito si ripubblica da solo e riduce le foto troppo grandi. Usa foto scattate da te o di cui hai i diritti.

## Aggiungere il codice di un uovo

Quando il metodo di allevamento non risulta, chi guarda la scheda può scrivere il codice del guscio, ma vale solo nel suo browser. Per salvarlo per tutti, aggiungi codice a barre e codice dell'uovo in `dati/uova.json`:

```json
{ "8001120713971": "2IT001TO036" }
```

## Aggiungere o correggere prodotti

In `dati/aggiunte.json` puoi correggere un prodotto o aggiungerne uno nuovo. Scrivi solo i campi che servono:

```json
{
  "8001234567890": {
    "nome": "Yogurt bianco intero",
    "marca": "Marca",
    "negozi": ["esselunga", "coop"],
    "categorie": ["en:yogurts"],
    "ingredienti": "latte intero, fermenti lattici",
    "nutrienti": { "kcal": 64, "grassi": 3.6, "saturi": 2.5, "carboidrati": 4, "zuccheri": 4, "proteine": 3.8, "sale": 0.13 },
    "etichette": ["en:organic"]
  }
}
```

I prodotti che nessuno ha collegato a un supermercato stanno in `dati/prodotti-altri.jsonl`.

## Dove si modifica cosa

| Cosa | File |
| --- | --- |
| Ingredienti in rosso, livelli e fonti | `src/regole/segnalati.js` |
| Spiegazioni degli ingredienti | `src/regole/glossario.js` |
| Allevamento, punti tolti e codice uova | `src/regole/allevamento.js` |
| Età dell'etichetta | `src/regole/freschezza.js` |
| Additivi: origine, effetti, dose | `src/regole/additivi.js` ed `effetti.js` |
| Filtri per voto e certificazioni | `src/regole/filtri.js` |
| Valori nutrizionali e filtri | `src/regole/nutrizione.js` |
| Zuccheri aggiunti | `src/regole/zuccheri.js` |
| Guida alla tracciabilità e dati per prodotto | `src/regole/tracciabilita.js` |
| Certificazioni | `src/regole/certificazioni.js` |
| Pesi e regole del voto | `src/regole/punteggio.js` |
| Supermercati e marchi privati | `src/regole/supermercati.js` |
| Generi | `src/regole/categorie.js` |
| Aspetto e pagine | `src/sito/` |

I voti sono ricalcolati a ogni pubblicazione, quindi basta cambiare una regola.

## Prezzi e fonti

I prezzi vengono da [Open Prices](https://prices.openfoodfacts.org) (`dati/prezzi.jsonl`), si aggiornano ogni lunedì e non contano nel voto. Tutte le fonti citate stanno in `src/regole/fonti.js`; un controllo settimanale segnala quelle non più raggiungibili.

## Limiti dei dati

I prodotti vengono da [Open Food Facts](https://it.openfoodfacts.org), compilato da volontari. Non copre tutto l'assortimento, e il supermercato è quello segnalato dagli utenti.

## Licenze

Il codice segue il file `LICENSE`. `dati/prodotti.jsonl` e `dati/prezzi.jsonl` derivano da Open Food Facts e Open Prices e sono distribuiti con licenza [ODbL](https://opendatacommons.org/licenses/odbl/1-0/). Le foto sono CC BY-SA. Il carattere Barlow è OFL.
