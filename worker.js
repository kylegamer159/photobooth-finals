import { runAiEdit, healthPayload } from './ai-route.mjs';

/**
 * Zenitrax Booth — Cloudflare Worker.
 *
 * Serves the static booth through the ASSETS binding and exposes the two API
 * routes the page calls. The AI work itself lives in ai-route.mjs, shared with
 * the local server and the Vercel functions, so this file only translates HTTP.
 */

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/health') {
      return json(healthPayload(env));
    }

    if (pathname === '/api/ai-christmas') {
      if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
      try {
        const { status, payload } = await runAiEdit(await request.text(), env);
        return json(payload, status);
      } catch (err) {
        return json({ error: 'server_error', message: String((err && err.message) || err) }, 500);
      }
    }

    if (pathname.startsWith('/api/')) return json({ error: 'not_found' }, 404);

    // Static assets. The asset server already maps /booth to booth.html, and
    // rewriting it here fights that canonicalisation (it redirects .html back
    // to the extensionless path), so every non-API path goes straight through.
    return env.ASSETS.fetch(request);
  }
};
