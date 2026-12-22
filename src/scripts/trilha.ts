// Música ambiente, bem baixinha. Tenta tocar assim que a página abre. Quando o navegador
// bloqueia (é o normal em primeira visita), começa no primeiro toque, clique ou tecla.
const audio = document.querySelector<HTMLAudioElement>('[data-audio]');
const botoes = document.querySelectorAll<HTMLButtonElement>('[data-trilha]');
const texto = document.querySelector('[data-trilha-texto]');
const VOLUME = 0.45;
const CHAVE = 'trilha-pausada';
let ligada = false;
let quadro = 0;

const lembrar = (pausada: boolean) => { try { localStorage.setItem(CHAVE, pausada ? '1' : '0'); } catch { /* navegação privada */ } };
const foiPausada = () => { try { return localStorage.getItem(CHAVE) === '1'; } catch { return false; } };

function mostrar() {
  botoes.forEach((b) => {
    b.setAttribute('aria-pressed', String(ligada));
    if (!b.contains(texto)) b.setAttribute('aria-label', ligada ? 'Pausar a música' : 'Ouvir com música');
  });
  if (texto) texto.textContent = ligada ? 'Pausar a música' : 'Ouvir com música';
}

/** Muda o volume aos poucos. No iPhone o volume é fixo, por isso o arquivo já é baixo. */
function volume(alvo: number, ms: number, fim?: () => void) {
  if (!audio) return;
  cancelAnimationFrame(quadro);
  const de = audio.volume;
  const t0 = performance.now();
  const passo = (t: number) => {
    const p = Math.min(1, Math.max(0, (t - t0) / ms));
    audio.volume = de + (alvo - de) * p;
    if (p < 1) quadro = requestAnimationFrame(passo);
    else fim?.();
  };
  quadro = requestAnimationFrame(passo);
}

async function ligar() {
  if (!audio || ligada) return ligada;
  if (audio.paused) audio.volume = 0;
  try {
    await audio.play();
  } catch {
    return false;
  }
  ligada = true;
  esquecerToque();
  mostrar();
  volume(VOLUME, 3000);
  return true;
}

function desligar() {
  ligada = false;
  mostrar();
  volume(0, 600, () => audio?.pause());
}

const gestos = ['pointerup', 'keydown', 'touchend'] as const;
function noPrimeiroToque(e: Event) {
  // O botão de música cuida de si mesmo, e links externos já estão tirando a pessoa da página
  if ((e.target as Element | null)?.closest?.('[data-trilha], a[target="_blank"]')) return;
  void ligar();
}
function esquecerToque() {
  gestos.forEach((g) => removeEventListener(g, noPrimeiroToque));
}

botoes.forEach((b) =>
  b.addEventListener('click', () => {
    esquecerToque();
    lembrar(ligada);
    if (ligada) desligar();
    else void ligar();
  }),
);

if (audio && !foiPausada()) {
  gestos.forEach((g) => addEventListener(g, noPrimeiroToque));
  void ligar();
}

// Ao ir para o WhatsApp ou trocar de aba, pausa. Ao voltar, retoma se estava ligada.
document.addEventListener('visibilitychange', () => {
  if (!audio || !ligada) return;
  cancelAnimationFrame(quadro);
  if (document.hidden) audio.pause();
  else audio.play().then(() => volume(VOLUME, 1500)).catch(() => { ligada = false; mostrar(); });
});
