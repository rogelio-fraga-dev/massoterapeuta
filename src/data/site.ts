// ÚNICO arquivo a editar quando o Mario responder.
// Campo com null (ou confirmado: false) aparece no site como "a confirmar".
// Fotos e vídeos: coloque o arquivo em public/fotos ou public/videos e troque o null pelo nome dele.

export const site = {
  /** true = fora do Google e com os avisos de rascunho. Mude para false só ao publicar de verdade. */
  rascunho: true,
  /** Endereço final do site, ex.: 'https://espacobemestar.com.br'. */
  url: null as string | null,

  nome: 'Espaço Bem-Estar',
  cidade: 'Catalão – GO',
  whatsapp: '5564999654547',
  whatsappVisivel: '(64) 99965-4547',
  instagram: { mario: 'omarioterapeuta', espaco: 'bemestar_espaco_' },

  /** Endereço do estúdio novo. Enquanto for null, o mapa mostra só a cidade. */
  endereco: null as string | null,
  /** Ex.: 'Segunda a sexta, das 9h às 19h' */
  horarios: null as string | null,
  /** Ex.: 'Vaga na porta' */
  estacionamento: null as string | null,

  formacao: 'Massoterapeuta, também cursando Fisioterapia',
  trilha: 'audio/trilha-rascunho.mp3',
};

export type Figura = 'ondas' | 'pontos' | 'ventosas';

export interface Servico {
  id: string;
  nome: string;
  chamada: string;
  descricao: string;
  duracao: string | null;
  /** Só o número, ex.: '120'. O site escreve "a partir de R$ 120". */
  precoDesde: string | null;
  figura: Figura;
  confirmado: boolean;
}

export const servicos: Servico[] = [
  {
    id: 'relaxante',
    nome: 'Massagem relaxante',
    chamada: 'Para quando a cabeça não desliga.',
    descricao: 'Movimentos lentos e contínuos, no corpo todo. O corpo respira, a mente desacelera e a tensão vai embora.',
    duracao: '50 min',
    precoDesde: null,
    figura: 'ondas',
    confirmado: false,
  },
  {
    id: 'terapeutica',
    nome: 'Massagem terapêutica',
    chamada: 'Para a tensão que já virou companhia.',
    descricao: 'Pressão mais firme nos pontos que pesam: costas, pescoço e ombros. Antes, a gente conversa sobre o que você sente.',
    duracao: null,
    precoDesde: null,
    figura: 'pontos',
    confirmado: false,
  },
  {
    id: 'ventosaterapia',
    nome: 'Ventosaterapia',
    chamada: 'Para soltar as costas de outro jeito.',
    descricao: 'Copos que fazem uma sucção suave sobre a pele. Podem deixar marcas redondas por alguns dias, e isso é esperado.',
    duracao: null,
    precoDesde: null,
    figura: 'ventosas',
    confirmado: false,
  },
];

/** Mapa do corpo. O id precisa existir em src/lib/corpo.ts. */
export const zonas = [
  { id: 'pescoco', botao: 'Pescoço', titulo: 'Pescoço duro', causa: 'Cabeça inclinada para o celular ou para a tela por horas.', trabalho: 'Pressão gradual na lateral do pescoço, da base do crânio até o ombro.', servico: 'Massagem terapêutica', mensagem: 'tensão no pescoço' },
  { id: 'ombros', botao: 'Ombros', titulo: 'Ombros perto da orelha', causa: 'Estresse, bolsa pesada, muito tempo digitando.', trabalho: 'Amassamento do trapézio, o músculo que liga o pescoço aos ombros.', servico: 'Massagem terapêutica', mensagem: 'tensão nos ombros' },
  { id: 'costas', botao: 'Costas', titulo: 'Costas travadas', causa: 'Ficar curvado por muito tempo, sentado ou em pé.', trabalho: 'Deslizamentos longos ao lado da coluna e pressão em volta das escápulas.', servico: 'Massagem terapêutica ou ventosas', mensagem: 'dores nas costas' },
  { id: 'lombar', botao: 'Lombar', titulo: 'Lombar cansada', causa: 'Muitas horas sentado ou carregando peso.', trabalho: 'Movimentos firmes e lentos ao lado da coluna, descendo até o quadril.', servico: 'Massagem terapêutica', mensagem: 'dor na lombar' },
  { id: 'cabeca', botao: 'Cabeça e nuca', titulo: 'Peso na cabeça e na nuca', causa: 'Dia cheio, tela demais, dentes apertados sem perceber.', trabalho: 'Toques lentos na base do crânio e no couro cabeludo.', servico: 'Massagem relaxante', mensagem: 'tensão na cabeça e na nuca' },
  { id: 'bracos', botao: 'Braços e mãos', titulo: 'Braços e mãos pesados', causa: 'Digitar, dirigir ou repetir o mesmo movimento no trabalho.', trabalho: 'Deslizamentos do punho até o ombro e pressão suave na palma da mão.', servico: 'Massagem relaxante', mensagem: 'cansaço nos braços e nas mãos' },
  { id: 'pernas', botao: 'Pernas', titulo: 'Pernas cansadas', causa: 'O dia inteiro em pé, treino puxado ou salto.', trabalho: 'Movimentos do pé em direção ao quadril, com calma na panturrilha.', servico: 'Massagem relaxante', mensagem: 'cansaço nas pernas' },
];

export interface Midia {
  tipo: 'foto' | 'video';
  titulo: string;
  /** null = mostra o cartão de EXEMPLO. Vídeo: nome sem .mp4 (precisa do .jpg de capa junto). Foto: nome com extensão. */
  arquivo: string | null;
  /** true = ao clicar, abre a versão sem corte: <arquivo>-inteiro.mp4 */
  inteiro?: boolean;
}

/** A galeria abre no item de número `galeriaInicio` (0 = primeiro). */
export const galeriaInicio = 3;
export const galeria: Midia[] = [
  { tipo: 'foto', titulo: 'Mãos em detalhe, com óleo', arquivo: null },
  { tipo: 'video', titulo: 'Mario se apresentando, 20 segundos', arquivo: null },
  { tipo: 'video', titulo: 'Soltar o corpo, silenciar a mente', arquivo: 'presente-descanso', inteiro: true },
  { tipo: 'video', titulo: 'O verdadeiro luxo é o toque humano', arquivo: 'toque-humano' },
  { tipo: 'video', titulo: 'As outras 167 horas da semana', arquivo: 'ventosas-50-min', inteiro: true },
  { tipo: 'video', titulo: 'Eles vão embora mais leves', arquivo: 'mais-leves', inteiro: true },
  { tipo: 'foto', titulo: 'Mario atendendo, luz da luminária', arquivo: null },
  { tipo: 'video', titulo: 'Um passeio pelo estúdio novo', arquivo: null },
  { tipo: 'foto', titulo: 'Ventosas nas costas, de cima', arquivo: null },
];

export const fotosEspaco: Midia[] = [
  { tipo: 'foto', titulo: 'Fachada do estúdio novo', arquivo: null },
  { tipo: 'foto', titulo: 'Sala de atendimento pronta', arquivo: null },
  { tipo: 'foto', titulo: 'Óleos, toalhas e velas', arquivo: null },
  { tipo: 'foto', titulo: 'Cantinho de espera', arquivo: null },
];

/** Só depoimentos reais e autorizados. Vazio = o site mostra os espaços marcados como EXEMPLO. */
export const depoimentos: { texto: string; nome: string }[] = [];

export const duvidas: { pergunta: string; resposta: string; confirmado: boolean }[] = [
  { pergunta: 'É minha primeira massagem. Como funciona?', resposta: 'Você chega, a gente conversa um pouco sobre como você está e o que espera da sessão. Depois é só relaxar. Se quiser mais ou menos pressão, é só falar.', confirmado: true },
  { pergunta: 'Que roupa eu uso?', resposta: 'Venha com uma roupa confortável. Antes de começar, combinamos o que te deixa à vontade.', confirmado: false },
  { pergunta: 'Preciso falar com meu médico antes?', resposta: 'Se você está grávida, fez cirurgia há pouco tempo, teve trombose, está com febre ou lesão, ou trata algum problema de saúde, fale com seu médico e me avise antes de marcar.', confirmado: true },
  { pergunta: 'E se eu precisar remarcar?', resposta: 'Me avisa pelo WhatsApp assim que souber, e a gente procura outro horário.', confirmado: false },
  { pergunta: 'Como posso pagar?', resposta: 'As formas de pagamento entram aqui.', confirmado: false },
];

export const cuidados = [
  { quando: 'Antes', dicas: ['Coma leve', 'Chegue uns minutinhos antes', 'Me conte se algo dói'] },
  { quando: 'Depois', dicas: ['Beba água', 'Levante sem pressa', 'Guarde um tempo só seu'] },
];
