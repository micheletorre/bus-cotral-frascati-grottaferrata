import type { VercelRequest, VercelResponse } from '@vercel/node';
import { fetchLiveBuses, parseRouteParams } from './_lib/cotral.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { from, to } = parseRouteParams(req.query.from, req.query.to);

  try {
    const payload = await fetchLiveBuses(from, to);
    res.setHeader('Cache-Control', 's-maxage=25, stale-while-revalidate=45');
    return res.status(200).json(payload);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Upstream Cotral error';
    return res.status(502).json({
      error: 'LIVE_UNAVAILABLE',
      message,
    });
  }
}
