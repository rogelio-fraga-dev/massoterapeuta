import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Nada aqui prende a rolagem: os efeitos acontecem sozinhos enquanto a página passa.
gsap.registerPlugin(ScrollTrigger);
const qa = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

const naTela = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('fora', !e.isIntersecting)), { rootMargin: '80px' });
qa('main > section').forEach((s) => naTela.observe(s));

qa('[data-semana]').forEach((el) =>
  new IntersectionObserver(([e]) => el.classList.toggle('visivel', e.isIntersecting)).observe(el),
);

// Vídeos soltos na página tocam só enquanto aparecem
if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
  qa<HTMLVideoElement>('[data-solto]').forEach((v) => new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 }).observe(v));

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Abertura: folhas em camadas
  qa('[data-folha]').forEach((f) => {
    const p = Number(f.dataset.folha);
    gsap.to(f, { yPercent: -28 * p, ease: 'none', scrollTrigger: { trigger: '[data-abertura]', start: 'top top', end: 'bottom top', scrub: true } });
  });
  gsap.from('[data-petala] img', { scale: 1.12, duration: 2.4, ease: 'power2.out' });

  // Manifesto: as palavras se acendem sozinhas quando a seção chega
  gsap.fromTo('[data-palavra]', { opacity: 0.12 }, { opacity: 1, stagger: 0.055, duration: 0.6, ease: 'power1.out', scrollTrigger: { trigger: '[data-manifesto]', start: 'top 62%', once: true } });

  // Entradas: só no que ainda está abaixo da tela
  const abaixo = qa('[data-surge]').filter((el) => el.getBoundingClientRect().top > innerHeight);
  gsap.set(abaixo, { y: 34, opacity: 0 });
  ScrollTrigger.batch(abaixo, { start: 'top 94%', once: true, onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.8, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,opacity' }) });

  // Vale-presente: vira uma vez, quando aparece por inteiro
  ScrollTrigger.create({ trigger: '[data-cartao]', start: 'bottom 88%', once: true, onEnter: () => gsap.delayedCall(0.7, () => document.querySelector('[data-cartao]')?.classList.add('virado')) });
});

mm.add('(prefers-reduced-motion: no-preference) and (min-width: 900px)', () => {
  // Folhas acompanham o ponteiro, de leve
  const abertura = document.querySelector<HTMLElement>('[data-abertura]');
  const camadas = qa('[data-folha]').map((f) => ({ x: gsap.quickTo(f, 'x', { duration: 1.8, ease: 'power3' }), p: Number(f.dataset.folha) }));
  const mover = (e: PointerEvent) => camadas.forEach((c) => c.x((e.clientX / innerWidth - 0.5) * -46 * c.p));
  abertura?.addEventListener('pointermove', mover);
  return () => abertura?.removeEventListener('pointermove', mover);
});

// As fontes mudam alturas: recalcula depois que carregam
document.fonts?.ready.then(() => ScrollTrigger.refresh());
