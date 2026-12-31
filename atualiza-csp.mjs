// Recalcula o hash do script na CSP do index.html. Rodar depois de qualquer mudança no JavaScript:
//   node atualiza-csp.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const arq = process.argv[2]?.endsWith('.html') ? process.argv[2] : new URL('index.html', import.meta.url);
const html = readFileSync(arq, 'utf8').replace(/\r\n/g, '\n');
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const hash = createHash('sha256').update(js).digest('base64');
// com o login ligado, libera também o endereço do Supabase
const sb = js.match(/const SB=\{url:'([^']*)'/)[1];
if (sb && !/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(sb) && !process.argv.includes('--teste')) throw Error('Endereço do Supabase inválido: ' + sb);
const chave = js.match(/const SB=\{url:'[^']*',key:'([^']*)'/)[1];
if (chave && !chave.startsWith('sb_publishable_')) throw Error('Esta chave não pode ir para o site. Use só a sb_publishable_.');
const novo = html.replace(/script-src 'sha256-[^']*'(?:; connect-src [^;"]*)?/, () => `script-src 'sha256-${hash}'${sb ? '; connect-src ' + sb : ''}`);
writeFileSync(arq, novo);
console.log('CSP com o hash', hash);
