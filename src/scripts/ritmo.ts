import { gsap } from 'gsap';
import { escolha } from '../lib/escolha';

// O mês em uma linha: o botão troca o ritmo e a linha se redesenha
const secao = document.querySelector('[data-ritmo]');
if (secao) {
  const linhas = secao.querySelectorAll('[data-ritmo-linha]');
  const area = secao.querySelector('[data-ritmo-area]');
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  escolha(secao, {
    passo: 3200,
    aoTrocar: ({ dataset }, imediato) => {
      const op = { duration: parado || imediato ? 0 : 1.1, ease: 'power2.inOut', overwrite: true };
      gsap.to(linhas, { attr: { d: dataset.linha! }, ...op });
      gsap.to(area, { attr: { d: dataset.area! }, ...op });
    },
  });
}
