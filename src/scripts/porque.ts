import { escolha } from '../lib/escolha';

const secao = document.querySelector('[data-porque]');
if (secao) escolha(secao, { passo: 4500 });
