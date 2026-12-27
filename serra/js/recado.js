// Quem vem, escolhido nas camas, já entra no recado da reserva.
import { guarda } from './comum.js';
const t = guarda.ler('quem'), poe = () => { const c = document.querySelector('[name=recado]'); if (!c || !t) return !t; c.value = t; c.dispatchEvent(new Event('input')); return true; };
if (document.body.classList.contains('serra') && !poe()) { const o = new MutationObserver(() => { if (poe()) o.disconnect(); }); o.observe(document.getElementById('agenda'), { childList: true, subtree: true }); }
