// ÚNICO arquivo a editar para mudar conteúdo.
// Fotos e vídeos: coloque o arquivo em public/fotos ou public/videos e use o nome dele aqui.

export const site = {
  /** true = o site abre pelo link, mas não aparece nas buscas. Mude para false ao publicar de verdade. */
  foraDoGoogle: true,
  /** Endereço do site, com barra no fim. Hoje é o da demo; troque quando houver domínio próprio. */
  url: 'https://rogelio-fraga-dev.github.io/massoterapeuta/',

  nome: 'Espaço Bem-Estar',
  cidade: 'Catalão – GO',
  whatsapp: '5564999654547',
  whatsappVisivel: '(64) 99965-4547',
  instagram: { mario: 'omarioterapeuta', espaco: 'bemestar_espaco_' },

  endereco: ['Rua Arseno Marinho Vieira, R. Santa Teresinha, 175', 'Catalão – GO, 75709-410'],
  /** O que o Google Maps procura para marcar o lugar. */
  mapa: 'Espaço Bem Estar - Massagem, R. Santa Teresinha, 175, Catalão - GO, 75709-410',
  horarios: ['Segunda a sexta, das 8h às 18h', 'Sábado, das 8h às 13h'],

  formacao: 'Massoterapeuta, também cursando Fisioterapia',
  trilha: 'audio/trilha.mp3',
};

/** Nota do perfil no Google. Atualize de vez em quando. */
export const google = { nota: '5,0', link: 'https://share.google/nImfTDwpK5VleJyVI' };

export type Figura = 'ondas' | 'pontos' | 'ventosas' | 'alongar';

export interface Servico {
  id: string;
  nome: string;
  chamada: string;
  descricao: string;
  duracao: string;
  /** Só o número, em reais. */
  preco: string;
  figura: Figura;
}

export const servicos: Servico[] = [
  {
    id: 'relaxante',
    nome: 'Massagem relaxante',
    chamada: 'Para quando a cabeça não desliga.',
    descricao: 'Movimentos lentos e contínuos, no corpo todo. O corpo respira e a mente desacelera.',
    duracao: '50 min',
    preco: '100',
    figura: 'ondas',
  },
  {
    id: 'terapeutica',
    nome: 'Massagem terapêutica',
    chamada: 'Para a tensão que já virou companhia.',
    descricao: 'Pressão mais firme onde pesa: pescoço, trapézio e lombar. Antes, a gente conversa sobre o que você sente.',
    duracao: '50 min',
    preco: '100',
    figura: 'pontos',
  },
  {
    id: 'ventosaterapia',
    nome: 'Ventosaterapia',
    chamada: 'Para soltar as costas de outro jeito.',
    descricao: 'Copos que fazem uma sucção suave sobre a pele. Podem deixar marcas redondas por alguns dias, e isso é esperado.',
    duracao: '50 min',
    preco: '100',
    figura: 'ventosas',
  },
  {
    id: 'thai',
    nome: 'Thai massagem',
    chamada: 'Para o corpo que pede espaço.',
    descricao: 'Pressão e alongamentos guiados, no ritmo da sua respiração. Relaxa e alonga ao mesmo tempo.',
    duracao: '50 min',
    preco: '130',
    figura: 'alongar',
  },
];

/** Seção "Por que fazer massagem?": como a pessoa chega e o que leva de cada uma. Fale de sensação, nunca de cura. */
export const motivos = [
  { nome: 'Relaxante', chega: 'Cabeça cheia, corpo no automático e o dia que não acaba nunca.', leva: 'Uma pausa de verdade. Respiração mais funda e corpo leve.' },
  { nome: 'Terapêutica', chega: 'Pescoço duro, ombros lá em cima e lombar reclamando.', leva: 'Cuidado no lugar certo, na sua pressão, e mais folga para se mexer.' },
  { nome: 'Ventosaterapia', chega: 'Costas travadas de tanto sentar, dirigir ou carregar peso.', leva: 'Costas mais soltas, com um toque diferente do das mãos.' },
  { nome: 'Thai', chega: 'Corpo encurtado, com vontade de se espreguiçar inteiro.', leva: 'Alongamento guiado do começo ao fim, sem você fazer força.' },
];

/** O que vale para qualquer sessão. */
export const entrega = [
  { titulo: 'Eu te escuto antes', texto: 'Você conta o que está sentindo e eu monto a sessão em cima disso.' },
  { titulo: '50 minutos só seus', texto: 'Sem celular, sem pressa e sem ninguém te chamando.' },
  { titulo: 'A sala te esperando', texto: 'Maca arrumada, luz baixa e óleo essencial antes de você chegar.' },
];

/** Seção do ritmo: `dias` são os dias do mês (0 a 28) com sessão. O preço vem de `pacotes`. */
export const ritmos = [
  { botao: 'Uma vez', dias: [2], sessoes: 1, titulo: 'Alivia, e a rotina volta', texto: 'O corpo solta na sessão. Depois, a cadeira, o volante e o celular vão apertando de novo.' },
  { botao: '2 por mês', dias: [2, 16], sessoes: 2, titulo: 'Um respiro a cada 15 dias', texto: 'Você solta antes de juntar demais. Bom para quem quer se manter bem.' },
  { botao: '1 por semana', dias: [2, 9, 16, 23], sessoes: 4, titulo: 'Menos tempo para acumular', texto: 'Uma sessão continua a outra. Bom para fases de muito trabalho, treino ou estresse.' },
];

/** Valem para relaxante, terapêutica e ventosaterapia. */
export const pacotes = [
  { sessoes: 1, total: 100, cada: 100 },
  { sessoes: 2, total: 180, cada: 90 },
  { sessoes: 4, total: 320, cada: 80 },
];

export const outrasSessoes = [
  { nome: 'Thai massagem', detalhe: '50 min', preco: '130' },
  { nome: 'Thai massagem + liberação muscular', detalhe: '60 min', preco: '140' },
  { nome: 'Liberação miofascial', detalhe: '50 min, por área do corpo', preco: '130' },
];

export const combinados = [
  { titulo: 'Pagamento', texto: 'Pix, débito ou crédito.' },
  { titulo: 'Desmarcar', texto: 'Me avise com 24 horas de antecedência.' },
  { titulo: 'Na sua casa', texto: 'Também atendo. O valor a gente combina pelo WhatsApp.' },
  { titulo: 'Bamboterapia e reflexologia podal', texto: 'Também faço. É só perguntar.' },
];

/** Mapa do corpo. O id precisa existir em src/lib/corpo.ts. A ordem segue o que mais procuram. */
export const zonas = [
  { id: 'pescoco', botao: 'Pescoço e cervical', titulo: 'Pescoço duro', causa: 'Cabeça inclinada para o celular ou para a tela por horas.', trabalho: 'Pressão gradual na lateral do pescoço, da base do crânio até o ombro.', servico: 'Massagem terapêutica', mensagem: 'tensão no pescoço e na cervical' },
  { id: 'ombros', botao: 'Trapézio', titulo: 'Ombros perto da orelha', causa: 'Estresse, bolsa pesada, muito tempo digitando.', trabalho: 'Amassamento do trapézio, o músculo que liga o pescoço aos ombros.', servico: 'Massagem terapêutica', mensagem: 'tensão no trapézio e nos ombros' },
  { id: 'lombar', botao: 'Lombar', titulo: 'Lombar cansada', causa: 'Muitas horas sentado ou carregando peso.', trabalho: 'Movimentos firmes e lentos ao lado da coluna, descendo até o quadril.', servico: 'Massagem terapêutica', mensagem: 'dor na lombar' },
  { id: 'costas', botao: 'Costas', titulo: 'Costas travadas', causa: 'Ficar curvado por muito tempo, sentado ou em pé.', trabalho: 'Deslizamentos longos ao lado da coluna e pressão em volta das escápulas.', servico: 'Massagem terapêutica ou ventosas', mensagem: 'dores nas costas' },
  { id: 'cabeca', botao: 'Cabeça e nuca', titulo: 'Peso na cabeça e na nuca', causa: 'Dia cheio, tela demais, dentes apertados sem perceber.', trabalho: 'Toques lentos na base do crânio e no couro cabeludo.', servico: 'Massagem relaxante', mensagem: 'tensão na cabeça e na nuca' },
  { id: 'bracos', botao: 'Braços e mãos', titulo: 'Braços e mãos pesados', causa: 'Digitar, dirigir ou repetir o mesmo movimento no trabalho.', trabalho: 'Deslizamentos do punho até o ombro e pressão suave na palma da mão.', servico: 'Massagem relaxante', mensagem: 'cansaço nos braços e nas mãos' },
  { id: 'pernas', botao: 'Pernas', titulo: 'Pernas cansadas', causa: 'O dia inteiro em pé, treino puxado ou salto.', trabalho: 'Movimentos do pé em direção ao quadril, com calma na panturrilha.', servico: 'Massagem relaxante', mensagem: 'cansaço nas pernas' },
];

export interface Midia {
  tipo: 'foto' | 'video';
  titulo: string;
  /** Foto: nome com extensão. Vídeo: nome sem .mp4 (precisa também do .jpg de capa e do <nome>-inteiro.mp4, que abre no clique). */
  arquivo: string;
}

/** A galeria abre no item de número `galeriaInicio` (0 = primeiro). */
export const galeriaInicio = 3;
export const galeria: Midia[] = [
  { tipo: 'video', titulo: 'Ventosas, vistas de cima', arquivo: 'ventosas-de-cima' },
  { tipo: 'video', titulo: 'Os pés também cansam', arquivo: 'pes' },
  { tipo: 'video', titulo: 'Costas, com calma', arquivo: 'costas' },
  { tipo: 'video', titulo: 'Pode chegar, a sala está pronta', arquivo: 'mario-te-recebe' },
  { tipo: 'video', titulo: 'Pescoço e cervical, sem pressa', arquivo: 'pescoco' },
  { tipo: 'video', titulo: 'Pressão com o antebraço', arquivo: 'antebraco' },
  { tipo: 'video', titulo: 'Ventosas nas costas, mãos na nuca', arquivo: 'ventosas-e-nuca' },
  { tipo: 'video', titulo: 'Thai: o tecido ajuda a alongar', arquivo: 'thai-tecido' },
  { tipo: 'video', titulo: 'O peso do corpo no lugar da força', arquivo: 'peso-do-corpo' },
];

/** Trechos de avaliações públicas do Google, sem mudar as palavras. */
export const depoimentos = [
  { texto: 'A massagem foi maravilhosa, o Mario foi muito educado, simpático e atencioso durante todo o atendimento…', nome: 'Thamires', quando: 'julho de 2026' },
  { texto: 'O Mário é um excelente massoterapeuta, o ambiente bem agradável, recomendo muito. Relaxa e renova o corpo e a mente.', nome: 'Cliente no Google', quando: 'outubro de 2025' },
  { texto: 'O atendimento do Mario foi excelente. A sessão de massagem relaxante foi muito boa!', nome: 'Lucas', quando: 'setembro de 2025' },
  { texto: 'Excelente profissional e profundo conhecedor das técnicas.', nome: 'Marcelo', quando: 'julho de 2026' },
];

export const duvidas: { pergunta: string; resposta: string }[] = [
  { pergunta: 'Quanto custa?', resposta: 'Relaxante, terapêutica e ventosaterapia: R$ 100, com 50 minutos. Thai massagem: R$ 130. Levando 2 ou 4 sessões, cada uma sai mais em conta.' },
  { pergunta: 'Que roupa eu uso?', resposta: 'Venha com uma roupa confortável. Antes de começar, combinamos o que te deixa à vontade.' },
  { pergunta: 'Onde fica?', resposta: 'Rua Arseno Marinho Vieira, R. Santa Teresinha, 175, em Catalão. No fim da página tem o mapa e o botão de rota.' },
  { pergunta: 'É minha primeira massagem. Como funciona?', resposta: 'Você chega e a gente conversa, para eu entender do que você precisa. Depois é só relaxar. Se quiser mais ou menos pressão, é só falar.' },
  { pergunta: 'Você atende em casa?', resposta: 'Atendo, sim. O valor muda, então me chama no WhatsApp e a gente combina.' },
  { pergunta: 'Como posso pagar?', resposta: 'Pix, débito ou crédito.' },
  { pergunta: 'E se eu precisar desmarcar?', resposta: 'Me avisa com pelo menos 24 horas de antecedência, e a gente procura outro horário.' },
  { pergunta: 'Preciso falar com meu médico antes?', resposta: 'Se você está grávida, fez cirurgia há pouco tempo, teve trombose, está com febre ou lesão, ou trata algum problema de saúde, fale com seu médico e me avise antes de marcar.' },
];

export const cuidados = [
  { quando: 'Antes', dicas: ['Coma leve', 'Chegue uns minutinhos antes', 'Me conte se algo dói'] },
  { quando: 'Depois', dicas: ['Beba água', 'Levante sem pressa', 'Guarde um tempo só seu'] },
];
