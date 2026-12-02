import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fetchRideTimeline } from './_lib/cotral.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const id = typeof req.query.id === 'string' ? req.query.id.trim() : '';
  const isLive = req.query.isLive !== 'false';

  if (!id || !/^\d+$/.test(id)) {
    return res.status(400).json({ error: 'INVALID_RIDE_ID' });
  }

  try {
    const payload = await fetchRideTimeline(id, isLive);
    res.setHeader('Cache-Control', 's-maxage=15, stale-while-revalidate=30');
    return res.status(200).json(payload);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Upstream Cotral ride error';
    return res.status(502).json({
      error: 'RIDE_UNAVAILABLE',
      message,
    });
  }
}
