import { gsap } from 'gsap';
import { regioes } from '../lib/corpo';

// Mapa do corpo: o botão acende a região e a câmera se aproxima
const secao = document.querySelector('[data-corpo]');
if (secao) {
  const svg = secao.querySelector<SVGSVGElement>('[data-corpo-svg]')!;
  const botoes = secao.querySelectorAll<HTMLButtonElement>('[data-zona-botao]');
  const zonas = secao.querySelectorAll<SVGGElement>('[data-zona]');
  const paineis = secao.querySelectorAll<HTMLElement>('[data-zona-painel]');
  const parado = matchMedia('(prefers-reduced-motion: reduce)');
  const escolher = (id: string) => {
    botoes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.zonaBotao === id)));
    zonas.forEach((z) => z.classList.toggle('ativa', z.dataset.zona === id));
    paineis.forEach((p) => (p.hidden = p.dataset.zonaPainel !== id));
    gsap.to(svg, { attr: { viewBox: regioes[id].vista }, duration: parado.matches ? 0 : 0.9, ease: 'power2.inOut', overwrite: true });
  };
  // Na primeira vez que aparece, a câmera vem do corpo inteiro até a região
  if (!parado.matches && svg.getBoundingClientRect().top > innerHeight) {
    const perto = svg.getAttribute('viewBox')!;
    svg.setAttribute('viewBox', '-60 0 520 520');
    const chegou = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      chegou.disconnect();
      gsap.to(svg, { attr: { viewBox: perto }, duration: 2.2, delay: 0.3, ease: 'power2.inOut', overwrite: true });
    }, { threshold: 0.5 });
    chegou.observe(svg);
  }
  botoes.forEach((b) => b.addEventListener('click', () => escolher(b.dataset.zonaBotao!)));
  zonas.forEach((z) => z.addEventListener('click', () => escolher(z.dataset.zona!)));
}
