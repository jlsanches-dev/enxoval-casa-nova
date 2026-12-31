// Recalcula o hash do script na CSP do index.html. Rodar depois de qualquer mudança no JavaScript:
//   node atualiza-csp.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const arq = new URL('index.html', import.meta.url);
const html = readFileSync(arq, 'utf8').replace(/\r\n/g, '\n');
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const hash = createHash('sha256').update(js).digest('base64');
const novo = html.replace(/script-src 'sha256-[^']*'/, () => `script-src 'sha256-${hash}'`);
writeFileSync(arq, novo);
console.log('CSP com o hash', hash);
