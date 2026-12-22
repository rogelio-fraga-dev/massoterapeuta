# Espaço Bem-Estar

Landing page do Mario, massoterapeuta em Catalão – GO. Feita em [Astro](https://astro.build), sem servidor.

## Rodar

```
npm install
npm run dev
```

`npm run check` confere os tipos e `npm run build` gera a pasta `dist`.

## Editar

Quase tudo muda em um arquivo só: `src/data/site.ts` (contato, endereço, horários, serviços, preços, mapa do corpo, galeria, depoimentos e dúvidas). O que está `null` ou `confirmado: false` aparece como "a confirmar".

**Trocar um EXEMPLO por foto ou vídeo real**

- Foto: coloque em `public/fotos/` e ponha o nome no campo `arquivo`, ex.: `'fachada.jpg'`.
- Vídeo: coloque o `.mp4` e a capa `.jpg` com o mesmo nome em `public/videos/` (formato 4:5, sem som) e ponha o nome sem extensão, ex.: `'passeio'`.

**Publicar de verdade:** preencha o que falta, troque `rascunho` para `false` e informe a `url`. Isso tira os avisos e libera o site para o Google.

## Publicação

- **Prévia:** cada push na `main` confere e monta o site por `.github/workflows/previa.yml`. A publicação no GitHub Pages está desligada: exige repositório público ou plano pago (instruções no próprio arquivo).
- **Site final:** Vercel. O plano gratuito deles é só para uso não comercial.

## Pastas

- `docs/`: briefing e perguntas para o Mario
- `midia-original/`: arquivos recebidos, sem edição. `nao-publicar/` fica fora do git.
