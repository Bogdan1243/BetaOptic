/**
 * Vercel Serverless Function: /api/voucher (Deactivated)
 *
 * The previous promotional campaign has ended.
 */
export default async function handler(req, res) {
  const allowedOrigins = ['https://betaoptic.ro', 'https://www.betaoptic.ro'];
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else {
    res.setHeader('Access-Control-Allow-Origin', 'https://betaoptic.ro');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  return res.status(410).json({
    ok: false,
    status: 'inactive',
    message: 'Nu există campanii active în acest moment.',
  });
}
