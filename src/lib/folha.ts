/** Desenha uma folha de palmeira (inspirada no mural do estúdio) como um único path SVG. */
export function folhaDePalmeira(pares = 15, comprimento = 400, queda = 90) {
  const n = (v: number) => Math.round(v * 10) / 10;
  const ponto = (t: number) => [comprimento * t, queda * t * t] as const;
  let d = '';
  for (let i = 1; i <= pares; i++) {
    const t = 0.1 + (0.9 * i) / pares;
    const [x, y] = ponto(t);
    const tam = comprimento * 0.36 * Math.sin(Math.PI * (0.18 + 0.74 * t)) + 14;
    const eixo = Math.atan2(2 * queda * t, comprimento);
    for (const lado of [-1, 1]) {
      const a = eixo + lado * (1.02 - 0.55 * t);
      const px = x + Math.cos(a) * tam;
      const py = y + Math.sin(a) * tam + tam * 0.14;
      const larg = 5 + tam * 0.045;
      const mx = (x + px) / 2;
      const my = (y + py) / 2;
      const nx = -Math.sin(a) * larg;
      const ny = Math.cos(a) * larg;
      d += `M${n(x)} ${n(y)}Q${n(mx + nx)} ${n(my + ny)} ${n(px)} ${n(py)}Q${n(mx - nx)} ${n(my - ny)} ${n(x)} ${n(y)}Z`;
    }
  }
  const [fx, fy] = ponto(1);
  return `${d}M0 -3Q${n(fx / 2)} -2 ${n(fx)} ${n(fy)}Q${n(fx / 2)} 4 0 3Z`;
}
