#!/usr/bin/env node
/**
 * Zenitrax Booth — local server.
 *
 * Serves the static site and exposes the two API routes:
 *   GET  /api/health
 *   POST /api/ai-christmas  { image: dataURL, style: key } -> { image: dataURL }
 *
 * No dependencies. The AI work is in ai-route.mjs, shared with the Worker and
 * the Vercel functions; the key lives here, never in the browser.
 */

import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MAX_BODY, healthPayload, isAiConfigured, runAiEdit } from './ai-route.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(ROOT, 'public');
const requestedPort = Number(process.env.PORT);
const PORT = Number.isInteger(requestedPort) && requestedPort > 0 && requestedPort < 65536 ? requestedPort : 8787;
const HOST = '127.0.0.1';

await loadDotEnv();

async function loadDotEnv() {
  try {
    const raw = await readFile(path.join(ROOT, '.env'), 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      if (!line || /^\s*#/.test(line)) continue;
      const match = /^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/.exec(line);
      if (!match) continue;
      let value = match[2];
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (process.env[match[1]] === undefined) process.env[match[1]] = value;
    }
  } catch {
    /* no .env is a normal state */
  }
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};


function json(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readText(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(new Error('too_large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function handleAi(req, res) {
  let text;
  try {
    text = await readText(req);
  } catch (err) {
    json(res, err.message === 'too_large' ? 413 : 400, { error: err.message });
    return;
  }
  const { status, payload } = await runAiEdit(text, process.env);
  json(res, status, payload);
}

async function serveStatic(req, res) {
  const url = new URL(req.url, 'http://localhost');
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }

  if (pathname === '/' || pathname === '') pathname = '/index.html';
  else if (pathname === '/booth' || pathname === '/booth/') pathname = '/booth.html';

  if (pathname.split('/').some((part) => part.startsWith('.'))) {
    res.writeHead(403).end('Forbidden');
    return;
  }

  const filePath = path.resolve(PUBLIC, `.${pathname}`);
  if (filePath !== PUBLIC && !filePath.startsWith(PUBLIC + path.sep)) {
    res.writeHead(403).end('Forbidden');
    return;
  }

  try {
    const info = await stat(filePath);
    if (!info.isFile()) throw new Error('not a file');
    const body = await readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': body.length,
      // Html and code revalidate on every load so a local edit shows up on
      // reload; only the images are worth caching.
      'Cache-Control': ['.html', '.js', '.mjs', '.css'].includes(ext) ? 'no-cache' : 'public, max-age=3600'
    });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
  }
}

const server = http.createServer(async (req, res) => {
  const pathname = (req.url || '/').split('?')[0];

  if (pathname === '/api/health') {
    json(res, 200, healthPayload(process.env));
    return;
  }

  if (pathname === '/api/ai-christmas') {
    if (req.method !== 'POST') {
      json(res, 405, { error: 'method_not_allowed' });
      return;
    }
    try {
      await handleAi(req, res);
    } catch (err) {
      json(res, 500, { error: 'server_error', message: String(err && err.message || err) });
    }
    return;
  }

  if (pathname.startsWith('/api/')) {
    json(res, 404, { error: 'not_found' });
    return;
  }

  await serveStatic(req, res);
});

server.listen(PORT, HOST, () => {
  const ai = isAiConfigured(process.env);
  console.log(`Zenitrax Booth running at http://${HOST}:${PORT}`);
  console.log(`AI makeover: ${ai ? 'enabled' : 'disabled (add OPENAI_API_KEY to .env)'}`);
});
