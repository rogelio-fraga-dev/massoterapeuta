import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { parar, tocar } from '../lib/video';

// Nada aqui prende a rolagem: os efeitos acontecem sozinhos enquanto a página passa.
gsap.registerPlugin(ScrollTrigger);
const qa = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

const naTela = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('fora', !e.isIntersecting)), { rootMargin: '80px' });
qa<Element>('main > section, [data-figura], [data-viu]').forEach((s) => naTela.observe(s));

/** Chama `fazer` uma vez, com os elementos que acabaram de entrar de verdade na tela (não só encostar na borda). */
function aoVer(alvos: Element[], fazer: (vistos: Element[]) => void, borda = 14) {
  const o = new IntersectionObserver((es) => {
    const vistos = es.filter((e) => e.isIntersecting).map((e) => e.target);
    vistos.forEach((v) => o.unobserve(v));
    if (vistos.length) fazer(vistos);
  }, { rootMargin: `0px 0px -${borda}% 0px` });
  alvos.forEach((a) => o.observe(a));
}

// Vídeos soltos na página tocam só enquanto aparecem
if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
  qa<HTMLVideoElement>('[data-solto]').forEach((v) => new IntersectionObserver(([e]) => (e.isIntersecting ? tocar(v) : parar(v)), { threshold: 0.3 }).observe(v));

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Abertura: folhas em camadas
  qa('[data-folha]').forEach((f) => {
    const p = Number(f.dataset.folha);
    gsap.to(f, { yPercent: -28 * p, ease: 'none', scrollTrigger: { trigger: '[data-abertura]', start: 'top top', end: 'bottom top', scrub: true } });
  });
  gsap.from('[data-petala] img', { scale: 1.12, duration: 2.4, ease: 'power2.out' });

  const celular = matchMedia('(max-width: 899px)').matches;
  const abaixo = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.9;

  // Lótus da abertura: em tela pequena ela fica mais abaixo, então espera a pessoa chegar para se desenhar
  const lotus = document.querySelector('[data-lotus]');
  if (lotus && lotus.getBoundingClientRect().top > innerHeight * 0.6) {
    lotus.classList.add('espera');
    aoVer([lotus], () => lotus.classList.remove('espera'), 30);
  }

  // Manifesto: no celular as palavras se acendem com o dedo; no computador, sozinhas quando a seção chega
  gsap.fromTo('[data-palavra]', { opacity: 0.12 }, {
    opacity: 1, stagger: 0.055, duration: 0.6, ease: 'power1.out',
    scrollTrigger: celular ? { trigger: '[data-frase]', start: 'top 82%', end: 'bottom 52%', scrub: 0.4 } : { trigger: '[data-manifesto]', start: 'top 62%', once: true },
  });

  // Linhas de "Por que fazer": a classe .movimento esconde, .viu desenha (ver Porque.astro)
  document.documentElement.classList.add('movimento');
  aoVer(qa('[data-viu]'), (els) => els.forEach((el) => el.classList.add('viu')), 22);

  // Títulos: as palavras sobem uma a uma. No fim o texto volta a ser um só, para leitores de tela
  const titulos = qa('main h2').filter(abaixo);
  titulos.forEach((h) => {
    const texto = h.textContent!.trim();
    h.setAttribute('aria-label', texto);
    h.replaceChildren(...texto.split(/\s+/).flatMap((p) => {
      const palavra = Object.assign(document.createElement('span'), { textContent: p, ariaHidden: 'true' });
      palavra.style.display = 'inline-block';
      return [palavra, ' '];
    }));
    gsap.set(h.children, { y: '0.7em', rotate: 4, opacity: 0, transformOrigin: '0 100%' });
  });
  aoVer(titulos, (els) => els.forEach((h) => gsap.to(h.children, { y: 0, rotate: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: 'power3.out', onComplete: () => { h.textContent = h.getAttribute('aria-label'); h.removeAttribute('aria-label'); } })), 12);

  // Entradas: só no que ainda está abaixo da tela. Fotos crescem até o lugar; o resto sobe
  const entradas = qa('[data-surge]').filter(abaixo);
  const foto = (el: Element) => (el as HTMLElement).dataset.surge === 'foto';
  gsap.set(entradas.filter(foto), { opacity: 0, scale: celular ? 0.82 : 0.93 });
  gsap.set(entradas.filter((el) => !foto(el)), { opacity: 0, y: celular ? 72 : 34, rotate: (k) => (celular ? (k % 2 ? 1.6 : -1.6) : 0) });
  const chegada = { opacity: 1, duration: celular ? 1.1 : 0.8, stagger: 0.09, ease: 'power3.out' };
  aoVer(entradas, (els) => {
    gsap.to(els.filter(foto), { ...chegada, scale: 1, clearProps: 'transform,opacity' });
    gsap.to(els.filter((el) => !foto(el)), { ...chegada, y: 0, rotate: 0, clearProps: 'transform,opacity' });
  });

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
