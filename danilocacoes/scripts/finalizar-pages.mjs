// Ajustes finais do build para o GitHub Pages (pasta ../docs):
// - 404.html: cópia do index.html, para que links diretos (ex.: /sobre) funcionem
// - .nojekyll: faz o GitHub servir os arquivos como estão, sem processar com Jekyll
import { copyFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const docs = resolve(import.meta.dirname, '../../docs');

copyFileSync(resolve(docs, 'index.html'), resolve(docs, '404.html'));
writeFileSync(resolve(docs, '.nojekyll'), '');

console.log('GitHub Pages: 404.html e .nojekyll criados em', docs);
