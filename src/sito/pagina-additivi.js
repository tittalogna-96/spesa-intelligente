// Pagina "Ingredienti segnalati": tutti gli additivi trovati nei prodotti, da scegliere e filtrare.
import { ADDITIVI, FUNZIONI, ORIGINI, trovaAdditivo } from './regole/additivi.js';
import { PROVE, TIPI } from './regole/effetti.js';
import { ALCOL, CARNE_LAVORATA, CARNE_ROSSA, LIVELLI, SEGNALATI } from './regole/segnalati.js';
import { FONTI } from './regole/fonti.js';

const numero = (n) => n.toLocaleString('it-IT');
const piatto = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const PASSO = 30;

/** Elenco degli effetti con il tipo di prova e il link alla fonte. */
export function effettiHtml(effetti, esc) {
  return `<ul class="effetti">${effetti.map((x) => `<li><b>${TIPI[x.tipo]}.</b> ${esc(x.testo)} <small>${PROVE[x.prova]}: ${x.fonti.map((f) => `<a href="${esc(f.url)}">${esc(f.titolo)}</a>`).join(', ')}</small></li>`).join('')}</ul>`;
}
export const NESSUNO = 'Le fonti che usiamo non segnalano effetti alle quantità ammesse.';

const rossoDi = (id) => SEGNALATI.find((s) => s.additivi.includes(id));
const altriRossi = [CARNE_LAVORATA, ALCOL, CARNE_ROSSA, ...SEGNALATI.filter((s) => !s.additivi.length)]
  .map((s) => ({ id: s.id, nome: s.nome, sigla: '', funzione: 'alimento', origini: [], rosso: s, effetti: [{ tipo: 'tumori' }], soloTesto: s.perche, fonti: s.fonti }));
const VOCI = [...altriRossi, ...ADDITIVI.map((a) => ({ ...a, rosso: rossoDi(a.id) }))];

export function creaPaginaAdditivi(el, { esc, cita, vedi }) {
  let quanti = {}; let mostrati = PASSO; let trovati = [];
  const opz = (o) => Object.entries(o).map(([k, n]) => `<option value="${k}">${n}</option>`).join('');
  el.innerHTML = `<div class="banda apertura"><h1>Ingredienti segnalati</h1><p class="intro">Tutti gli additivi trovati nei prodotti: cosa sono, da dove vengono e quali effetti possono avere. Scegli quali vedere.</p>
<form class="scegli-add" role="search"><label class="largo">Cerca per nome o sigla<input id="a-q" type="search" list="a-nomi" autocomplete="off" placeholder="E202, lecitina, aspartame"></label>
<label>Colore<select id="a-colore"><option value="">Rosso e giallo</option><option value="rosso">Solo in rosso</option><option value="giallo">Solo in giallo</option></select></label>
<label>Tipo<select id="a-tipo"><option value="">Tutti i tipi</option>${opz(FUNZIONI)}<option value="alimento">Alimenti e aromi in rosso</option></select></label>
<label>Effetto possibile<select id="a-effetto"><option value="">Qualsiasi</option>${opz(TIPI)}<option value="nessuno">Nessun effetto segnalato</option></select></label>
<label>Origine<select id="a-origine"><option value="">Qualsiasi</option>${opz(ORIGINI)}</select></label>
<label>Ordina per<select id="a-ordine"><option value="quanti">Più usati</option><option value="sigla">Sigla</option><option value="nome">Nome</option></select></label></form>
<datalist id="a-nomi">${VOCI.map((v) => `<option value="${esc(v.sigla ? `${v.sigla} ${v.nome}` : v.nome)}"></option>`).join('')}</datalist></div>
<div class="banda"><p id="a-conta" aria-live="polite"></p><dl class="ingr" id="a-elenco"></dl><button type="button" id="a-altri">Mostra altri</button>
<p class="nota">Caratteristiche e origine: ${`<a href="${FONTI.specifiche.url}">${FONTI.specifiche.titolo}</a>`}, riassunte per questo sito. “Studio osservazionale” vuol dire che chi consumava di più una sostanza si ammalava più spesso: non prova che la causa sia quella, e va confermato. Un effetto possibile non vuol dire che una porzione sia pericolosa.</p></div>`;
  const $ = (id) => el.querySelector(`#${id}`);

  const scheda = (v) => {
    const n = quanti[v.id];
    const bollini = `${v.rosso ? `<span class="livello">${LIVELLI[v.rosso.livello].breve}: ${LIVELLI[v.rosso.livello].nome.toLowerCase()}</span>` : '<span class="livello">Additivo</span>'}`;
    const corpo = v.soloTesto ? `<p>${esc(v.soloTesto)}</p>${cita(v.fonti)}` : `<p>${esc(v.cosa)}</p><p><b>Origine.</b> ${esc(v.origine)} <small>(${v.origini.map((o) => ORIGINI[o].toLowerCase()).join(', ')})</small></p>
      <p><b>Effetti possibili sul corpo</b></p>${v.effetti.length ? effettiHtml(v.effetti, esc) : `<p>${NESSUNO}</p>`}${v.dose ? `<p><b>Dose giornaliera accettabile.</b> ${numero(v.dose)} mg per kg di peso: ${numero(Math.round(v.dose * 60 * 10) / 10)} mg per un adulto di 60 kg.</p>` : ''}${cita(v.fonti)}`;
    return `<div class="${v.rosso ? 'segnato' : 'giallo'}" id="add-${v.id}"><dt>${v.sigla ? `${v.sigla}<br>` : ''}${esc(v.nome)}<br>${bollini}${v.sigla ? `<br><small>${FUNZIONI[v.funzione]}</small>` : ''}</dt><dd>${corpo}${n && v.sigla ? `<button type="button" data-vedi="${v.id}">${n === 1 ? 'Vedi il prodotto che lo contiene' : `Vedi i ${numero(n)} prodotti che lo contengono`}</button>` : ''}</dd></div>`;
  };
  const disegna = () => {
    $('a-elenco').innerHTML = trovati.slice(0, mostrati).map(scheda).join('');
    $('a-altri').hidden = trovati.length <= mostrati;
    $('a-conta').textContent = trovati.length ? `${trovati.length === 1 ? '1 voce' : `${numero(trovati.length)} voci`} su ${numero(VOCI.length)}` : 'Nessuna voce con questi filtri. Prova a toglierne uno.';
  };
  const filtra = () => {
    const testo = $('a-q').value.trim(); const colore = $('a-colore').value; const tipo = $('a-tipo').value; const effetto = $('a-effetto').value; const origine = $('a-origine').value;
    const sigla = /^e ?\d/i.test(testo) ? testo.toLowerCase().replace(/^e ?(\S+).*$/, 'e$1') : '';
    const parole = piatto(testo).split(/\s+/).filter(Boolean);
    const daNome = testo && !sigla ? trovaAdditivo(testo)?.id : '';
    trovati = VOCI.filter((v) => (!testo || (sigla ? v.id.startsWith(sigla) : v.id === daNome || parole.every((x) => piatto(`${v.nome} ${v.cosa || ''} ${v.origine || ''}`).includes(x))))
      && (!colore || (colore === 'rosso') === Boolean(v.rosso)) && (!tipo || v.funzione === tipo) && (!origine || v.origini.includes(origine))
      && (!effetto || (effetto === 'nessuno' ? !v.effetti.length : v.effetti.some((x) => x.tipo === effetto))));
    const per = { quanti: (a, b) => (quanti[b.id] || 0) - (quanti[a.id] || 0), nome: (a, b) => a.nome.localeCompare(b.nome, 'it'), sigla: (a, b) => (parseInt(a.sigla.slice(1), 10) || 0) - (parseInt(b.sigla.slice(1), 10) || 0) || a.id.localeCompare(b.id) }[$('a-ordine').value];
    // la sigla o il nome esatto vengono prima
    trovati.sort((a, b) => ((b.id === sigla || b.id === daNome) - (a.id === sigla || a.id === daNome)) || per(a, b));
    mostrati = PASSO; disegna();
  };
  let attesa;
  el.querySelector('form').addEventListener('input', () => { clearTimeout(attesa); attesa = setTimeout(filtra, 120); });
  el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); filtra(); });
  $('a-altri').addEventListener('click', () => { mostrati += PASSO; disegna(); });
  $('a-elenco').addEventListener('click', (e) => { const b = e.target.closest('[data-vedi]'); if (b) vedi(ADDITIVI.find((a) => a.id === b.dataset.vedi)); });
  filtra();
  return {
    conta(x) { quanti = x; filtra(); },
    apri(id) { const a = ADDITIVI.find((x) => x.id === id); for (const s of el.querySelectorAll('form select')) s.selectedIndex = 0; $('a-q').value = a ? `${a.sigla} ${a.nome}` : ''; filtra(); },
  };
}
