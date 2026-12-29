import { SUPERMERCATI } from './regole/supermercati.js';
import { GENERI } from './regole/categorie.js';
import { CERTIFICAZIONI } from './regole/certificazioni.js';
import { SEGNALATI, LIVELLI, CARNE_LAVORATA, CARNE_ROSSA, ALCOL } from './regole/segnalati.js';
import { METODI_UOVA, PENALITA, leggiCodiceUovo } from './regole/allevamento.js';
import { valuta, classe, GIUDIZI, PESI, ADDITIVI } from './regole/punteggio.js';
import { ATTREZZI, GUIDA, NOTA_DECRETI, ZONE_FAO, ZONE_MED, tracciaProdotto } from './regole/tracciabilita.js';
import { PUNTI_ZUCCHERI } from './regole/zuccheri.js';
import { FONTI } from './regole/fonti.js';
import { CAMPI, normalizza } from './regole/normalizza.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const FOTO = 'https://images.openfoodfacts.org/images/products/';
const PASSO = 48;
const piatto = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const nomeGenere = Object.fromEntries(GENERI.map((g) => [g.id, g.nome]));
const nomeCatena = Object.fromEntries(SUPERMERCATI.map((s) => [s.id, s.nome]));
const nomeCert = Object.fromEntries(CERTIFICAZIONI.map((c) => [c.id, c.nome]));

const ADDITIVI_ROSSI = new Set(SEGNALATI.filter((s) => s.additivi.length).map((s) => s.id));
let prodotti = []; let cifre = 2;
let catena = ''; let mostrati = PASSO; let trovati = [];
const pronto = fetch('dati/indice.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((d) => {
  cifre = d.cifre;
  prodotti = d.prodotti.map(([codice, nome, marca, catene, genere, voto, ambiente, animali, rossi, cert, foto, additivi, vegetale, ignoto, prezzo, zuccheri]) => (
    { codice, nome, marca, catene, genere, voto, ambiente, animali, rossi, cert, additivi, vegetale, ignoto, prezzo, zuccheri, foto: foto && (foto.startsWith('foto/') ? foto : FOTO + foto), testo: piatto(`${nome} ${marca} ${codice}`) }));
  if (d.aggiornato) $('data').textContent = `Ultima modifica nei dati: ${new Date(d.aggiornato * 1000).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}.`;
});

/* Confezione disegnata, usata quando la foto manca */
const FORME = {
  scatola: '<path d="M14 22h60v112H14z"/><path d="M74 22l12-9v112l-12 9z" fill-opacity=".65"/><path d="M14 22l12-9h60l-12 9z" fill-opacity=".8"/>',
  bottiglia: '<path d="M40 8h20v26c0 12 16 16 16 34v60a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6V68c0-18 16-22 16-34z"/>',
  vasetto: '<path d="M20 40h60v10H20z" fill-opacity=".65"/><path d="M22 50h56l-6 84H28z"/>',
  vaschetta: '<path d="M6 82h88l-9 52H15z"/><path d="M6 74h88v8H6z" fill-opacity=".65"/>',
  busta: '<path d="M18 18c20 6 44 6 64 0-5 38-5 78 0 116-20-6-44-6-64 0 5-38 5-78 0-116z"/>',
};
const TINTE = { salumi: ['vaschetta', '#b0606a'], carne: ['vaschetta', '#9c4a45'], pesce: ['vaschetta', '#3d7fa6'], uova: ['vaschetta', '#a9814f'], formaggi: ['vaschetta', '#c79a2b'], latticini: ['vasetto', '#5b8fb9'], gelati: ['vasetto', '#a8739b'], condimenti: ['bottiglia', '#6f7d2a'], bevande: ['bottiglia', '#33877a'], alcolici: ['bottiglia', '#5c3b54'], 'frutta-verdura': ['busta', '#4f8a3a'], snack: ['busta', '#bf6a22'], legumi: ['busta', '#7f6a35'], cereali: ['scatola', '#345f95'], farine: ['busta', '#a58b52'], confetture: ['vasetto', '#7d4a6e'], dolci: ['scatola', '#7a4b35'], sostituti: ['scatola', '#3f8060'] };
const disegno = (g) => { const [f, t] = TINTE[g] || ['scatola', '#77706a']; return `<svg viewBox="0 0 100 140" fill="${t}" aria-hidden="true">${FORME[f]}<path d="M30 88h34v22H30z" fill="#fff" fill-opacity=".85"/></svg>`; };
const immagine = (url, g) => (url.startsWith(FOTO) || /^foto\/\d+\.\w+$/.test(url) ? `<img src="${esc(url)}" alt="" loading="lazy" data-g="${esc(g)}">` : disegno(g));
document.addEventListener('error', (e) => { if (e.target.dataset?.g) e.target.outerHTML = disegno(e.target.dataset.g); }, true);

const euro = (n) => n.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });
const giorno = (d) => new Date(`${d}T12:00`).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
const meseAnno = (d) => new Date(`${d}T12:00`).toLocaleDateString('it-IT', { month: 'short', year: 'numeric' });
const voto = (n) => `<strong class="voto c-${classe(n)}">${n ?? '?'}<i>${GIUDIZI[classe(n)]}</i></strong>`;

/* ---------- elenco ---------- */
const scelte = (el, prima, voci) => { el.innerHTML = `<option value="">${prima}</option>${voci.map(([v, t, n]) => `<option value="${v}">${t} (${n.toLocaleString('it-IT')})</option>`).join('')}`; };
const quanti = (f) => prodotti.reduce((n, p) => n + (f(p) ? 1 : 0), 0);

function preparaFiltri() {
  const catene = SUPERMERCATI.map((s) => [s.id, s.nome, quanti((p) => p.catene.includes(s.id))]).filter((x) => x[2]).sort((a, b) => b[2] - a[2]);
  $('catene').innerHTML = [['', 'Tutti', prodotti.length], ...catene].map(([id, n, q]) => `<button type="button" data-c="${id}" aria-pressed="${id === catena}">${esc(n)} <small>${q.toLocaleString('it-IT')}</small></button>`).join('');
  scelte($('f-genere'), 'Tutti i generi', GENERI.map((g) => [g.id, g.nome, quanti((p) => p.genere === g.id)]).filter((x) => x[2]));
  scelte($('f-cert'), 'Qualsiasi', CERTIFICAZIONI.map((c) => [c.id, c.nome, quanti((p) => p.cert.includes(c.id))]).filter((x) => x[2]).sort((a, b) => b[2] - a[2]));
}

function tessera(p) {
  return `<li><a href="#p-${esc(p.codice)}"><span class="foto">${immagine(p.foto, p.genere)}</span><span class="cartellino"><b>${esc(p.nome)}</b><span>${esc(p.marca || 'Marca non indicata')}</span>${voto(p.voto)}${p.prezzo ? `<em class="p">${euro(p.prezzo[0])} <small>${meseAnno(p.prezzo[1])}</small></em>` : ''}${p.rossi.length ? `<em class="r">${p.rossi.length === 1 ? '1 voce in rosso' : `${p.rossi.length} voci in rosso`}</em>` : ''}${p.additivi ? `<em class="g">${p.additivi === 1 ? '1 additivo' : `${p.additivi} additivi`}</em>` : ''}${p.zuccheri ? '<em class="z">Zuccheri aggiunti</em>' : ''}${p.cert.length ? `<em class="m">${p.cert.slice(0, 2).map((c) => esc(nomeCert[c])).join(', ')}${p.cert.length > 2 ? ` e altre ${p.cert.length - 2}` : ''}</em>` : ''}${p.ignoto ? '<em class="m">Allevamento non dichiarato</em>' : ''}</span></a></li>`;
}

function filtra() {
  const q = piatto($('q').value.trim()).split(/\s+/).filter(Boolean);
  const genere = $('f-genere').value; const cert = $('f-cert').value;
  trovati = prodotti.filter((p) => (!catena || p.catene.includes(catena)) && (!genere || p.genere === genere) && (!cert || p.cert.includes(cert))
    && (!$('f-rosso').checked || (!p.rossi.length && p.additivi != null)) && (!$('f-add').checked || (p.additivi === 0 && !p.rossi.some((r) => ADDITIVI_ROSSI.has(r)))) && (!$('f-zuccheri').checked || p.zuccheri === 0) && (!$('f-veg').checked || p.vegetale) && (!$('f-prezzo').checked || p.prezzo) && q.every((x) => p.testo.includes(x)));
  const per = { voto: (p) => -(p.voto ?? -1), peggiore: (p) => p.voto ?? 999, ambiente: (p) => -(p.ambiente ?? -1), animali: (p) => -(p.animali ?? -1) }[$('f-ordine').value];
  trovati.sort(per ? (a, b) => per(a) - per(b) : (a, b) => a.nome.localeCompare(b.nome, 'it'));
  mostrati = PASSO;
  mostra();
  if (!trovati.length && q.length === 1 && /^\d{8,14}$/.test(q[0])) {
    $('conta').innerHTML = `Questo codice non è ancora nel catalogo. <a href="#p-${q[0]}">Cercalo su Open Food Facts e calcola il voto</a>`;
  }
}
function mostra() {
  $('conta').textContent = trovati.length ? `${trovati.length.toLocaleString('it-IT')} prodotti${catena ? ` da ${nomeCatena[catena]}` : ''}, di cui ${trovati.filter((p) => p.voto != null).length.toLocaleString('it-IT')} con abbastanza dati per un voto` : 'Nessun prodotto con questi filtri. Prova a toglierne uno.';
  $('lista').innerHTML = trovati.slice(0, mostrati).map(tessera).join('');
  $('altri').hidden = trovati.length <= mostrati;
}
$('catene').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  catena = b.dataset.c;
  for (const x of $('catene').children) x.setAttribute('aria-pressed', x === b);
  filtra();
});
let attesa;
$('q').addEventListener('input', () => { clearTimeout(attesa); attesa = setTimeout(filtra, 150); });
$('cerca').addEventListener('submit', (e) => { e.preventDefault(); filtra(); });
for (const id of ['f-genere', 'f-cert', 'f-ordine', 'f-rosso', 'f-add', 'f-zuccheri', 'f-veg', 'f-prezzo']) $(id).addEventListener('change', filtra);
$('altri').addEventListener('click', () => {
  const da = mostrati; mostrati += PASSO;
  $('lista').insertAdjacentHTML('beforeend', trovati.slice(da, mostrati).map(tessera).join(''));
  $('altri').hidden = trovati.length <= mostrati;
  $('lista').children[da]?.querySelector('a').focus();
});

/* ---------- scheda ---------- */
const cita = (lista) => (lista?.length ? `<p class="fonti">${lista.length > 1 ? 'Fonti' : 'Fonte'}: ${lista.map((x) => `<a href="${esc(x.url)}">${esc(x.titolo)}</a>`).join(', ')}</p>` : '');
const fonti = (s) => cita(s.fonti);
const schedaOFF = (p, titolo = 'Open Food Facts, scheda del prodotto') => ({ titolo, url: `https://it.openfoodfacts.org/prodotto/${p.codice}` });
const segnalata = (s, etichetta) => `<div class="segnato"><dt>${esc(etichetta || s.nome)}<br><span class="livello">${LIVELLI[s.livello].breve}: ${LIVELLI[s.livello].nome.toLowerCase()}</span></dt><dd>${esc(s.perche)}${fonti(s)}</dd></div>`;
const certificazione = (c) => `<div class="cert ${c.tipo === 'dichiarazione' ? 'dich' : ''}"><div class="sigla" aria-hidden="true">${esc(c.sigla)}</div><div><h3>${esc(c.nome)}</h3><p>${esc(c.significa)}</p><p><b>Cosa non garantisce.</b> ${esc(c.limiti)}</p><p><small>${c.tipo === 'certificazione' ? 'Certificazione con controlli' : 'Dichiarazione in etichetta'}. ${esc(c.chi)}.</small></p>${cita([c.fonte])}</div></div>`;
const asse = (titolo, a, extra = '') => `<div><h3><span>${titolo}</span><span>${a.punti ?? '?'}/100</span></h3><div class="barra"><div class="c-${classe(a.punti)}" style="width:${a.punti ?? 0}%"></div></div><ul>${a.motivi.map(([, t]) => `<li>${esc(t)}</li>`).join('')}</ul>${extra}</div>`;

async function carica(codice) {
  await pronto;
  const r = await fetch(`dati/schede/${codice.slice(-cifre)}.json`);
  const p = r.ok ? (await r.json())[codice] : null;
  if (p) return p;
  const o = await fetch(`https://world.openfoodfacts.org/api/v2/product/${codice}.json?fields=${CAMPI.join(',')}`);
  const d = o.ok ? await o.json() : null;
  return d?.product ? normalizza(d.product) : null;
}

let richiesta = 0;
async function scheda(codice) {
  const el = $('v-scheda'); const mia = ++richiesta;
  el.innerHTML = '<div class="banda"><p>Carico la scheda…</p></div>';
  let p = null;
  try { p = await carica(codice); } catch { /* rete assente: messaggio sotto */ }
  if (mia !== richiesta) return;
  if (!p) { el.innerHTML = `<div class="banda"><a class="indietro" href="#prodotti">Torna ai prodotti</a><h1>Prodotto non trovato</h1><p>Il codice ${esc(codice)} non è nel catalogo e non è stato possibile leggerlo da Open Food Facts. Se hai il prodotto in mano puoi <a href="https://it.openfoodfacts.org/prodotto/${esc(codice)}">aggiungerlo tu</a>: comparirà qui al prossimo aggiornamento.</p></div>`; return; }
  p.codiceUovo ||= ricorda(codice);
  disegna(el, p);
}

/* Il codice letto sul guscio resta solo in questo browser */
const chiave = (c) => `uovo-${c}`;
function ricorda(c, valore) {
  try {
    if (valore === undefined) return localStorage.getItem(chiave(c)) || '';
    if (valore) localStorage.setItem(chiave(c), valore); else localStorage.removeItem(chiave(c));
  } catch { /* memoria del browser non disponibile */ }
  return '';
}

function traccia(p, v) {
  const { guida, righe } = tracciaProdotto(p, v);
  const g = GUIDA.find((x) => x.id === guida);
  return `<dl class="traccia">${righe.map(([k, x, nota]) => `<div${x ? '' : ' class="vuoto"'}><dt>${esc(k)}</dt><dd>${x ? esc(x) : 'Non risulta dai dati'}${x && nota ? `<small>${esc(nota)}</small>` : ''}</dd></div>`).join('')}</dl>
  <p class="nota">“Non risulta” vuol dire che nessuno l’ha trascritto: può comunque essere sulla confezione. <a href="#tracciabilita">Cosa cercare in etichetta: ${esc(g.nome.toLowerCase())}</a></p>${cita([schedaOFF(p, 'etichetta su Open Food Facts'), ...g.fonti.slice(0, 2)])}`;
}

/** Prezzi rilevati da volontari, dal più recente, con costo al chilo o al litro quando si può. */
function prezzi(p) {
  const pagina = { titolo: 'Open Prices, prezzi di questo prodotto', url: `https://prices.openfoodfacts.org/products/${p.codice}` };
  if (!p.prezzi?.length) return `<p>Nessun prezzo ancora rilevato in Italia per questo prodotto. <a href="${pagina.url}">Aggiungilo su Open Prices</a></p>`;
  const righe = p.prezzi.map((x) => {
    const misura = { g: 'kg', ml: 'l' }[x.unita];
    const alKg = misura && x.quantita > 0 ? `${euro(x.prezzo / x.quantita * 1000)} al ${misura === 'kg' ? 'kg' : 'litro'}` : '';
    return `<li><strong>${euro(x.prezzo)}</strong><span>${esc([x.negozio, x.citta].filter(Boolean).join(', ') || 'Negozio non indicato')}<br><small>${giorno(x.data)}${x.offerta ? `, in offerta${x.pieno ? ` (prezzo pieno ${euro(x.pieno)})` : ''}` : ''}${alKg ? `, ${alKg}` : ''}. <a href="https://prices.openfoodfacts.org/prices/${Number(x.id)}">Fonte: rilevazione ${Number(x.id)}</a></small></span></li>`;
  }).join('');
  return `<ul class="prezzi">${righe}</ul><p class="nota">Prezzi segnalati da volontari in un negozio e in un giorno precisi: oggi nel tuo punto vendita possono essere diversi. Non contano nel voto.</p>${cita([pagina])}`;
}

const ERRORE_UOVO = 'Codice non riconosciuto. Comincia con una cifra da 0 a 3, per esempio 2IT001TO036.';
const dettagli = (c) => `<b>${c.cifra}, ${c.nome.toLowerCase()}.</b> ${c.spiega}${c.paese ? ` Paese ${esc(c.paese)}${c.comune ? `, comune con codice ISTAT ${esc(c.comune)}, provincia ${esc(c.provincia)}` : ''}${c.azienda ? `, allevamento ${esc(c.azienda)}` : ''}.` : ''}`;
/** Modulo per il codice dell'uovo. `noto` è il metodo già ricavato dai dati del prodotto. */
function lettore(testo = '', noto = null, id = 'codice-uovo') {
  const c = leggiCodiceUovo(testo);
  const scala = Object.entries(METODI_UOVA).map(([n, m]) => `<li${n === (c?.cifra ?? noto) ? ' aria-current="true"' : ''}><strong>${n}</strong><span><b>${m.nome}</b><br>${m.spiega}</span></li>`).join('');
  const esito = c ? dettagli(c) : noto != null ? `Dai dati del prodotto risulta il codice ${noto}. Se sul guscio leggi altro, scrivilo qui.` : 'Il metodo di allevamento di queste uova non risulta. Scrivi il codice che leggi sul guscio e il voto si aggiorna.';
  return `<form class="uovo"><label for="${id}">Codice stampato sull’uovo</label><div><input id="${id}" type="search" autocomplete="off" autocapitalize="characters" placeholder="2IT001TO036" value="${esc(testo)}"><button>Leggi il codice</button></div><p class="esito" aria-live="polite">${esito}</p>${c ? '<p class="nota">Vale solo in questo browser.</p>' : ''}</form><ol class="metodi">${scala}</ol>`;
}

function disegna(el, p) {
  const v = valuta(p);
  document.title = `${p.nome} | Spesa intelligente`;
  const alimento = v.segnalati.filter((s) => [CARNE_LAVORATA, CARNE_ROSSA, ALCOL].includes(s));
  const righe = v.voci.map((x) => (x.segnalato ? segnalata(x.segnalato, x.daOFF ? `${x.testo}, rilevato da Open Food Facts` : x.testo)
    : `<div${x.additivo ? ' class="giallo"' : x.zucchero ? ' class="viola"' : ''}><dt>${esc(x.testo)}${x.daOFF ? ', rilevato da Open Food Facts' : ''}${x.additivo ? '<br><span class="livello">Additivo</span>' : x.zucchero ? '<br><span class="livello">Zucchero aggiunto</span>' : ''}</dt><dd>${esc(x.spiega || 'Spiegazione non ancora disponibile.')}${cita(x.fonti)}</dd></div>`)).join('');
  el.innerHTML = `
  <div class="banda apertura"><a class="indietro" href="#prodotti">Torna ai prodotti</a>
    <div class="capo"><div class="foto">${immagine(p.immagine, v.categoria.id)}</div>
    <div><h1>${esc(p.nome)}</h1><p>${esc([p.marca, p.quantita, nomeGenere[v.categoria.id]].filter(Boolean).join(', '))}</p>
    <p>${p.supermercati.length ? `<b>Segnalato da:</b> ${p.supermercati.map((s) => esc(nomeCatena[s])).join(', ')}` : 'Supermercato non indicato'}</p>${p.immagine ? '' : `<p><a href="https://it.openfoodfacts.org/prodotto/${esc(p.codice)}">Manca la foto: aggiungila su Open Food Facts</a></p>`}</div>${voto(v.totale)}</div></div>
  <div class="banda"><div class="assi">${asse('Ambiente', v.ambiente, v.ambiente.stima ? (v.ambiente.punti != null ? '<p class="nota">È una stima nostra: mancano i dati per il calcolo preciso. <a href="#metodo">Come la facciamo</a></p>' : '') : cita([FONTI.green, schedaOFF(p, 'dati del prodotto')]))}${asse('Animali', v.animali, `${v.animali.ignoto ? '<p class="nota">Manca un’informazione, quindi il voto reale potrebbe essere diverso.</p>' : ''}${cita([...(p.codiceUovo ? [{ titolo: 'codice letto sul guscio', url: '#tracciabilita' }] : []), ...(v.animali.specie.includes('uova') ? [FONTI.uova] : []), schedaOFF(p, 'etichetta su Open Food Facts')])}`)}${asse('Ingredienti', v.ingredienti, cita([...(p.nova ? [FONTI.nova] : []), schedaOFF(p, 'etichetta su Open Food Facts')]))}</div></div>
  <div class="banda piano"><h2>Prezzi rilevati</h2>${prezzi(p)}</div>
  <div class="banda"><div class="due"><div><h2>Pro</h2><ul>${v.pro.map((t) => `<li>${esc(t)}</li>`).join('') || '<li>Nessun punto di forza rilevato</li>'}</ul></div><div class="contro"><h2>Contro</h2><ul>${v.contro.map((t) => `<li${v.segnalati.some((s) => t.startsWith(`${s.nome}:`)) ? ' class="r"' : /in giallo$/.test(t) ? ' class="g"' : /^Zuccheri aggiunti/.test(t) ? ' class="z"' : ''}>${esc(t)}</li>`).join('') || '<li>Nessun punto debole rilevato</li>'}</ul></div></div></div>
  <div class="banda"><h2>Tracciabilità</h2>${traccia(p, v)}</div>
  ${v.categoria.id === 'uova' ? `<div class="banda"><h2>Codice sul guscio</h2>${lettore(p.codiceUovo, v.animali.allevamento?.codice)}</div>` : ''}
  <div class="banda piano"><h2>Ingredienti spiegati</h2>${v.voci.length ? `${cita([schedaOFF(p, `lista trascritta su Open Food Facts${p.aggiornato ? `, scheda modificata il ${new Date(p.aggiornato * 1000).toLocaleDateString('it-IT')}` : ''}`)])}<p class="nota">Dove non c’è una fonte, la spiegazione è una descrizione generale scritta per questo sito.</p>` : ''}${p.lingua && p.lingua !== 'it' ? '<p class="nota">La lista non è disponibile in italiano, quindi alcune spiegazioni mancano e qualche segnalazione può sfuggire.</p>' : ''}
    ${v.segnalati.length ? '<p>Il <b class="rosso">rosso</b> indica quanto è solida la prova di un legame con il cancro, non quanto rischi con una porzione. <a href="#ingredienti">Cosa significano i livelli</a></p>' : ''}${v.additivi ? '<p>Il <b class="evid">giallo</b> indica un additivo autorizzato: non è sospetto, ma toglie qualche punto agli ingredienti.</p>' : ''}${v.zuccheri.presenti ? '<p>Il <b class="evid z">viola</b> indica uno zucchero aggiunto, comprese le forme meno evidenti come sciroppi, destrosio e succhi concentrati.</p>' : ''}
    <dl class="ingr">${alimento.map((s) => segnalata(s)).join('')}${righe}</dl>${v.voci.length ? '' : '<p>Nessuno ha ancora trascritto la lista degli ingredienti di questo prodotto.</p>'}</div>
  <div class="banda"><h2>Certificazioni e diciture</h2>${v.certificazioni.length ? cita([schedaOFF(p, 'marchi registrati su Open Food Facts')]) : ''}${v.certificazioni.map(certificazione).join('') || '<p>Non risultano certificazioni per questo prodotto.</p>'}</div>
  <div class="banda piano">${p.immagine ? `<p>${p.immagine.startsWith(FOTO) ? `Foto: volontari di <a href="${schedaOFF(p).url}">Open Food Facts</a>, licenza CC BY-SA.` : 'Foto caricata da chi cura il sito.'}</p>` : ''}<p>Hai notato un errore? <a href="https://it.openfoodfacts.org/prodotto/${esc(p.codice)}">Correggi la scheda su Open Food Facts</a>. Codice a barre ${esc(p.codice)}.</p></div>`;
  el.querySelector('.uovo')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const testo = el.querySelector('#codice-uovo').value.trim();
    if (testo && !leggiCodiceUovo(testo)) { el.querySelector('.esito').textContent = ERRORE_UOVO; return; }
    ricorda(p.codice, testo);
    disegna(el, { ...p, codiceUovo: testo });
    el.querySelector('#codice-uovo').focus();
  });
}

/* ---------- pagine fisse ---------- */
$('v-ingredienti').innerHTML = `<div class="banda apertura"><h1>Cosa vogliono dire i colori</h1><p class="intro">Il rosso segnala un sospetto documentato. Accanto trovi quanto è forte la prova e da dove viene. Il giallo segnala tutti gli altri additivi, il viola gli zuccheri aggiunti.</p></div>
<div class="banda"><h2>Quanto è solida la prova</h2><dl class="ingr">${Object.values(LIVELLI).map((l) => `<div><dt><span class="livello">${l.breve}</span><br>${l.nome}</dt><dd>${l.spiega}</dd></div>`).join('')}</dl>
<p class="nota">La IARC valuta se una sostanza può causare il cancro, non quanto è probabile che accada alle dosi normali. Tutti gli additivi in vendita, salvo il biossido di titanio ormai vietato, sono ammessi nell’Unione europea entro limiti di legge.</p></div>
<div class="banda piano"><h2>Cosa segnaliamo</h2><dl class="ingr">${[CARNE_LAVORATA, ALCOL, CARNE_ROSSA, ...SEGNALATI].map((s) => segnalata(s)).join('')}</dl></div>
<div class="banda"><h2>Perché non tutti gli emulsionanti</h2><p>Gli emulsionanti sono una famiglia molto varia. Nello studio francese del 2024 le associazioni più robuste riguardavano i mono- e digliceridi e le carragenine. Lecitine e altri emulsionanti sono in giallo, perché oggi non c’è una prova sufficiente per metterli in rosso.</p><h2>Cosa vuol dire il giallo</h2><dl class="ingr"><div class="giallo"><dt>Lecitina di soia<br><span class="livello">Additivo</span></dt><dd>Esempio. In giallo c’è ogni additivo che riconosciamo: emulsionanti, conservanti, coloranti, addensanti, dolcificanti, correttori di acidità e così via. Alcuni sono di sintesi, altri di origine naturale, come la vitamina C o la pectina. Sono tutti autorizzati. Ognuno toglie ${ADDITIVI.ognuno} punti agli ingredienti, fino a ${ADDITIVI.massimo}.</dd></div></dl>${cita([FONTI.additivi])}<h2>Cosa vuol dire il viola</h2><dl class="ingr"><div class="viola"><dt>Sciroppo di glucosio<br><span class="livello">Zucchero aggiunto</span></dt><dd>Esempio. In viola ci sono zucchero, sciroppi, destrosio, fruttosio, miele e succhi concentrati usati per dolcificare. Non segnaliamo gli zuccheri già presenti in latte e frutta. Tolgono ${PUNTI_ZUCCHERI.tanto} punti agli ingredienti se sono tra i primi tre, altrimenti ${PUNTI_ZUCCHERI.poco}: la lista va dal più al meno presente.</dd></div></dl>${cita([FONTI.zuccheri, FONTI.senzaZuccheri, FONTI.etichette])}</div>`;
$('v-certificazioni').innerHTML = `<div class="banda apertura"><h1>Cosa vogliono dire i marchi</h1><p class="intro">Il cerchio continuo è una certificazione con controlli. Il cerchio tratteggiato è una dichiarazione del produttore.</p></div><div class="banda">${CERTIFICAZIONI.map(certificazione).join('')}</div>`;
const griglia = (o) => `<ul class="zone">${Object.entries(o).map(([k, n]) => `<li><strong>${k}</strong> ${esc(n)}</li>`).join('')}</ul>`;
function blocco(b) {
  const corpo = `${b.testo ? `<p>${esc(b.testo)}</p>` : ''}${b.righe ? `<dl class="guida">${b.righe.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>` : ''}
  ${b.attrezzi ? `<p>Dal più delicato al più pesante per fondali e altre specie, in linea generale. Conta molto anche come è gestita la singola pesca.</p><div class="attrezzi">${ATTREZZI.map((a) => `<div><h4>${esc(a.nome)}</h4><p>${esc(a.come)}</p><p><b>Sul mare.</b> ${esc(a.mare)}</p><p><b>Sulla qualità.</b> ${esc(a.qualita)}</p>${cita(a.fonti)}</div>`).join('')}</div>` : ''}
  ${b.zone ? `${griglia(ZONE_FAO)}<h4>Dentro la zona 37</h4>${griglia(ZONE_MED)}` : ''}${b.fonti ? cita(b.fonti) : ''}`;
  return b.chiuso ? `<details><summary>${esc(b.titolo)}</summary>${corpo}</details>` : `<h3>${esc(b.titolo)}</h3>${corpo}`;
}
const STATO = { Obbligatorio: 'si', Facoltativo: 'no', 'Decreto italiano': 'temp' };
$('v-tracciabilita').innerHTML = `<div class="banda apertura"><h1>Da dove viene quello che mangi</h1><p class="intro">Cosa deve dire l’etichetta, genere per genere, e cosa invece dipende dalla volontà del produttore. Dove non c’è una fonte, il testo è una spiegazione generale di questo sito.</p>
<div class="salti">${GUIDA.map((g) => `<button type="button" data-g="${g.id}">${esc(g.nome)}</button>`).join('')}</div></div>
${GUIDA.map((g, i) => `<div class="banda${i % 2 ? ' piano' : ''}" id="g-${g.id}"><h2>${esc(g.nome)}</h2><p>${esc(g.intro)}</p>
${g.codice ? `<ol class="codice" aria-label="Esempio di codice: ${g.codice.map((x) => x[0]).join(' ')}">${g.codice.map(([c, k, t]) => `<li><strong>${c}</strong><b>${esc(k)}</b><span>${esc(t)}</span></li>`).join('')}</ol><h3>Prova con il tuo uovo</h3><div id="lettore-uova">${lettore('', null, 'codice-libero')}</div>` : ''}
<h3>Cosa cercare in etichetta</h3><dl class="guida">${g.righe.map(([k, t, o]) => `<div><dt>${esc(k)}<br><span class="obbligo ${STATO[o]}">${o}</span></dt><dd>${esc(t)}</dd></div>`).join('')}</dl>
${g.righe.some((x) => x[2] === 'Decreto italiano') ? `<p class="nota">${esc(NOTA_DECRETI)}</p>` : ''}${cita(g.fonti)}
${(g.blocchi || []).map(blocco).join('')}
${g.marchi ? `<details><summary>Cosa vogliono dire le certificazioni (${g.marchi.length})</summary><dl class="guida">${g.marchi.map((id) => CERTIFICAZIONI.find((c) => c.id === id)).map((c) => `<div><dt>${esc(c.nome)}<br><span class="obbligo ${c.tipo === 'certificazione' ? 'si' : 'no'}">${c.tipo === 'certificazione' ? 'Con controlli' : 'Dichiarazione'}</span></dt><dd>${esc(c.significa)} <b>Cosa non garantisce.</b> ${esc(c.limiti)}${cita([c.fonte])}</dd></div>`).join('')}</dl></details>` : ''}</div>`).join('')}`;
document.querySelector('.salti').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const t = $(`g-${b.dataset.g}`); t.scrollIntoView(); t.tabIndex = -1; t.focus({ preventScroll: true });
});
$('lettore-uova').querySelector('.esito').textContent = 'Scrivi il codice completo oppure solo la prima cifra.';
$('lettore-uova').addEventListener('submit', (e) => {
  e.preventDefault();
  const testo = e.target.querySelector('input').value.trim();
  if (!leggiCodiceUovo(testo)) { e.target.querySelector('.esito').textContent = ERRORE_UOVO; return; }
  $('lettore-uova').innerHTML = lettore(testo, null, 'codice-libero');
  $('lettore-uova').querySelector('.nota').remove();
});
$('v-fonti').innerHTML = `<div class="banda apertura"><h1>Le nostre fonti</h1><p class="intro">Ogni scheda cita la fonte accanto all’informazione. Qui le trovi tutte insieme.</p></div><div class="banda"><dl class="ingr">${Object.values(FONTI).map((x) => `<div><dt><a href="${x.url}">${esc(x.titolo)}</a></dt><dd>${esc(x.uso)}</dd></div>`).join('')}</dl><p class="nota">Sono scelte di questo sito, senza una fonte esterna: i pesi del voto, i punti tolti, le stime ambientali per genere e le descrizioni generali degli ingredienti comuni.</p></div>`;
const perc = (n) => `${Math.round(n * 100)}%`;
$('v-metodo').innerHTML = `<div class="banda apertura"><h1>Come nasce il voto</h1><p class="intro">Ambiente ${perc(PESI.ambiente)}, animali ${perc(PESI.animali)}, ingredienti ${perc(PESI.ingredienti)}. Ogni scheda mostra i punti uno per uno.</p></div>
<div class="banda testo"><div class="scala">${[['A', '75–100'], ['B', '60–74'], ['C', '45–59'], ['D', '30–44'], ['E', '0–29']].map(([c, r]) => `<div class="c-${c}"><strong>${r}</strong>${GIUDIZI[c]}</div>`).join('')}</div>
<h2>Ambiente</h2><p>Usiamo il punteggio ambientale di Open Food Facts, che considera produzione, trasporto, imballaggio e marchi. Quando manca, partiamo da un valore medio del genere, scelto da noi, e aggiungiamo i punti delle certificazioni. In quel caso la scheda dice che è una stima.</p>${cita([FONTI.green])}
<h2>Animali</h2><p>Si parte sempre da 100, anche per carne, latte e uova. I punti si tolgono solo per come sono allevati gli animali. Se sono un ingrediente minore, le penalità si dimezzano.</p><div class="scroll"><table><tr><th>Motivo</th><th>Punti tolti</th></tr><tr><td>Animali in gabbia</td><td>${PENALITA.gabbia}</td></tr><tr><td>Animali al chiuso, senza gabbie</td><td>${PENALITA.chiuso}</td></tr><tr><td>Allevamento non dichiarato</td><td>${PENALITA.ignoto}</td></tr><tr><td>Mangime non biologico</td><td>${PENALITA.mangime}</td></tr></table></div><p>Il mangime si considera non biologico quando manca il marchio biologico. Se l’etichetta non dice dove vivono gli animali togliamo ${PENALITA.ignoto} punti per la mancanza di trasparenza. Un prodotto che non dichiara può quindi avere un voto più alto di uno che dichiara un allevamento al chiuso. Pesce pescato e miele non hanno penalità.</p><p class="nota">I punti sono una scelta di questo sito, non uno standard. Per il codice delle uova:</p>${cita([FONTI.uova, FONTI.bio])}
<h2>Ingredienti</h2><p>Si parte da 100 e si tolgono punti per ogni voce in rosso, in base alla forza della prova, per gli additivi in giallo, per gli zuccheri aggiunti e per gli alimenti ultra-processati.</p>
<div class="scroll"><table><tr><th>Motivo</th><th>Punti tolti</th></tr>${Object.values(LIVELLI).map((l) => `<tr><td>${l.breve}, ${l.nome.toLowerCase()}</td><td>${l.peso}</td></tr>`).join('')}<tr><td>Ogni additivo in giallo (massimo ${ADDITIVI.massimo})</td><td>${ADDITIVI.ognuno}</td></tr><tr><td>Zuccheri aggiunti, tra i primi tre ingredienti</td><td>${PUNTI_ZUCCHERI.tanto}</td></tr><tr><td>Zuccheri aggiunti, in quantità minore</td><td>${PUNTI_ZUCCHERI.poco}</td></tr><tr><td>Ultra-processato (NOVA 4)</td><td>15</td></tr></table></div>
${cita([FONTI.iarc, FONTI.additivi, FONTI.nova])}<h2>Quello che il voto non sa</h2><ul><li>I dati arrivano da volontari: una scheda può essere vecchia o incompleta.</li><li>Il supermercato è quello segnalato dagli utenti, quindi il prodotto può non esserci nel tuo punto vendita.</li><li>Se mancano i dati su ambiente o animali non diamo un voto.</li><li>I pesi sono una scelta nostra, non uno standard ufficiale. Il voto non misura le qualità nutrizionali.</li></ul></div>`;

/* ---------- navigazione ---------- */
const VISTE = ['tracciabilita', 'fonti', 'prodotti', 'ingredienti', 'certificazioni', 'metodo'];
let prima = true; let scorrimento = 0;
async function vai() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'prodotti';
  const codice = /^p-(\d{4,20})$/.exec(h)?.[1];
  const vista = codice ? 'scheda' : VISTE.includes(h) ? h : 'prodotti';
  if (!$('v-prodotti').hidden && !prima) scorrimento = ultimo;
  for (const x of [...VISTE, 'scheda']) $(`v-${x}`).hidden = x !== vista;
  for (const a of document.querySelectorAll('nav a')) { if (a.hash === `#${vista}`) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  document.title = 'Spesa intelligente';
  if (codice) scheda(codice);
  if (!prima) scrollTo(0, vista === 'prodotti' ? scorrimento : 0);
  prima = false;
}
let ultimo = 0;
addEventListener('scroll', () => { if (!$('v-prodotti').hidden) ultimo = scrollY; }, { passive: true });
addEventListener('hashchange', vai);
vai();
pronto.then(() => { preparaFiltri(); filtra(); }).catch(() => { $('conta').textContent = 'Non riesco a caricare i prodotti. Controlla la connessione e ricarica la pagina.'; });
