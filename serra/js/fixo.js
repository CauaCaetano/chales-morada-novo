// O botão de reservar acompanha a página e some na abertura e na própria reserva.
const b = document.querySelector('.fixo'), v = new Set(); const o = new IntersectionObserver(l => { for (const e of l) e.isIntersecting ? v.add(e.target) : v.delete(e.target); b.classList.toggle('some', v.size > 0); }, { threshold: .25 });
for (const e of document.querySelectorAll('.arvore,.fachada,#tronco,#mes')) o.observe(e);
