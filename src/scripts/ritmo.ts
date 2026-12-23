import { gsap } from 'gsap';

// O mês em uma linha: o botão troca o ritmo e a linha se redesenha
const secao = document.querySelector('[data-ritmo]');
if (secao) {
  const pega = <T extends Element = HTMLElement>(nome: string) => [...secao.querySelectorAll<T>(`[data-ritmo-${nome}]`)];
  const [botoes, paineis, sessoes, linhas, area] = [pega('botao'), pega('painel'), pega('sessoes'), pega<SVGPathElement>('linha'), pega<SVGPathElement>('area')];
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const escolher = (i: number, tempo = 1.1) => {
    botoes.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    [paineis, sessoes].forEach((grupo) => grupo.forEach((e, k) => e.classList.toggle('ativo', k === i)));
    const op = { duration: parado ? 0 : tempo, ease: 'power2.inOut', overwrite: true };
    gsap.to(linhas, { attr: { d: botoes[i].dataset.linha! }, ...op });
    gsap.to(area, { attr: { d: botoes[i].dataset.area! }, ...op });
  };
  // Conta a história sozinha uma vez (uma sessão, duas, quatro) e para no primeiro toque da pessoa
  let historia: gsap.core.Timeline | undefined;
  botoes.forEach((b, i) => b.addEventListener('click', () => { historia?.kill(); vista.disconnect(); escolher(i); }));
  const vista = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return historia?.pause();
    historia ??= gsap.timeline().call(() => escolher(1), [], 2.6).call(() => escolher(2), [], 5.8);
    historia.play();
  }, { threshold: 0.6 });
  if (!parado) { escolher(0, 0); vista.observe(secao.querySelector('figure')!); }
}
