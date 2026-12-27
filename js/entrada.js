const p = document.querySelector('.entrada');
for (const a of document.querySelectorAll('[data-lado],.lado')) { const l = a.dataset.lado || (a.classList.contains('l-saua') ? 'saua' : 'serra'); for (const t of ['pointerenter', 'focus']) a.addEventListener(t, () => { p.dataset.olha = l; }); for (const t of ['pointerleave', 'blur']) a.addEventListener(t, () => { delete p.dataset.olha; }); }
