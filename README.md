# Espaço Bem-Estar

Landing page do Mario, massoterapeuta em Catalão – GO. Feita em [Astro](https://astro.build), sem servidor.

## Rodar

```
npm install
npm run dev
```

`npm run check` confere os tipos e `npm run build` gera a pasta `dist`.

## Editar

Quase tudo muda em um arquivo só: `src/data/site.ts` (contato, endereço, horários, serviços, preços, pacotes, mapa do corpo, galeria, nota do Google, avaliações e dúvidas). O que está com `confirmado: false` aparece como "a confirmar".

**Mudar a galeria**

- Vídeo: coloque em `public/videos/` três arquivos com o mesmo nome: `nome.mp4` (4:5, sem som), `nome.jpg` (capa) e `nome-inteiro.mp4` (abre no clique). Depois, ponha `'nome'` em `galeria`.
- Foto: coloque em `public/fotos/` e ponha o nome com a extensão.

**Link dos valores:** `https://rogelio-fraga-dev.github.io/massoterapeuta/#valores`

**Publicar de verdade:** preencha o que falta, troque `rascunho` para `false` e a `url` para o endereço final. Isso tira os avisos e libera o site para o Google.

## Publicação

- **Prévia:** cada push na `main` confere, monta e publica o site em https://rogelio-fraga-dev.github.io/massoterapeuta/ por `.github/workflows/previa.yml`.
- **Site final:** Vercel. O plano gratuito deles é só para uso não comercial.

## Pastas

- `docs/`: briefing e perguntas para o Mario
- `midia-original/`: arquivos recebidos, sem edição. `nao-publicar/` e `recebido-*/` ficam fora do git, porque o repositório é público.
