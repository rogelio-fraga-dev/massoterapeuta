import { site } from '../data/site';

export const linkWhatsapp = (mensagem: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;

export const mensagens = {
  geral: 'Oi Mario, tudo bem? Vi no site e gostaria de agendar uma sessão. Como funciona?',
  servico: (nome: string) =>
    `Oi Mario, tudo bem? Vi no site a ${nome.toLowerCase()} e gostaria de agendar. Como funciona?`,
  pacote: (sessoes: number) =>
    `Oi Mario, tudo bem? Vi os valores no site e quero ${sessoes === 1 ? 'marcar 1 sessão' : `o pacote de ${sessoes} sessões`}. Como funciona?`,
  ritmo: (pedido: string) => `Oi Mario, tudo bem? Vi no site e quero ${pedido}. Como funciona?`,
  zona: (queixa: string) => `Oi Mario, tudo bem? Vi no site o mapa do corpo e estou com ${queixa}. Qual sessão você me indica?`,
  presente: 'Oi Mario, tudo bem? Vi no site o vale-presente e quero presentear alguém. Como funciona?',
};

export interface Pedido {
  servico: string | null;
  periodo: string | null;
  presente: boolean;
}

/** Texto do montador de mensagem. servico null = "ainda não sei". */
export function montarMensagem({ servico, periodo, presente }: Pedido) {
  const oque = servico ? `uma sessão de ${servico.toLowerCase()}` : 'uma sessão';
  const abertura = presente
    ? `Vi no site e quero presentear alguém com ${oque}.`
    : `Vi no site e gostaria de agendar ${oque}.`;
  const ajuda = servico ? '' : ' Ainda não sei qual escolher, você me ajuda?';
  const quando = periodo ? ` O melhor horário é ${periodo}.` : '';
  return `Oi Mario, tudo bem? ${abertura}${ajuda}${quando}`;
}

export const linkDirect = (usuario: string) => `https://ig.me/m/${usuario}`;
export const linkPerfil = (usuario: string) => `https://www.instagram.com/${usuario}/`;
