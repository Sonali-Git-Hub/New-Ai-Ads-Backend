import express from 'express';
import { Storage } from '@google-cloud/storage';
import { assertSafeProxyTarget } from '../utils/ssrfGuard.js';

const router = express.Router();
const storage = new Storage({
  projectId: process.env.GCP_PROJECT_ID,
});

/**
 * Proxy media from GCS to bypass client-side CORS/Auth issues when using ADC locally.
 * Usage: GET /api/media/proxy?url=https://storage.googleapis.com/bucket-name/folder/file.png
 */
router.get('/proxy', async (req, res) => {
  let { url } = req.query;

  if (!url) {
    return res.status(400).send('Missing URL parameter');
  }

  // Guard: Detect double-proxied URLs (e.g. the url param is itself a /api/media/proxy?url=... URL)
  // This happens when the frontend wraps an already-proxied URL in another proxy call.
  // Unwrap the inner URL so we proxy the real resource, not ourselves.
  try {
    const parsed = new URL(url);
    if (parsed.pathname.endsWith('/proxy') && parsed.searchParams.has('url')) {
      const innerUrl = parsed.searchParams.get('url');
      console.warn(`[Media Proxy] Double-proxy detected â€” unwrapping inner URL: ${innerUrl}`);
      url = innerUrl;
    }
  } catch (_) {
    // url is not a valid absolute URL â€” leave it as-is and let the handler below deal with it
  }

  // SSRF Protection: validate the target URL before making any outbound request
  try {
    await assertSafeProxyTarget(url);
  } catch (ssrfErr) {
    console.warn(`[Media Proxy] SSRF protection blocked request: ${ssrfErr.message} | URL: ${url}`);
    return res.status(403).send(`Forbidden: ${ssrfErr.message}`);
  }

  try {
    // 1. If it's a GCS URL, use the Storage SDK for authenticated/optimized access
    if (url.includes('storage.googleapis.com')) {
      try {
        const rawParts = url.split('storage.googleapis.com/')[1];

        // Safety guard: malformed or missing GCS path
        if (!rawParts) {
          return res.status(400).send('Invalid GCS URL — missing bucket/object path');
        }

        const bucketInUrl = rawParts.split('/')[0];
        let fileName = rawParts.split('/').slice(1).join('/');

        // Strip any query parameters strictly from the filename to accurately locate the object in GCS
        fileName = fileName.split('?')[0];

        const bucket = storage.bucket(bucketInUrl);
        const file = bucket.file(fileName);

        const [exists] = await file.exists();
        if (!exists) {
          return res.status(404).send('File not found in GCS');
        }

        const [metadata] = await file.getMetadata();
        res.setHeader('Content-Type', metadata.contentType || 'application/octet-stream');
        res.setHeader('Content-Length', metadata.size);
        res.setHeader('Cache-Control', 'public, max-age=31536000');
        res.setHeader('Access-Control-Allow-Origin', '*');

        file.createReadStream().pipe(res);
        return;
      } catch (gcsErr) {
        console.warn(
          `[Media Proxy] GCS SDK query failed (${gcsErr.message}) — falling back to axios proxy...`
        );
      }
    }

    // 2. Generic HTTP proxy (for external URLs or GCS SDK fallbacks)
    const axios = (await import('axios')).default;
    const response = await axios.get(url, { responseType: 'stream', timeout: 8000 });

    res.setHeader('Content-Type', response.headers['content-type'] || 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=31536000');
    res.setHeader('Access-Control-Allow-Origin', '*');

    response.data.pipe(res);
  } catch (error) {
    console.error('[Media Proxy] Error proxying file:', error.message);
    if (!res.headersSent) {
      res.status(500).send('Failed to proxy media');
    }
  }
});

export default router;
