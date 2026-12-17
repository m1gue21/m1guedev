/**
 * Post-build: inyecta una Content-Security-Policy estricta en cada HTML de dist/.
 *
 * Astro deja algunos scripts en línea; en vez de permitir 'unsafe-inline',
 * se calcula el hash SHA-256 de cada uno y solo esos quedan autorizados.
 * Si cambias un script, basta con volver a compilar: los hashes se regeneran.
 *
 * frame-ancestors no funciona en <meta>; va como cabecera en vercel.json.
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SOURCES = {
  img: ['https://cdn.simpleicons.org'],
};

const DIST = new URL('../dist/', import.meta.url).pathname;
const EXECUTABLE = /^(|module|text\/javascript|application\/javascript)$/i;

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
  );
}

function policy(hashes) {
  const directives = {
    'default-src': ["'self'"],
    'script-src': ["'self'", ...hashes, ...(SOURCES.script ?? [])],
    'style-src': ["'self'", "'unsafe-inline'", ...(SOURCES.style ?? [])],
    'img-src': ["'self'", 'data:', ...(SOURCES.img ?? [])],
    'font-src': ["'self'", 'data:', ...(SOURCES.font ?? [])],
    'connect-src': ["'self'", ...(SOURCES.connect ?? [])],
    'frame-src': SOURCES.frame?.length ? SOURCES.frame : ["'none'"],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'", ...(SOURCES.form ?? [])],
    'upgrade-insecure-requests': [],
  };
  return Object.entries(directives)
    .map(([k, v]) => [k, ...v].join(' '))
    .join('; ');
}

let count = 0;
for (const file of htmlFiles(DIST)) {
  let html = readFileSync(file, 'utf8');
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;
  const hashes = new Set();
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    if (/\bsrc\s*=/.test(attrs)) continue;
    const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) ?? [, ''])[1];
    if (!EXECUTABLE.test(type)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(m[2], 'utf8').digest('base64')}'`);
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy([...hashes])}">`;
  // Va justo después de <meta charset> (que debe quedar en los primeros 1024 bytes)
  html = /<meta charset[^>]*>/i.test(html)
    ? html.replace(/<meta charset[^>]*>/i, (m) => `${m}${meta}`)
    : html.replace(/<head([^>]*)>/i, (h) => `${h}${meta}`);
  writeFileSync(file, html);
  count++;
}
console.log(`[csp] política inyectada en ${count} página(s)`);
