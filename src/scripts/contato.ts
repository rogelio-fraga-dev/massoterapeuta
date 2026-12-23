// Botão fixo do celular: aparece só quando não há outro botão de contato na tela
const fixo = document.querySelector('[data-fixo]');
const vistos = new Set<Element>();
if (fixo) {
  fixo.classList.add('recolhido');
  const olho = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target)));
    fixo.classList.toggle('recolhido', vistos.size > 0);
  });
  document.querySelectorAll('[data-abertura], [data-agendar], footer').forEach((el) => olho.observe(el));
}

const topo = document.querySelector('[data-topo]');
const rolou = () => topo?.classList.toggle('rolou', scrollY > 60);
addEventListener('scroll', rolou, { passive: true });
rolou();

document.querySelector('[data-cartao]')?.addEventListener('click', (e) => (e.currentTarget as HTMLElement).classList.toggle('virado'));

// Luz da sala: apagada, só a luminária fica acesa
const sala = document.querySelector<HTMLButtonElement>('[data-sala]');
sala?.addEventListener('click', () => {
  const acesa = sala.classList.toggle('acesa');
  sala.setAttribute('aria-pressed', String(acesa));
  sala.querySelector('[data-sala-texto]')!.textContent = acesa ? 'Toque para apagar a luz' : 'Toque para acender a luz';
});
