interface Opcoes {
  /** Tempo de cada opção enquanto passa sozinho, em ms. */
  passo: number;
  aoTrocar?: (botao: HTMLElement, imediato: boolean) => void;
}

/**
 * Botões [data-opcao] que trocam os filhos de cada [data-opcoes].
 * Quando [data-palco] aparece, passa sozinho por todas as opções uma vez; o primeiro toque da pessoa interrompe.
 */
export function escolha(raiz: Element, { passo, aoTrocar }: Opcoes) {
  const botoes = [...raiz.querySelectorAll<HTMLElement>('[data-opcao]')];
  const grupos = [...raiz.querySelectorAll('[data-opcoes]')];
  let atual = 0;
  let relogio = 0;
  const trocar = (i: number, imediato = false) => {
    atual = i;
    botoes.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    grupos.forEach((g) => [...g.children].forEach((e, k) => e.classList.toggle('ativo', k === i)));
    aoTrocar?.(botoes[i], imediato);
  };
  const vista = new IntersectionObserver(([e]) => {
    clearInterval(relogio);
    if (!e.isIntersecting) return;
    raiz.classList.remove('esperando');
    relogio = window.setInterval(() => (atual < botoes.length - 1 ? trocar(atual + 1) : encerrar()), passo);
  }, { threshold: 0.6 });
  const encerrar = () => {
    clearInterval(relogio);
    vista.disconnect();
    raiz.classList.remove('esperando');
  };
  botoes.forEach((b, i) => b.addEventListener('click', () => { encerrar(); trocar(i); }));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  trocar(0, true);
  raiz.classList.add('esperando');
  vista.observe(raiz.querySelector('[data-palco]')!);
}
