import { defineConfig } from 'astro/config';

// Saída estática. BASE_PATH só é usado na prévia do GitHub Pages (/massoterapeuta/);
// no Cloudflare e no domínio próprio o site fica na raiz.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
});
