import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const base = fileURLToPath(new URL('../dist/', import.meta.url));
const tipi = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const porta = Number(process.env.PORT || 4173);
createServer(async (q, r) => {
  const via = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  try {
    const f = join(base, via.endsWith('/') ? `${via}index.html` : via);
    const corpo = await readFile(f);
    r.writeHead(200, { 'Content-Type': `${tipi[extname(f)] || 'application/octet-stream'}; charset=utf-8` }).end(corpo);
  } catch { r.writeHead(404).end('Non trovato'); }
}).listen(porta, '127.0.0.1', () => console.log(`http://localhost:${porta}`));
