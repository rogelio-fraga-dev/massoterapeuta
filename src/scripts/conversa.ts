import { servicos } from '../data/site';
import { linkWhatsapp, montarMensagem, type Pedido } from '../lib/whatsapp';

// Conversa guiada: três toques e a mensagem do WhatsApp sai pronta
type Opcao = [rotulo: string, aplicar: (p: Pedido) => void];
const passos: { fala: (p: Pedido) => string; opcoes: Opcao[] }[] = [
  {
    fala: () => 'A sessão é para você ou para presentear alguém?',
    opcoes: [['Para mim', (p) => (p.presente = false)], ['Para presente', (p) => (p.presente = true)]],
  },
  {
    fala: (p) => (p.presente ? 'Que carinho bonito. Qual sessão você quer dar?' : 'Boa. Qual sessão combina com hoje?'),
    opcoes: [...servicos.map((s): Opcao => [s.nome, (p) => (p.servico = s.nome)]), ['Ainda não sei', (p) => (p.servico = null)]],
  },
  {
    fala: (p) => (p.servico ? 'Combinado. Qual horário é melhor?' : 'Sem problema, eu te ajudo. Qual horário é melhor?'),
    opcoes: [['De manhã', (p) => (p.periodo = 'de manhã')], ['À tarde', (p) => (p.periodo = 'à tarde')], ['Sábado de manhã', (p) => (p.periodo = 'sábado de manhã')], ['Tanto faz', (p) => (p.periodo = null)]],
  },
];

const caixa = document.querySelector<HTMLElement>('[data-conversa]');
if (caixa) {
  const falas = caixa.querySelector<HTMLElement>('[data-falas]')!;
  const respostas = caixa.querySelector<HTMLElement>('[data-respostas]')!;
  const enviar = caixa.querySelector<HTMLAnchorElement>('[data-enviar]')!;
  const refazer = caixa.querySelector<HTMLButtonElement>('[data-refazer]')!;
  const andamento = caixa.querySelector<HTMLElement>('[data-andamento]')!;
  let pedido: Pedido;

  const falar = (texto: string, quem: 'dele' | 'minha') => {
    const p = document.createElement('p');
    p.className = quem;
    p.textContent = texto;
    falas.append(p);
    falas.scrollTop = falas.scrollHeight;
  };
  const passo = (i: number, foco = true) => {
    andamento.style.width = `${Math.max(6, (i / passos.length) * 100)}%`;
    refazer.hidden = i === 0;
    respostas.replaceChildren();
    if (i === passos.length) {
      const texto = montarMensagem(pedido);
      falar('Prontinho. Sua mensagem ficou assim:', 'dele');
      falar(texto, 'minha');
      enviar.href = linkWhatsapp(texto);
      enviar.hidden = false;
      falas.scrollTop = falas.scrollHeight;
      if (foco) enviar.focus({ preventScroll: true });
      return;
    }
    falar(passos[i].fala(pedido), 'dele');
    passos[i].opcoes.forEach(([rotulo, aplicar], k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = rotulo;
      b.style.setProperty('--i', String(k));
      b.addEventListener('click', () => {
        aplicar(pedido);
        falar(rotulo, 'minha');
        passo(i + 1);
      });
      respostas.append(b);
    });
    falas.scrollTop = falas.scrollHeight;
    if (foco) respostas.querySelector('button')?.focus({ preventScroll: true });
  };
  const comecar = (foco: boolean) => {
    pedido = { servico: null, periodo: null, presente: false };
    falas.replaceChildren();
    enviar.hidden = true;
    falar('Que bom te ver por aqui.', 'dele');
    passo(0, foco);
  };
  refazer.addEventListener('click', () => comecar(true));
  comecar(false);
}
