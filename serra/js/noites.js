// A escolha das noites, igual por dentro nos dois chalés; cada um desenha do seu jeito.
import { agenda, livre, total, noites, soma, semana, dataBr, ocupada } from './agenda.js'; import { loja, reais } from './comum.js';
export { dataBr, soma, semana };
export const A = await agenda(), q = A.quartos?.[0], MIN = Math.max(2, A.minimo || 1);
export const est = { sel: { de: '', ate: '' }, mes: '', aviso: '' };
if (q) { let s = soma(A.hoje, (5 - semana(A.hoje) + 7) % 7); for (let i = 0; i < 52; i++, s = soma(s, 7)) if (livre(q, s, soma(s, MIN))) { est.sel = { de: s, ate: soma(s, MIN) }; break; } est.mes = (est.sel.de || A.hoje).slice(0, 7); }
export function escolhe(x) { const { sel } = est; est.aviso = '';
  if (!sel.de || sel.ate || x <= sel.de) { est.sel = { de: x, ate: '' }; est.aviso = 'Agora toque no dia da saída.'; }
  else if (!livre(q, sel.de, x)) { est.sel = { de: x, ate: '' }; est.aviso = 'Havia noite ocupada no meio. Comecei de novo por este dia.'; }
  else if (noites(sel.de, x) < MIN) est.aviso = `A estadia mínima é de ${MIN} noites.`; else if (noites(sel.de, x) > 30) est.aviso = 'Pelo site, a estadia vai até 30 noites.'; else sel.ate = x; }
export function dia(d) { const { sel } = est, oc = ocupada(q, d), saida = sel.de && !sel.ate && d > sel.de && livre(q, sel.de, d), passou = d < A.hoje; return { morto: passou || (oc && !saida), oc, passou, dentro: !!sel.de && (d === sel.de || (!!sel.ate && d > sel.de && d <= sel.ate)), ponta: d === sel.de || d === sel.ate, fds: [5, 6].includes(semana(d)), texto: `${dataBr(d)}, ${passou ? 'já passou' : oc ? (saida ? 'só saída' : 'ocupado') : 'livre'}` }; }
export const dias = mes => { const [a, m] = mes.split('-').map(Number); return Array.from({ length: new Date(Date.UTC(a, m, 0)).getUTCDate() }, (_, i) => `${mes}-${String(i + 1).padStart(2, '0')}`); };
export const mais = (mes, n) => { const [a, m] = mes.split('-').map(Number); return new Date(Date.UTC(a, m - 1 + n, 1)).toISOString().slice(0, 7); };
export const conta = () => { const { sel } = est; return sel.ate ? { n: noites(sel.de, sel.ate), t: total(q, sel.de, sel.ate), v: reais(total(q, sel.de, sel.ate)).replace(/,00$/, '') } : null; };
export const curto = d => dataBr(d, { day: 'numeric', month: 'short' }).replace('.', '').replace(' de ', ' ');
export const link = () => `${loja.base}reservar/?chale=${q.slug}${est.sel.ate ? `&de=${est.sel.de}&ate=${est.sel.ate}` : ''}`;
