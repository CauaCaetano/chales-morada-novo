import './fixo.js'; import { el } from './comum.js'; import { A, q, est, escolhe, dia, dias, mais, conta, curto, link, dataBr } from './noites.js';
// O corte do tronco: fora, os meses; no anel, as noites.
const T = document.getElementById('tronco'), dica = document.getElementById('dica');
const pos = (i, n, r) => { const a = i / n * 2 * Math.PI - Math.PI / 2; return `left:${(50 + r * Math.cos(a)).toFixed(2)}%;top:${(50 + r * Math.sin(a)).toFixed(2)}%`; };
function pinta(foco) {
  const c = conta(), s = est.sel, ds = dias(est.mes), n0 = A.hoje.slice(0, 7), ano = Array.from({ length: 12 }, (_, i) => mais(n0, i)).sort((a, b) => a.slice(5).localeCompare(b.slice(5)));
  T.replaceChildren(el('div', { class: 'meses-s', role: 'group', 'aria-label': 'Mês' }, ano.map((m, i) => el('button', { type: 'button', style: pos(i, 12, 42), 'aria-pressed': String(m === est.mes), 'aria-label': dataBr(m + '-01', { month: 'long', year: 'numeric' }), onclick: () => { est.mes = m; pinta(); T.querySelector('.meses-s [aria-pressed=true]').focus(); } }, dataBr(m + '-01', { month: 'short' }).replace('.', '')))),
    el('div', { class: 'anel', role: 'group', 'aria-label': `Noites de ${dataBr(est.mes + '-01', { month: 'long', year: 'numeric' })}` }, ds.map((d, i) => { const e = dia(d); return el('button', { type: 'button', 'data-dia': d, style: pos(i, ds.length, 33.6), class: [e.morto && (e.passou ? 'passou' : 'ocupado'), e.dentro && 'dentro', e.ponta && 'ponta', e.fds && 'fds'].filter(Boolean).join(' '), disabled: e.morto, 'aria-pressed': String(e.dentro), 'aria-label': e.texto, onclick: () => { escolhe(d); pinta(d); } }, String(i + 1)); })),
    el('div', { class: 'miolo' }, el('span', { class: 'ano' }, dataBr(est.mes + '-01', { month: 'long', year: 'numeric' }).replace(' de ', ' ')), c ? el('b', {}, c.v) : el('b', { class: 'espera' }, s.de ? 'Até quando?' : 'Que dia?'), el('span', {}, c ? `${curto(s.de)} a ${curto(s.ate)}, ${c.n} noites` : s.de ? `Chegada ${curto(s.de)}` : ''), c && el('a', { class: 'bt', href: link() }, 'Reservar')));
  dica.textContent = est.aviso || (c ? 'Toque em outra noite para mudar. As riscadas já estão ocupadas.' : ''); if (foco) T.querySelector(`[data-dia="${foco}"]`)?.focus();
}
if (q) pinta();
