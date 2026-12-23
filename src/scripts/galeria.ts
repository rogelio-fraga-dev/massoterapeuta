// Galeria: setas ou arrastar para o lado. O item do centro toca sozinho; clicar abre grande.
import { parar, tocar as tocarVideo } from '../lib/video';

const raiz = document.querySelector<HTMLElement>('[data-galeria]');
if (raiz) {
  const faixa = raiz.querySelector<HTMLElement>('[data-galeria-faixa]')!;
  const itens = [...faixa.children] as HTMLElement[];
  const volta = raiz.querySelector<HTMLButtonElement>('[data-galeria-volta]')!;
  const vai = raiz.querySelector<HTMLButtonElement>('[data-galeria-vai]')!;
  const conta = raiz.querySelector('[data-galeria-conta]')!;
  const parado = matchMedia('(prefers-reduced-motion: reduce)');
  let atual = Number(raiz.dataset.inicio) || 0;
  const visor = raiz.querySelector<HTMLDialogElement>('[data-visor]')!;
  let naTela = false;
  let pausada = false;
  const videoDe = (i: number) => itens[i].querySelector('video');

  const posicao = (i: number) => itens[i].offsetLeft - faixa.offsetLeft - (faixa.clientWidth - itens[i].offsetWidth) / 2;
  const ir = (i: number, suave = true) =>
    faixa.scrollTo({ left: posicao(Math.max(0, Math.min(itens.length - 1, i))), behavior: suave && !parado.matches ? 'smooth' : 'instant' });

  function tocar() {
    itens.forEach((_, i) => {
      const v = videoDe(i);
      if (!v) return;
      if (i === atual && naTela && !pausada && !visor.open && !parado.matches) tocarVideo(v);
      else parar(v);
    });
  }
  function marcar(i: number) {
    atual = i;
    itens.forEach((el, k) => el.classList.toggle('ativo', k === i));
    conta.textContent = `${i + 1} de ${itens.length}`;
    volta.disabled = i === 0;
    vai.disabled = i === itens.length - 1;
    tocar();
  }
  function maisPerto() {
    const x = faixa.scrollLeft;
    let melhor = 0;
    itens.forEach((_, i) => { if (Math.abs(posicao(i) - x) < Math.abs(posicao(melhor) - x)) melhor = i; });
    if (melhor !== atual) marcar(melhor);
  }

  volta.addEventListener('click', () => ir(atual - 1));
  vai.addEventListener('click', () => ir(atual + 1));
  let espera = 0;
  faixa.addEventListener('scroll', () => { cancelAnimationFrame(espera); espera = requestAnimationFrame(maisPerto); }, { passive: true });
  faixa.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    ir(atual + (e.key === 'ArrowRight' ? 1 : -1));
  });
  itens.forEach((li, i) => {
    const v = videoDe(i);
    v?.addEventListener('play', () => li.classList.add('tocando'));
    v?.addEventListener('pause', () => li.classList.remove('tocando'));
    li.addEventListener('click', () => {
      ir(i);
      const k = abriveis.indexOf(li.querySelector<HTMLElement>('[data-abrir]')!);
      if (k >= 0) abrir(k);
    });
  });

  // Visor: o vídeo grande, com controles
  const abriveis = [...raiz.querySelectorAll<HTMLElement>('[data-abrir]')];
  const tela = visor.querySelector<HTMLElement>('[data-visor-tela]')!;
  const antes = visor.querySelector<HTMLButtonElement>('[data-visor-volta]')!;
  const depois = visor.querySelector<HTMLButtonElement>('[data-visor-vai]')!;
  let aberto = 0;
  function abrir(k: number) {
    aberto = k;
    const { abrir: src = '', titulo = '' } = abriveis[k].dataset;
    let midia: HTMLVideoElement | HTMLImageElement;
    if (src.endsWith('.mp4')) {
      midia = document.createElement('video');
      Object.assign(midia, { src, controls: true, loop: true, muted: true, playsInline: true, autoplay: true });
    } else {
      midia = document.createElement('img');
      midia.src = src;
      midia.alt = titulo;
    }
    tela.replaceChildren(midia);
    visor.querySelector('[data-visor-titulo]')!.textContent = titulo;
    antes.disabled = k === 0;
    depois.disabled = k === abriveis.length - 1;
    if (!visor.open) visor.showModal();
    if (midia instanceof HTMLVideoElement) midia.play().catch(() => {});
    tocar();
  }
  const trocar = (k: number) => {
    abrir(k);
    ir(itens.indexOf(abriveis[k].closest('li')!), false);
  };
  antes.addEventListener('click', () => trocar(aberto - 1));
  depois.addEventListener('click', () => trocar(aberto + 1));
  visor.querySelector('[data-visor-fecha]')!.addEventListener('click', () => visor.close());
  tela.addEventListener('click', (e) => { if (e.target === tela) visor.close(); });
  visor.addEventListener('close', () => { tela.replaceChildren(); tocar(); });

  const pausa = raiz.querySelector<HTMLButtonElement>('[data-galeria-pausa]')!;
  pausa.addEventListener('click', () => {
    pausada = !pausada;
    pausa.setAttribute('aria-pressed', String(pausada));
    pausa.setAttribute('aria-label', pausada ? 'Tocar os vídeos da galeria' : 'Pausar os vídeos da galeria');
    tocar();
  });

  new IntersectionObserver(([e]) => { naTela = e.isIntersecting; tocar(); }, { threshold: 0.35 }).observe(faixa);
  new ResizeObserver(() => ir(atual, false)).observe(faixa);
  ir(atual, false);
  marcar(atual);
}
