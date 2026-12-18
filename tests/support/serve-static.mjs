import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(fileURLToPath(new URL('../..', import.meta.url)));
const publicFiles = new Set([
  '/index.html', '/destinos.html', '/styles.css', '/milhas.css', '/catalog.js',
  '/script.js', '/contato-whatsapp.js',
  '/proposta/proposta.html', '/proposta/proposta.css', '/proposta/proposta.js'
]);
const mediaTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
};

function publicPath(pathname) {
  return publicFiles.has(pathname)
    || /^\/roteiros\/[\w-]+\.(?:html|js|css)$/.test(pathname)
    || /^\/assets\/(?:[\w-]+\/)*[\w-]+\.(?:jpe?g|png|svg|webp)$/i.test(pathname);
}

const server = createServer(async (request, response) => {
  try {
    const requested = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const pathname = requested === '/' ? '/index.html' : requested;
    if (!publicPath(pathname)) {
      response.writeHead(404).end();
      return;
    }

    const path = await realpath(resolve(root, `.${pathname}`));
    const file = await stat(path);
    if (!path.startsWith(root + sep) || !file.isFile()) {
      response.writeHead(404).end();
      return;
    }

    response.writeHead(200, {
      'Content-Type': mediaTypes[extname(pathname).toLowerCase()],
      'Content-Length': file.size
    });
    if (request.method === 'HEAD') {
      response.end();
      return;
    }
    createReadStream(path).on('error', error => response.destroy(error)).pipe(response);
  } catch (error) {
    if (error.code === 'ENOENT' || error instanceof URIError) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(500).end();
    console.error(error);
  }
});

server.listen(4173, '127.0.0.1');
