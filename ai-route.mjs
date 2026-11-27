/**
 * Zenitrax Booth — the one implementation of the optional AI makeover.
 *
 * Every runtime is a thin adapter around this file:
 *   worker.js         Cloudflare Worker (Sites deploy)
 *   server.mjs        local dev server
 *   api/*.js          Vercel functions
 *
 * The contract, model, prompts and error shapes live here so the three can
 * never disagree about what the AI button does.
 */
import { STYLE_PROMPTS } from './style-prompts.mjs';

export const MAX_BODY = 12 * 1024 * 1024;
export const DEFAULT_BASE_URL = 'https://api.openai.com/v1';
export const DEFAULT_MODEL = 'gpt-image-1.5';

const NO_KEY_MESSAGE =
  'Set OPENAI_API_KEY (an image-capable one) in the environment — a .env file locally, or the project variables when deployed — to enable the AI makeover.';

export function apiKey(env) {
  return (env && (env.OPENAI_API_KEY || env.FREEBUFF_API_KEY)) || '';
}

export function isAiConfigured(env) {
  return Boolean(apiKey(env));
}

export function healthPayload(env) {
  return { ok: true, ai: isAiConfigured(env) };
}

function fail(status, error, message, extra) {
  const payload = { error };
  if (message) payload.message = message;
  if (extra) Object.assign(payload, extra);
  return { status, payload };
}

function base64ToBytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function bytesToDataUrl(url, contentType) {
  const remote = await fetch(url);
  if (!remote.ok) return null;
  const bytes = new Uint8Array(await remote.arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return `data:${contentType || remote.headers.get('content-type') || 'image/png'};base64,${btoa(binary)}`;
}

/**
 * Handles one frame: POST /api/ai-christmas { image: dataURL, style } -> { image }.
 * Takes the raw request text so each runtime decides how to read it.
 * Returns { status, payload } — callers just serialise it.
 */
export async function runAiEdit(text, env) {
  const key = apiKey(env);
  if (!key) return fail(501, 'missing_key', NO_KEY_MESSAGE);

  if (typeof text !== 'string' || text.length > MAX_BODY) return fail(413, 'too_large');

  let body;
  try {
    body = JSON.parse(text || '{}');
  } catch (err) {
    return fail(400, 'bad_json');
  }

  const match = /^data:(image\/(?:png|jpeg|jpg|webp));base64,(.+)$/i.exec(String(body.image || ''));
  if (!match) return fail(400, 'bad_image', 'Expected a base64 PNG or JPEG data URL.');

  const prompt = STYLE_PROMPTS[String(body.style || 'cozy')] || STYLE_PROMPTS.cozy;
  const model = (env && env.AI_IMAGE_MODEL) || DEFAULT_MODEL;
  const base = ((env && env.AI_BASE_URL) || DEFAULT_BASE_URL).replace(/\/+$/, '');

  const form = new FormData();
  form.append('model', model);
  form.append('prompt', prompt);
  form.append('size', '1024x1024');
  form.append('n', '1');
  // GPT image models take the source under the array field `image[]` (up to 16).
  // We send exactly one frame per call and rebuild the strip in the page.
  form.append('image[]', new Blob([base64ToBytes(match[2])], { type: match[1] }), 'frame.png');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 120_000);
  let upstream;
  try {
    upstream = await fetch(`${base}/images/edits`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}` },
      body: form,
      signal: controller.signal
    });
  } catch (err) {
    return fail(504, 'upstream_unreachable', String((err && err.message) || err));
  } finally {
    clearTimeout(timer);
  }

  const responseText = await upstream.text();
  const isJson = /json/i.test(upstream.headers.get('content-type') || '');
  let parsed = null;
  if (isJson) {
    try {
      parsed = JSON.parse(responseText);
    } catch (err) {
      parsed = null;
    }
  }

  if (!upstream.ok) {
    const raw = parsed && parsed.error
      ? (typeof parsed.error === 'string' ? parsed.error : parsed.error.message || JSON.stringify(parsed.error))
      : responseText;

    // A plain-text or HTML reply means the base URL is not an image API at all
    // (a host 404 page, a framework error), not a rejected edit: every
    // OpenAI-compatible image API answers errors with JSON.
    if (!isJson) {
      return fail(502, 'endpoint_not_found', `${base} does not serve POST /images/edits. Point AI_BASE_URL at an OpenAI-compatible image API.`, {
        status: upstream.status
      });
    }

    return fail(502, 'upstream_error', String(raw).replace(/\s+/g, ' ').trim().slice(0, 600), {
      status: upstream.status
    });
  }

  if (!parsed) {
    return fail(502, 'bad_upstream_json', responseText.slice(0, 300));
  }

  const item = Array.isArray(parsed.data) ? parsed.data[0] : null;
  let image = null;

  if (item && item.b64_json) {
    image = `data:image/png;base64,${item.b64_json}`;
  } else if (item && item.url) {
    image = await bytesToDataUrl(item.url);
  }

  if (!image) return fail(502, 'no_image', 'The image model returned no image.');

  return { status: 200, payload: { image } };
}
