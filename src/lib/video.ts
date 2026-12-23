// iPhone em modo Pouca Energia não deixa vídeo começar sozinho: mostra o sinal de tocar e tenta de novo no primeiro toque na tela
const espera = new Set<HTMLVideoElement>();

export function tocar(v: HTMLVideoElement) {
  v.play().then(
    () => { espera.delete(v); v.removeAttribute('data-bloqueado'); },
    (e: DOMException) => { if (e.name === 'NotAllowedError') { espera.add(v); v.setAttribute('data-bloqueado', ''); } },
  );
}
export function parar(v: HTMLVideoElement) {
  espera.delete(v);
  v.pause();
}
for (const toque of ['touchend', 'click']) document.addEventListener(toque, () => espera.forEach(tocar), { passive: true });
