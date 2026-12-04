import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const gameDirectory = fileURLToPath(new URL('./game', import.meta.url));
const portFlag = process.argv.indexOf('--port');
const port = portFlag < 0 ? 8080 : Number(process.argv[portFlag + 1]);
const mime = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
]);

createServer(async (request, response) => {
  let path;
  try {
    path = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('Invalid URL');
    return;
  }
  const filename = resolve(gameDirectory, `.${path.endsWith('/') ? path + 'index.html' : path}`);
  if (!filename.startsWith(gameDirectory + sep)) {
    response.writeHead(403).end('Outside the game directory');
    return;
  }
  try {
    const body = await readFile(filename);
    response.writeHead(200, {
      'Content-Type': mime.get(extname(filename)) ?? 'application/octet-stream',
      'Content-Length': body.length,
      'Cache-Control': 'no-store',
    });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response.writeHead(404).end('File unavailable');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Play Linkletter at http://localhost:${port}`);
});
