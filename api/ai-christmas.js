import { runAiEdit } from '../ai-route.mjs';

// Vercel parses JSON bodies for us when the content type says so; fall back to
// the raw stream when it did not (or when the body limit kicked in).
async function readText(req) {
  if (req.body !== undefined && req.body !== null) {
    return typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

// POST /api/ai-christmas { image: dataURL, style } -> { image }
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }

  try {
    const { status, payload } = await runAiEdit(await readText(req), process.env);
    res.status(status).json(payload);
  } catch (err) {
    res.status(500).json({ error: 'server_error', message: String((err && err.message) || err) });
  }
}
