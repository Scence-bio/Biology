// Shows dist/ at http://localhost:5380, the way GitHub Pages does.
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = join(dirname(fileURLToPath(import.meta.url)), 'dist')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
}

createServer((request, response) => {
  let file = join(dist, normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname)))
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  const found = file.startsWith(dist) && existsSync(file)
  if (!found) file = join(dist, '404.html')
  response.writeHead(found ? 200 : 404, { 'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream' })
  createReadStream(file).pipe(response)
}).listen(5380, () => console.log('http://localhost:5380'))
