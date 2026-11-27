import { healthPayload } from '../ai-route.mjs';

// GET /api/health — tells the page whether an image key is configured, so the
// booth can explain itself before anyone presses the AI button.
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json(healthPayload(process.env));
}
