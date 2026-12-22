/** Caminho de um arquivo de public/, funcionando também em subpasta (GitHub Pages). */
export const arquivo = (caminho: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${caminho.replace(/^\//, '')}`;
