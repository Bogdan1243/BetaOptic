/**
 * Vercel Serverless Function: HTTP 410 Gone for permanently removed routes (e.g. /dezabonare).
 * Sends X-Robots-Tag: noindex, nofollow so Google drops the URL from its index.
 */
export default function handler(req, res) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

  return res.status(410).send(`<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Pagină eliminată | Beta Optic Timișoara</title>
</head>
<body style="font-family:Arial,sans-serif;background:#FAF8F5;color:#172554;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px;text-align:center;">
  <div>
    <h1 style="margin:0 0 12px;font-size:24px;">Această pagină nu mai este disponibilă</h1>
    <p style="margin:0 0 20px;font-size:15px;">Pagina a fost eliminată permanent.</p>
    <a href="https://betaoptic.ro/" style="display:inline-block;padding:12px 24px;border-radius:9999px;background:#172554;color:#FAF8F5;text-decoration:none;font-weight:bold;font-size:14px;">Înapoi la Beta Optic</a>
  </div>
</body>
</html>`);
}
