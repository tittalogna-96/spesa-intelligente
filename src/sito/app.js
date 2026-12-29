import { SUPERMERCATI } from './regole/supermercati.js';
import { GENERI } from './regole/categorie.js';
import { CERTIFICAZIONI } from './regole/certificazioni.js';
import { SEGNALATI, LIVELLI, CARNE_LAVORATA, CARNE_ROSSA, ALCOL } from './regole/segnalati.js';
import { METODI_UOVA, PENALITA, leggiCodiceUovo } from './regole/allevamento.js';
import { valuta, classe, GIUDIZI, PESI, ADDITIVI } from './regole/punteggio.js';
import { ATTREZZI, GUIDA, NOTA_DECRETI, ZONE_FAO, ZONE_MED, tracciaProdotto } from './regole/tracciabilita.js';
import { PUNTI_ZUCCHERI } from './regole/zuccheri.js';
import { FASCE, haScelte, leggiIntervallo, neiVoti, VOTI } from './regole/filtri.js';
import { freschezza } from './regole/freschezza.js';
import { eLiquido, FILTRI, NUTRIENTI, rispetta, SCORCIATOIE } from './regole/nutrizione.js';
import { TIPI } from './regole/effetti.js';
import { creaPaginaAdditivi, effettiHtml, NESSUNO } from './pagina-additivi.js';
import { FONTI } from './regole/fonti.js';
import { comeTesto, creaArchivio, riassunto } from './carrelli.js';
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
const daRiga = ([codice, nome, marca, catene, genere, voto, ambiente, animali, rossi, cert, foto, additivi, vegetale, ignoto, prezzo, zuccheri, nutri, etichettaDel, ingr]) => (
  { codice, nome, marca, catene, genere, voto, ambiente, animali, rossi, cert, additivi, vegetale, ignoto, prezzo, zuccheri, etichettaDel, ingr, nutri: nutri ? Object.fromEntries(FILTRI.map((f, i) => [f.id, nutri[i]])) : null, foto: foto && (foto.startsWith('foto/') ? foto : FOTO + foto), testo: piatto(`${nome} ${marca} ${codice}`) });
const scarica = (f) => fetch(f).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
let quantiAltri = 0; let altriPronti = false; const ALTRI = 'altri';
const pronto = scarica('dati/indice.json').then((d) => {
  cifre = d.cifre; quantiAltri = d.altri || 0;
  prodotti = d.prodotti.map(daRiga);
  if (d.aggiornato) $('data').textContent = `Ultima modifica nei dati: ${new Date(d.aggiornato * 1000).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}.`;
});
// I prodotti senza supermercato pesano parecchio: si scaricano solo su richiesta
async function caricaAltri() {
  if (altriPronti) return;
  const d = await scarica('dati/indice-altri.json');
  if (!altriPronti) { prodotti = prodotti.concat(d.prodotti.map(daRiga)); altriPronti = true; }
}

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
const segnate = (nome) => [...document.querySelectorAll(`input[name=${nome}]:checked`)].map((x) => x.value);
const caselle = (el, nome, voci) => { const prima = segnate(nome); el.innerHTML = voci.map(([v, t, n]) => `<label class="spunta"><input type="checkbox" name="${nome}" value="${v}"${prima.includes(v) ? ' checked' : ''}><span>${esc(t)} <small>${n.toLocaleString('it-IT')}</small></span></label>`).join(''); };
const quanti = (f) => prodotti.reduce((n, p) => n + (f(p) ? 1 : 0), 0);

function preparaFiltri() {
  const catene = SUPERMERCATI.map((s) => [s.id, s.nome, quanti((p) => p.catene.includes(s.id))]).filter((x) => x[2]).sort((a, b) => b[2] - a[2]);
  $('catene').innerHTML = [['', 'Tutti', quanti((p) => p.catene.length)], ...catene, ...(quantiAltri ? [[ALTRI, 'Supermercato non indicato', quantiAltri]] : [])].map(([id, n, q]) => `<button type="button" data-c="${id}" aria-pressed="${id === catena}">${esc(n)} <small>${q.toLocaleString('it-IT')}</small></button>`).join('');
  caselle($('generi-corpo'), 'genere', GENERI.map((g) => [g.id, g.nome, quanti((p) => p.genere === g.id)]).filter((x) => x[2]));
  caselle($('cert-corpo'), 'cert', CERTIFICAZIONI.map((c) => [c.id, c.nome, quanti((p) => p.cert.includes(c.id))]).filter((x) => x[2]).sort((a, b) => b[2] - a[2]));
}

function notaNutri(p) {
  const scelti = FILTRI.filter((f) => $(`n-${f.id}`).value !== '' || $('f-ordine').value === `n-${f.id}`);
  const t = scelti.filter((f) => p.nutri?.[f.id] != null).map((f) => `${f.nome.toLowerCase()} ${numero(p.nutri[f.id])} ${f.unita}`).join(', ');
  return t ? `<em class="m">Per 100: ${t}</em>` : '';
}
function tessera(p) {
  return `<li><a href="#p-${esc(p.codice)}"><span class="foto">${immagine(p.foto, p.genere)}</span><span class="cartellino"><b>${esc(p.nome)}</b><span>${esc(p.marca || 'Marca non indicata')}</span>${voto(p.voto)}${p.prezzo ? `<em class="p">${euro(p.prezzo[0])} <small>${meseAnno(p.prezzo[1])}</small></em>` : ''}${notaNutri(p)}${p.rossi.length ? `<em class="r">${p.rossi.length === 1 ? '1 voce in rosso' : `${p.rossi.length} voci in rosso`}</em>` : ''}${p.additivi ? `<em class="g">${p.additivi === 1 ? '1 additivo' : `${p.additivi} additivi`}</em>` : ''}${p.zuccheri ? '<em class="z">Zuccheri aggiunti</em>' : ''}${p.cert.length ? `<em class="m">${p.cert.slice(0, 2).map((c) => esc(nomeCert[c])).join(', ')}${p.cert.length > 2 ? ` e altre ${p.cert.length - 2}` : ''}</em>` : ''}${p.ignoto ? '<em class="m">Allevamento non dichiarato</em>' : ''}</span></a><button type="button" class="metti" data-metti="${esc(p.codice)}" aria-label="Metti ${esc(p.nome)} nel carrello">Nel carrello</button></li>`;
}

function filtra() {
  const q = piatto($('q').value.trim()).split(/\s+/).filter(Boolean);
  const generi = segnate('genere'); const cert = segnate('cert'); const modo = segnate('modo-cert')[0]; const voti = leggiVoti();
  trovati = prodotti.filter((p) => (catena === ALTRI ? !p.catene.length : catena ? p.catene.includes(catena) : p.catene.length) && (!generi.length || generi.includes(p.genere)) && haScelte(p.cert, cert, modo) && neiVoti(p, voti)
    && (!$('f-rosso').checked || (!p.rossi.length && p.additivi != null)) && (!$('f-add').checked || (p.additivi === 0 && !p.rossi.some((r) => ADDITIVI_ROSSI.has(r)))) && (!$('f-zuccheri').checked || p.zuccheri === 0) && (!$('f-veg').checked || p.vegetale) && (!$('f-recente').checked || freschezza(p.etichettaDel) === 'recente') && (!$('f-prezzo').checked || p.prezzo) && q.every((x) => p.testo.includes(x)));
  if (soloAdditivo) trovati = trovati.filter((p) => soloAdditivo.codici.has(p.codice));
  const limiti = leggiLimiti(); if (Object.keys(limiti).length) trovati = trovati.filter((p) => rispetta(p.nutri, limiti));
  const nutriente = /^n-(.+)/.exec($('f-ordine').value)?.[1]; const segno = nutriente && FILTRI.find((f) => f.id === nutriente).verso === 'min' ? -1 : 1;
  const per = nutriente ? (p) => (p.nutri?.[nutriente] == null ? 1e6 : segno * p.nutri[nutriente]) : { voto: (p) => -(p.voto ?? -1), peggiore: (p) => p.voto ?? 999, ambiente: (p) => -(p.ambiente ?? -1), animali: (p) => -(p.animali ?? -1) }[$('f-ordine').value];
  trovati.sort(per ? (a, b) => per(a) - per(b) : (a, b) => a.nome.localeCompare(b.nome, 'it'));
  mostraAttivi(generi, cert, modo, voti, limiti);
  mostrati = PASSO;
  mostra();
  if (!trovati.length && q.length === 1 && /^\d{8,14}$/.test(q[0])) {
    $('conta').innerHTML = `Questo codice non è ancora nel catalogo. <a href="#p-${q[0]}">Cercalo su Open Food Facts e calcola il voto</a>`;
  }
}
function mostra() {
  $('conta').textContent = trovati.length ? `${trovati.length === 1 ? '1 prodotto' : `${trovati.length.toLocaleString('it-IT')} prodotti`}${catena === ALTRI ? ' senza supermercato indicato' : catena ? ` da ${nomeCatena[catena]}` : ''}, di cui ${trovati.filter((p) => p.voto != null).length.toLocaleString('it-IT')} con abbastanza dati per un voto` : 'Nessun prodotto con questi filtri. Prova a toglierne uno.';
  $('lista').innerHTML = trovati.slice(0, mostrati).map(tessera).join('');
  $('altri').hidden = trovati.length <= mostrati;
}
$('catene').addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b) return;
  catena = b.dataset.c;
  for (const x of $('catene').children) x.setAttribute('aria-pressed', x === b);
  if (catena === ALTRI && !altriPronti) {
    $('conta').textContent = 'Carico gli altri prodotti…';
    try { await caricaAltri(); } catch { $('conta').textContent = 'Non riesco a caricare questi prodotti. Riprova tra poco.'; return; }
    if (catena !== ALTRI) return;
  }
  filtra();
});
/* ---------- filtri nutrizionali ---------- */
const numero = (n, d = 1) => n.toLocaleString('it-IT', { maximumFractionDigits: d });
const frase = (id, x) => { const f = FILTRI.find((y) => y.id === id); return `${f.nome}: ${f.verso === 'max' ? 'fino a' : 'da'} ${numero(x)} ${f.unita}`; };
$('nutri-corpo').innerHTML = `<p class="nota">Per 100 g o 100 ml. I prodotti senza il dato richiesto restano esclusi.</p><div class="salti">${SCORCIATOIE.map(([id, x]) => `<button type="button" data-n="${id}" data-x="${x}" aria-pressed="false">${frase(id, x)}</button>`).join('')}</div>
<div class="limiti">${FILTRI.map((f) => `<label for="n-${f.id}">${f.nome} <small>${f.verso === 'max' ? 'massimo' : 'minimo'}, ${f.unita}</small><input id="n-${f.id}" type="number" inputmode="decimal" min="0" max="${f.tetto}" step="${f.passo}"></label>`).join('')}</div><button type="button" id="nutri-azzera">Togli questi filtri</button>`;
function leggiLimiti() {
  const l = {};
  for (const f of FILTRI) { const t = $(`n-${f.id}`).value; if (t !== '' && Number(t) >= 0) l[f.id] = Number(t); }
  const n = Object.keys(l).length;
  $('nutri-attivi').textContent = n ? `(${Object.entries(l).map(([k, x]) => frase(k, x).toLowerCase()).join(', ')})` : '';
  $('nutri-azzera').hidden = !n;
  for (const b of $('nutri-corpo').querySelectorAll('[data-n]')) b.setAttribute('aria-pressed', l[b.dataset.n] === Number(b.dataset.x));
  return l;
}
$('nutri-corpo').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.n) { const i = $(`n-${b.dataset.n}`); i.value = Number(i.value) === Number(b.dataset.x) && i.value !== '' ? '' : b.dataset.x; } else for (const f of FILTRI) $(`n-${f.id}`).value = '';
  filtra();
});
/* ---------- voti e riepilogo dei filtri ---------- */
$('voti-corpo').innerHTML = `<p class="nota">Da 0 a 100. I prodotti senza quel voto restano esclusi.</p><div class="salti">${FASCE.map(([n, a, b]) => `<button type="button" data-min="${a}" data-max="${b}" aria-pressed="false">${n}, ${a}–${b}</button>`).join('')}</div>
<div class="limiti">${VOTI.map((v) => `<fieldset class="intervallo"><legend>${v.nome}</legend><label>da<input id="v-${v.id}-min" type="number" inputmode="numeric" min="0" max="100" placeholder="0"></label><label>a<input id="v-${v.id}-max" type="number" inputmode="numeric" min="0" max="100" placeholder="100"></label></fieldset>`).join('')}</div>`;
function leggiVoti() {
  const r = {};
  for (const v of VOTI) { const x = leggiIntervallo($(`v-${v.id}-min`).value, $(`v-${v.id}-max`).value); if (x) r[v.id] = x; }
  for (const b of $('voti-corpo').querySelectorAll('[data-min]')) b.setAttribute('aria-pressed', r.voto?.[0] === Number(b.dataset.min) && r.voto[1] === Number(b.dataset.max));
  return r;
}
const mettiVoto = (id, min, max) => { $(`v-${id}-min`).value = min; $(`v-${id}-max`).value = max; };
$('voti-corpo').addEventListener('click', (e) => {
  const b = e.target.closest('[data-min]'); if (!b) return;
  if (b.getAttribute('aria-pressed') === 'true') mettiVoto('voto', '', ''); else mettiVoto('voto', b.dataset.min, b.dataset.max);
  filtra();
});
const SPUNTE = ['f-rosso', 'f-add', 'f-zuccheri', 'f-veg', 'f-prezzo', 'f-recente'];
let togli = [];
/** Un pulsante per ogni filtro attivo: cliccandolo il filtro si toglie. */
function mostraAttivi(generi, cert, modo, voti, limiti) {
  const spegni = (nome, v) => () => { document.querySelector(`input[name=${nome}][value="${v}"]`).checked = false; };
  togli = [
    ...generi.map((g) => [GENERI.find((x) => x.id === g).nome, spegni('genere', g)]),
    ...cert.map((c) => [nomeCert[c], spegni('cert', c)]),
    ...Object.entries(voti).map(([k, [a, b]]) => [`${VOTI.find((v) => v.id === k).nome} ${a}–${b}`, () => mettiVoto(k, '', '')]),
    ...SPUNTE.filter((id) => $(id).checked).map((id) => [$(id).parentElement.textContent.trim(), () => { $(id).checked = false; }]),
    ...(soloAdditivo ? [[`Contiene ${soloAdditivo.sigla}, ${soloAdditivo.nome}`, () => { soloAdditivo = null; }]] : []),
    ...Object.entries(limiti).map(([k, x]) => [frase(k, x), () => { $(`n-${k}`).value = ''; }]),
  ];
  $('generi-attivi').textContent = generi.length ? `(${generi.length})` : '';
  $('cert-attive').textContent = cert.length ? `(${cert.length}${cert.length > 1 ? modo === 'una' ? ', almeno una' : ', tutte insieme' : ''})` : '';
  $('voti-attivi').textContent = Object.keys(voti).length ? `(${Object.keys(voti).length})` : '';
  $('attivi').hidden = !togli.length;
  $('attivi').innerHTML = togli.length ? `<span>Filtri attivi:</span>${togli.map(([t], i) => `<button type="button" data-t="${i}" aria-label="Togli il filtro ${esc(t)}">${esc(t)} <b aria-hidden="true">×</b></button>`).join('')}<button type="button" data-t="tutti">Togli tutti</button>` : '';
}
$('attivi').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.t === 'tutti') for (const [, f] of togli) f(); else togli[b.dataset.t][1]();
  filtra();
  ($('attivi').querySelector('button') || $('pan-generi').querySelector('summary')).focus();
});
let attesa;
$('voti-corpo').addEventListener('input', () => { clearTimeout(attesa); attesa = setTimeout(filtra, 250); });
$('nutri-corpo').addEventListener('input', () => { clearTimeout(attesa); attesa = setTimeout(filtra, 250); });
$('q').addEventListener('input', () => { clearTimeout(attesa); attesa = setTimeout(filtra, 150); });
$('cerca').addEventListener('submit', (e) => { e.preventDefault(); filtra(); });
for (const id of ['generi-corpo', 'pan-cert', 'f-ordine', 'f-rosso', 'f-add', 'f-zuccheri', 'f-veg', 'f-prezzo', 'f-recente']) $(id).addEventListener('change', filtra);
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
const segnalata = (s, etichetta, extra = '') => `<div class="segnato"><dt>${esc(etichetta || s.nome)}<br><span class="livello">${LIVELLI[s.livello].breve}: ${LIVELLI[s.livello].nome.toLowerCase()}</span></dt><dd>${esc(s.perche)}${fonti(s)}${extra}</dd></div>`;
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

/** Quanto è vecchia la foto dell'etichetta da cui vengono i dati. */
function etichettaDel(p) {
  if (p.aMano) return '';
  const stato = freschezza(p.etichettaDel);
  if (stato === 'ignota') return '<p class="avviso"><b>Etichetta da ricontrollare.</b> Non sappiamo quando è stata letta: confronta gli ingredienti con la confezione.</p>';
  const data = new Date(p.etichettaDel * 864e5).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
  return stato === 'recente' ? `<p class="nota">Etichetta fotografata il ${data}.</p>`
    : `<p class="avviso"><b>Etichetta da ricontrollare.</b> La foto è del ${data}: la ricetta può essere cambiata.</p>`;
}

/** Tabella nutrizionale come in etichetta, con la porzione quando è nota. */
function nutrizionale(p) {
  const n = p.nutrienti;
  if (!n) return '<p>Nessuno ha ancora trascritto la tabella nutrizionale di questo prodotto.</p>';
  const per = n.ml || eLiquido(p) ? 'ml' : 'g'; const q = p.porzione;
  const valore = (x, u, d = 2) => (x == null ? 'non indicato' : `${numero(x, u === 'kcal' ? 0 : d)} ${u}`);
  const righe = NUTRIENTI.map((k) => {
    const x = n[k.id]; const ar = k.ar && x != null ? Math.round(x / k.ar * 100) : null;
    return `<tr${k.figlio ? ' class="figlio"' : ''}><th scope="row">${k.nome}</th><td>${valore(x, k.unita)}</td>${q ? `<td>${x == null ? '' : valore(x * q / 100, k.unita, k.id === 'sale' ? 2 : 1)}</td>` : ''}<td>${ar == null ? '' : `<span class="ar"><i style="width:${Math.min(100, ar)}%"></i></span>${ar}%`}</td></tr>`;
  }).join('');
  return `<div class="scroll"><table class="nutri"><thead><tr><th scope="col">Valori medi</th><th scope="col">Per 100 ${per}</th>${q ? `<th scope="col">Porzione da ${numero(q)} ${per}</th>` : ''}<th scope="col">% al giorno*</th></tr></thead><tbody>${righe}</tbody></table></div>
  ${n.pronto ? '<p class="nota">I valori si riferiscono al prodotto già preparato secondo le istruzioni.</p>' : ''}<p class="nota">*Quota coperta da 100 ${per}, rispetto alle assunzioni di riferimento di un adulto medio (2000 kcal). Il tuo fabbisogno può essere diverso. Gli zuccheri comprendono quelli naturali: per quelli aggiunti guarda le voci in viola. Questi valori non contano nel voto.</p>
  ${cita([{ titolo: 'tabella trascritta su Open Food Facts', url: `https://it.openfoodfacts.org/prodotto/${p.codice}` }, FONTI.nutrienti])}`;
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
  // stesso effetto su più ingredienti: si spiega una volta sola
  const detti = new Set();
  const corpoUmano = (x) => {
    // il legame con i tumori è già scritto nel testo delle voci in rosso
    const tutti = (x.effetti || []).filter((e) => !(x.segnalato && e.tipo === 'tumori'));
    const nuovi = tutti.filter((e) => !detti.has(e)); for (const e of nuovi) detti.add(e);
    const origine = x.scheda ? `<p><b>Origine.</b> ${esc(x.scheda.origine)}</p>` : '';
    const effetti = nuovi.length ? `<p><b>Effetti possibili sul corpo</b></p>${effettiHtml(nuovi, esc)}` : tutti.length ? `<p><b>Effetti possibili sul corpo.</b> ${[...new Set(tutti.map((e) => TIPI[e.tipo].toLowerCase()))].join(', ')}: vedi sopra.</p>` : x.scheda && !x.segnalato ? `<p><b>Effetti possibili sul corpo.</b> ${NESSUNO}</p>` : '';
    return `${origine}${effetti}${x.scheda ? `<p><a href="#additivo-${x.scheda.id}">Scheda completa di ${x.scheda.sigla}</a></p>` : ''}`;
  };
  const righe = v.voci.map((x) => (x.segnalato ? segnalata(x.segnalato, x.daOFF ? `${x.testo}, rilevato da Open Food Facts` : x.testo, corpoUmano(x))
    : `<div${x.additivo ? ' class="giallo"' : x.zucchero ? ' class="viola"' : ''}><dt>${esc(x.testo)}${x.daOFF ? ', rilevato da Open Food Facts' : ''}${x.additivo ? '<br><span class="livello">Additivo</span>' : x.zucchero ? '<br><span class="livello">Zucchero aggiunto</span>' : ''}</dt><dd>${esc(x.spiega || 'Spiegazione non ancora disponibile.')}${cita(x.fonti)}${corpoUmano(x)}</dd></div>`)).join('');
  el.innerHTML = `
  <div class="banda apertura"><a class="indietro" href="#prodotti">Torna ai prodotti</a>
    <div class="capo"><div class="foto">${immagine(p.immagine, v.categoria.id)}</div>
    <div><h1>${esc(p.nome)}</h1><p>${esc([p.marca, p.quantita, nomeGenere[v.categoria.id]].filter(Boolean).join(', '))}</p>
    <p>${p.supermercati.length ? `<b>Segnalato da:</b> ${p.supermercati.map((s) => esc(nomeCatena[s])).join(', ')}` : 'Supermercato non indicato'}</p><form class="metti-form"><label for="quale">Carrello</label><select id="quale">${carrelli.stato.carrelli.map((c) => `<option value="${esc(c.id)}"${c.id === carrelli.stato.attivo ? ' selected' : ''}>${esc(c.nome)}</option>`).join('')}<option value="">Nuovo carrello…</option></select><button class="pieno">Metti nel carrello</button></form>${p.immagine ? '' : `<p><a href="https://it.openfoodfacts.org/prodotto/${esc(p.codice)}">Manca la foto: aggiungila su Open Food Facts</a></p>`}</div>${voto(v.totale)}</div></div>
  <div class="banda"><div class="assi">${asse('Ambiente', v.ambiente, v.ambiente.stima ? (v.ambiente.punti != null ? '<p class="nota">È una stima nostra: mancano i dati per il calcolo preciso. <a href="#metodo">Come la facciamo</a></p>' : '') : cita([FONTI.green, schedaOFF(p, 'dati del prodotto')]))}${asse('Animali', v.animali, `${v.animali.ignoto ? '<p class="nota">Manca un’informazione, quindi il voto reale potrebbe essere diverso.</p>' : ''}${cita([...(p.codiceUovo ? [{ titolo: 'codice letto sul guscio', url: '#tracciabilita' }] : []), ...(v.animali.specie.includes('uova') ? [FONTI.uova] : []), schedaOFF(p, 'etichetta su Open Food Facts')])}`)}${asse('Ingredienti', v.ingredienti, cita([...(p.nova ? [FONTI.nova] : []), schedaOFF(p, 'etichetta su Open Food Facts')]))}</div></div>
  <div class="banda piano"><h2>Prezzi rilevati</h2>${prezzi(p)}</div>
  <div class="banda"><div class="due"><div><h2>Pro</h2><ul>${v.pro.map((t) => `<li>${esc(t)}</li>`).join('') || '<li>Nessun punto di forza rilevato</li>'}</ul></div><div class="contro"><h2>Contro</h2><ul>${v.contro.map((t) => `<li${v.segnalati.some((s) => t.startsWith(`${s.nome}:`)) ? ' class="r"' : /in giallo$/.test(t) ? ' class="g"' : /^Zuccheri aggiunti/.test(t) ? ' class="z"' : ''}>${esc(t)}</li>`).join('') || '<li>Nessun punto debole rilevato</li>'}</ul></div></div></div>
  <div class="banda"><h2>Tracciabilità</h2>${traccia(p, v)}</div>
  ${v.categoria.id === 'uova' ? `<div class="banda"><h2>Codice sul guscio</h2>${lettore(p.codiceUovo, v.animali.allevamento?.codice)}</div>` : ''}
  <div class="banda piano"><h2>Ingredienti spiegati</h2>${etichettaDel(p)}${v.voci.length ? `${cita([schedaOFF(p, 'lista trascritta su Open Food Facts')])}<p class="nota">Dove non c’è una fonte, la spiegazione è una descrizione generale scritta per questo sito.</p>` : ''}${p.lingua && p.lingua !== 'it' ? '<p class="nota">La lista non è disponibile in italiano, quindi alcune spiegazioni mancano e qualche segnalazione può sfuggire.</p>' : ''}
    ${v.segnalati.length ? '<p>Il <b class="rosso">rosso</b> indica quanto è solida la prova di un legame con il cancro, non quanto rischi con una porzione. <a href="#ingredienti">Cosa significano i livelli</a></p>' : ''}${v.additivi ? '<p>Il <b class="evid">giallo</b> indica un additivo autorizzato che non è nella lista rossa. Toglie qualche punto agli ingredienti. Sotto trovi gli effetti possibili, quando ce ne sono.</p>' : ''}${v.zuccheri.presenti ? '<p>Il <b class="evid z">viola</b> indica uno zucchero aggiunto, comprese le forme meno evidenti come sciroppi, destrosio e succhi concentrati.</p>' : ''}
    <dl class="ingr">${alimento.map((s) => segnalata(s)).join('')}${righe}</dl>${v.voci.length ? '' : '<p>Nessuno ha ancora trascritto la lista degli ingredienti di questo prodotto.</p>'}</div>
  <div class="banda"><h2>Valori nutrizionali</h2>${nutrizionale(p)}</div>
  <div class="banda piano"><h2>Certificazioni e diciture</h2>${v.certificazioni.length ? cita([schedaOFF(p, 'marchi registrati su Open Food Facts')]) : ''}${v.certificazioni.map(certificazione).join('') || '<p>Non risultano certificazioni per questo prodotto.</p>'}</div>
  <div class="banda">${p.immagine ? `<p>${p.immagine.startsWith(FOTO) ? `Foto: volontari di <a href="${schedaOFF(p).url}">Open Food Facts</a>, licenza CC BY-SA.` : 'Foto caricata da chi cura il sito.'}</p>` : ''}${p.aMano ? '<p>Alcuni dati di questa scheda sono stati aggiunti a mano da chi cura il sito.</p>' : ''}<p>Hai notato un errore? <a href="https://it.openfoodfacts.org/prodotto/${esc(p.codice)}">Correggi la scheda su Open Food Facts</a>. Codice a barre ${esc(p.codice)}.</p></div>`;
  el.querySelector('.metti-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = el.querySelector('#quale').value || carrelli.crea().id;
    metti({ codice: p.codice, nome: p.nome, marca: p.marca, genere: v.categoria.id, foto: p.immagine, voto: v.totale, ambiente: v.ambiente.punti, animali: v.animali.punti, rossi: v.segnalati.length, additivi: v.additivi, zuccheri: v.zuccheri.presenti ? 1 : 0, prezzo: p.prezzi ? [p.prezzi[0].prezzo, p.prezzi[0].data] : 0 }, id);
    const scelta = el.querySelector('#quale');
    if (!scelta.value) { scelta.insertAdjacentHTML('afterbegin', `<option value="${esc(id)}">${esc(carrelli.trova(id).nome)}</option>`); scelta.value = id; }
  });
  el.querySelector('.uovo')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const testo = el.querySelector('#codice-uovo').value.trim();
    if (testo && !leggiCodiceUovo(testo)) { el.querySelector('.esito').textContent = ERRORE_UOVO; return; }
    ricorda(p.codice, testo);
    disegna(el, { ...p, codiceUovo: testo });
    el.querySelector('#codice-uovo').focus();
  });
}

/* ---------- carrelli ---------- */
const carrelli = creaArchivio((() => { try { return window.localStorage; } catch { return null; } })());
let timerAvviso; let annulla = null;
function avvisa(testo, indietro) {
  annulla = indietro || null;
  $('avviso').innerHTML = `<span>${esc(testo)}</span>${indietro ? '<button type="button">Annulla</button>' : '<a href="#carrelli">Apri</a>'}`;
  $('avviso').hidden = false; clearTimeout(timerAvviso); timerAvviso = setTimeout(() => { $('avviso').hidden = true; }, 6000);
}
$('avviso').addEventListener('click', (e) => { if (e.target.closest('button')) annulla?.(); $('avviso').hidden = true; });
function metti(prodotto, id) {
  const c = carrelli.aggiungi(prodotto, id); const n = c.voci.find((x) => x.codice === prodotto.codice).quanti;
  avvisa(`${prodotto.nome}: ${n > 1 ? `ora sono ${n}` : 'aggiunto'} in “${c.nome}”`);
}
$('lista').addEventListener('click', (e) => {
  const b = e.target.closest('[data-metti]'); if (!b) return;
  const p = trovati.find((x) => x.codice === b.dataset.metti);
  if (p) metti({ codice: p.codice, nome: p.nome, marca: p.marca, genere: p.genere, foto: p.foto, voto: p.voto, ambiente: p.ambiente, animali: p.animali, rossi: p.rossi.length, additivi: p.additivi, zuccheri: p.zuccheri ? 1 : 0, prezzo: p.prezzo });
});
const plurale = (n, uno, tanti) => `${n} ${n === 1 ? uno : tanti}`;
function rigaCarrello(v) {
  const segni = [v.rossi && '<em class="r">In rosso</em>', v.additivi && '<em class="g">Additivi</em>', v.zuccheri && '<em class="z">Zuccheri aggiunti</em>'].filter(Boolean).join('');
  return `<li data-c="${esc(v.codice)}"${v.preso ? ' class="preso"' : ''}><input type="checkbox" id="preso-${esc(v.codice)}"${v.preso ? ' checked' : ''} aria-label="${esc(v.nome)}: preso">
  <span class="mini">${immagine(v.foto || '', v.genere)}</span><div class="cosa"><a href="#p-${esc(v.codice)}">${esc(v.nome)}</a><span>${esc(v.marca || '')}${v.prezzo ? `${v.marca ? ', ' : ''}${euro(v.prezzo[0])} (${meseAnno(v.prezzo[1])})` : ''}</span><span class="segni">${segni}</span></div>
  <strong class="voto c-${classe(v.voto)}">${v.voto ?? '?'}</strong>
  <div class="quanti"><button type="button" data-f="meno" aria-label="Uno in meno di ${esc(v.nome)}">−</button><b>${v.quanti}</b><button type="button" data-f="piu" aria-label="Uno in più di ${esc(v.nome)}">+</button><button type="button" data-f="togli" class="piano-b" aria-label="Togli ${esc(v.nome)}">Togli</button></div></li>`;
}
function disegnaCarrelli() {
  const { carrelli: tutti, attivo } = carrelli.stato; const c = carrelli.attivo; const s = riassunto(c.voci);
  const barra = (n, t) => `<div><span>${t}</span><b>${n ?? '?'}</b><div class="barra"><div class="c-${classe(n)}" style="width:${n ?? 0}%"></div></div></div>`;
  $('v-carrelli').innerHTML = `<div class="banda apertura"><h1>I miei carrelli</h1>
    <div class="salti" role="group" aria-label="Scegli il carrello">${tutti.map((x) => `<button type="button" data-id="${esc(x.id)}" aria-pressed="${x.id === attivo}">${esc(x.nome)} <small>${riassunto(x.voci).pezzi}</small></button>`).join('')}</div>
    <form id="nuovo-carrello"><label for="nome-nuovo">Nuovo carrello</label><div><input id="nome-nuovo" type="text" maxlength="60" autocomplete="off" placeholder="Per esempio: spesa da Lidl"><button>Crea</button></div></form></div>
  <div class="banda"><form id="rinomina"><label for="nome-carrello">Nome</label><div><input id="nome-carrello" type="text" maxlength="60" autocomplete="off" value="${esc(c.nome)}"><button>Rinomina</button></div></form>
    ${c.voci.length ? `<div class="somma"><div>${voto(s.voto)}<p>Media di ${plurale(s.pezzi, 'pezzo', 'pezzi')}${s.senzaVoto ? `, ${plurale(s.senzaVoto, 'prodotto', 'prodotti')} senza voto` : ''}</p></div>
      <div class="medie">${barra(s.ambiente, 'Ambiente')}${barra(s.animali, 'Animali')}</div>
      <ul><li><b class="rosso">${s.rossi}</b> con voci in rosso</li><li><b>${s.additivi}</b> con additivi in giallo</li><li><b class="viola-t">${s.zuccheri}</b> con zuccheri aggiunti</li><li>${s.conPrezzo ? `<b>${euro(s.totale)}</b> per ${s.conPrezzo} su ${plurale(c.voci.length, 'prodotto', 'prodotti')}, con gli ultimi prezzi rilevati` : 'Nessun prezzo rilevato per questi prodotti'}</li></ul></div>
      <ul class="voci">${c.voci.map(rigaCarrello).join('')}</ul>` : '<p class="vuoto-c">Questo carrello è vuoto. <a href="#prodotti">Cerca un prodotto</a> e premi “Nel carrello”.</p>'}
    <div class="azioni"><button type="button" data-a="copia"${c.voci.length ? '' : ' disabled'}>Copia la lista</button><button type="button" data-a="duplica">Duplica</button><button type="button" data-a="svuota"${c.voci.length ? '' : ' disabled'}>Svuota</button><button type="button" data-a="elimina">Elimina il carrello</button></div>
    <p class="nota">I carrelli restano in questo browser: non si vedono da altri dispositivi e si perdono se cancelli i dati del sito.</p></div>`;
}
const aggiornaCesto = () => { $('quanti').textContent = riassunto(carrelli.attivo.voci).pezzi; if (!$('v-carrelli').hidden) ridisegna(); };
function ridisegna() {
  // conserva il punto in cui si trovava la tastiera
  const a = document.activeElement; const riga = a?.closest?.('.voci li')?.dataset.c; const f = a?.dataset?.f; const id = a?.id;
  disegnaCarrelli();
  const el = id ? $(id) : riga && f ? $('v-carrelli').querySelector(`[data-c="${CSS.escape(riga)}"] [data-f="${f}"]`) : null;
  el?.focus({ preventScroll: true });
}
carrelli.quandoCambia(aggiornaCesto);
addEventListener('storage', (e) => { if (e.key === 'spesa-carrelli') carrelli.ricarica(); });
$('v-carrelli').addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.id === 'nuovo-carrello') { const n = $('nome-nuovo').value; $('nome-nuovo').value = ''; carrelli.crea(n); } else carrelli.rinomina(carrelli.stato.attivo, $('nome-carrello').value);
});
$('v-carrelli').addEventListener('change', (e) => { if (e.target.type === 'checkbox') carrelli.preso(carrelli.stato.attivo, e.target.closest('li').dataset.c, e.target.checked); });
$('v-carrelli').addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const c = carrelli.attivo; const codice = b.closest('.voci li')?.dataset.c; const v = c.voci.find((x) => x.codice === codice);
  if (b.dataset.id) carrelli.scegli(b.dataset.id);
  else if (b.dataset.f === 'piu') carrelli.quantita(c.id, codice, v.quanti + 1);
  else if (b.dataset.f === 'meno' && v.quanti > 1) carrelli.quantita(c.id, codice, v.quanti - 1);
  else if (b.dataset.f) avvisa(`${v.nome} tolto da “${c.nome}”`, carrelli.togli(c.id, codice));
  else if (b.dataset.a === 'duplica') carrelli.duplica(c.id);
  else if (b.dataset.a === 'svuota') avvisa(`“${c.nome}” svuotato`, carrelli.svuota(c.id));
  else if (b.dataset.a === 'elimina') avvisa(`“${c.nome}” eliminato`, carrelli.elimina(c.id));
  else if (b.dataset.a === 'copia') {
    try { await navigator.clipboard.writeText(comeTesto(c)); b.textContent = 'Lista copiata'; } catch { b.textContent = 'Copia non riuscita'; }
  }
});

/* ---------- pagine fisse ---------- */
$('v-ingredienti').innerHTML = `<div id="pagina-additivi"></div><div class="banda piano"><h2>Cosa vogliono dire i colori</h2><p>Il rosso segnala un sospetto documentato. Accanto trovi quanto è forte la prova e da dove viene. Il giallo segnala tutti gli altri additivi, il viola gli zuccheri aggiunti.</p></div>
<div class="banda"><h2>Quanto è solida la prova</h2><dl class="ingr">${Object.values(LIVELLI).map((l) => `<div><dt><span class="livello">${l.breve}</span><br>${l.nome}</dt><dd>${l.spiega}</dd></div>`).join('')}</dl>
<p class="nota">La IARC valuta se una sostanza può causare il cancro, non quanto è probabile che accada alle dosi normali. Tutti gli additivi in vendita, salvo il biossido di titanio ormai vietato, sono ammessi nell’Unione europea entro limiti di legge.</p></div>
<div class="banda"><h2>Perché non tutti gli emulsionanti</h2><p>Gli emulsionanti sono una famiglia molto varia. Nello studio francese del 2024 le associazioni più robuste riguardavano i mono- e digliceridi e le carragenine. Lecitine e altri emulsionanti sono in giallo, perché oggi non c’è una prova sufficiente per metterli in rosso.</p><h2>Cosa vuol dire il giallo</h2><dl class="ingr"><div class="giallo"><dt>Lecitina di soia<br><span class="livello">Additivo</span></dt><dd>Esempio. In giallo c’è ogni additivo che riconosciamo: emulsionanti, conservanti, coloranti, addensanti, dolcificanti, correttori di acidità e così via. Alcuni sono di sintesi, altri di origine naturale, come la vitamina C o la pectina. Sono tutti autorizzati. Ognuno toglie ${ADDITIVI.ognuno} punti agli ingredienti, fino a ${ADDITIVI.massimo}.</dd></div></dl>${cita([FONTI.additivi])}<h2>Cosa vuol dire il viola</h2><dl class="ingr"><div class="viola"><dt>Sciroppo di glucosio<br><span class="livello">Zucchero aggiunto</span></dt><dd>Esempio. In viola ci sono zucchero, sciroppi, destrosio, fruttosio, miele e succhi concentrati usati per dolcificare. Non segnaliamo gli zuccheri già presenti in latte e frutta. Tolgono ${PUNTI_ZUCCHERI.tanto} punti agli ingredienti se sono tra i primi tre, altrimenti ${PUNTI_ZUCCHERI.poco}: la lista va dal più al meno presente.</dd></div></dl>${cita([FONTI.zuccheri, FONTI.senzaZuccheri, FONTI.etichette])}</div>`;
let soloAdditivo = null; let perAdditivo = null;
/** Quali prodotti contengono ogni additivo: si scarica solo quando serve. */
const caricaAdditivi = () => (perAdditivo ||= Promise.all([fetch('dati/additivi.json').then((r) => r.json()), pronto]).then(([d]) => d));
const paginaAdditivi = creaPaginaAdditivi($('pagina-additivi'), { esc, cita, async vedi(a) {
  const d = await caricaAdditivi();
  for (const [, f] of togli) f();
  $('q').value = '';
  soloAdditivo = { ...a, codici: new Set((d[a.id] || []).map((i) => prodotti[i].codice)) };
  scorrimento = 0; ultimo = 0;
  $('catene').querySelector('[data-c=""]').click();
  location.hash = 'prodotti';
} });
const TEMI = { ambiente: 'ambiente', animali: 'animali', persone: 'diritti dei lavoratori', origine: 'origine', salute: 'salute e intolleranze', religione: 'regole religiose' };
$('v-certificazioni').innerHTML = `<div class="banda apertura"><h1>Cosa vogliono dire i marchi</h1><p class="intro">Il cerchio continuo è una certificazione con controlli. Il cerchio tratteggiato è una dichiarazione del produttore.</p>
<label class="scegli" for="scegli-cert">Quale vuoi vedere?<select id="scegli-cert"></select></label></div><div class="banda"><div id="elenco-cert"></div></div>`;
let contaCert = {};
function menuCert() {
  const prima = $('scegli-cert').value;
  const voce = (c) => `<option value="${c.id}">${esc(c.nome)}${contaCert[c.id] == null ? '' : ` (${contaCert[c.id].toLocaleString('it-IT')})`}</option>`;
  const gruppo = (tipo, titolo) => `<optgroup label="${titolo}">${CERTIFICAZIONI.filter((c) => c.tipo === tipo).sort((a, b) => a.nome.localeCompare(b.nome, 'it')).map(voce).join('')}</optgroup>`;
  $('scegli-cert').innerHTML = `<option value="">Tutte (${CERTIFICAZIONI.length})</option>${gruppo('certificazione', 'Certificazioni con controlli')}${gruppo('dichiarazione', 'Dichiarazioni in etichetta')}`;
  $('scegli-cert').value = prima;
}
function mostraCert() {
  const c = CERTIFICAZIONI.find((x) => x.id === $('scegli-cert').value);
  if (!c) { $('elenco-cert').innerHTML = CERTIFICAZIONI.map(certificazione).join(''); return; }
  const n = contaCert[c.id];
  $('elenco-cert').innerHTML = `${certificazione(c)}<p>Riguarda: ${c.temi.map((t) => TEMI[t]).join(', ')}.</p>${n ? `<button type="button" id="vedi-cert">${n === 1 ? 'Vedi il prodotto che lo riporta' : `Vedi i ${n.toLocaleString('it-IT')} prodotti che lo riportano`}</button>` : n === 0 ? '<p class="nota">Nessun prodotto dei supermercati lo riporta nei dati che abbiamo. Può comunque essere sulla confezione.</p>' : ''}`;
}
$('scegli-cert').addEventListener('change', mostraCert);
$('elenco-cert').addEventListener('click', (e) => {
  if (e.target.id !== 'vedi-cert') return;
  for (const [, f] of togli) f();
  $('q').value = '';
  document.querySelector(`input[name=cert][value="${$('scegli-cert').value}"]`).checked = true;
  scorrimento = 0; ultimo = 0; // si riparte dall'inizio dell'elenco
  $('catene').querySelector('[data-c=""]').click();
  location.hash = 'prodotti';
});
menuCert(); mostraCert();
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
document.querySelector('#v-tracciabilita .salti').addEventListener('click', (e) => {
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
${cita([FONTI.iarc, FONTI.additivi, FONTI.nova])}<h2>Quello che il voto non sa</h2><ul><li>I dati arrivano da volontari: una scheda può essere vecchia o incompleta.</li><li>Il supermercato è quello segnalato dagli utenti, quindi il prodotto può non esserci nel tuo punto vendita.</li><li>Se mancano i dati su ambiente o animali non diamo un voto.</li><li>I pesi sono una scelta nostra, non uno standard ufficiale. Il voto non misura le qualità nutrizionali: calorie, zuccheri e proteine sono nella scheda e nei filtri.</li></ul></div>`;

/* ---------- navigazione ---------- */
const VISTE = ['carrelli', 'tracciabilita', 'fonti', 'prodotti', 'ingredienti', 'certificazioni', 'metodo'];
let prima = true; let scorrimento = 0;
async function vai() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'prodotti';
  const codice = /^p-(\d{4,20})$/.exec(h)?.[1];
  const additivo = /^additivo-(e\w{3,6})$/.exec(h)?.[1];
  const vista = codice ? 'scheda' : additivo ? 'ingredienti' : VISTE.includes(h) ? h : 'prodotti';
  if (!$('v-prodotti').hidden && !prima) scorrimento = ultimo;
  for (const x of [...VISTE, 'scheda']) $(`v-${x}`).hidden = x !== vista;
  for (const a of document.querySelectorAll('nav a')) { if (a.hash === `#${vista}`) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  document.title = 'Spesa intelligente';
  if (codice) scheda(codice);
  if (vista === 'carrelli') disegnaCarrelli();
  if (vista === 'ingredienti') caricaAdditivi().then((d) => paginaAdditivi.conta(Object.fromEntries(Object.entries(d).map(([k, l]) => [k, l.length])))).catch(() => {});
  if (additivo) paginaAdditivi.apri(additivo);
  if (!prima) scrollTo(0, vista === 'prodotti' ? scorrimento : 0);
  prima = false;
}
let ultimo = 0;
addEventListener('scroll', () => { if (!$('v-prodotti').hidden) ultimo = scrollY; }, { passive: true });
addEventListener('hashchange', vai);
aggiornaCesto();
vai();
pronto.then(() => { preparaFiltri(); filtra(); contaCert = Object.fromEntries(CERTIFICAZIONI.map((c) => [c.id, quanti((p) => p.catene.length && p.cert.includes(c.id))])); menuCert(); mostraCert(); }).catch(() => { $('conta').textContent = 'Non riesco a caricare i prodotti. Controlla la connessione e ricarica la pagina.'; });
