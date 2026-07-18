import express from 'express';
import { Storage } from '@google-cloud/storage';
import dns from 'dns/promises';
import net from 'net';

const router = express.Router();
const storage = new Storage({
  projectId: process.env.GCP_PROJECT_ID,
});

/**
 * SSRF Protection: Checks if an IP address belongs to a private, loopback,
 * link-local (cloud metadata), or reserved range that should never be
 * reachable from a public proxy endpoint.
 */
const isPrivateOrReservedIP = ip => {
  // Normalize IPv6-mapped IPv4 addresses (e.g. ::ffff:127.0.0.1)
  const normalized = ip.startsWith('::ffff:') ? ip.slice(7) : ip;

  if (net.isIPv4(normalized)) {
    const parts = normalized.split('.').map(Number);
    const [a, b] = parts;
    return (
      a === 10 || // 10.0.0.0/8
      (a === 172 && b >= 16 && b <= 31) || // 172.16.0.0/12
      (a === 192 && b === 168) || // 192.168.0.0/16
      a === 127 || // 127.0.0.0/8 (loopback)
      (a === 169 && b === 254) || // 169.254.0.0/16 (link-local / cloud metadata)
      a === 0 || // 0.0.0.0/8
      a >= 224 // Multicast & reserved
    );
  }

  if (net.isIPv6(normalized)) {
    const lower = normalized.toLowerCase();
    return (
      lower === '::1' || // IPv6 loopback
      lower.startsWith('fc') || // Unique local
      lower.startsWith('fd') || // Unique local
      lower.startsWith('fe80') // Link-local
    );
  }

  return false; // Fail-open for unknown format â€” caught below anyway
};

/**
 * Validates a URL is safe to proxy (no SSRF risk).
 * Resolves DNS and checks all resolved IPs against blocklists.
 * @throws {Error} if the URL is unsafe
 */
const assertSafeProxyTarget = async urlString => {
  let parsed;
  try {
    parsed = new URL(urlString);
  } catch {
    throw new Error('Invalid URL format');
  }

  const { hostname, protocol } = parsed;

  // Only allow http/https
  if (!['http:', 'https:'].includes(protocol)) {
    throw new Error(`Protocol not allowed: ${protocol}`);
  }

  // Block direct IP specification to private ranges (before DNS resolution)
  if (net.isIP(hostname) && isPrivateOrReservedIP(hostname)) {
    throw new Error(`Direct access to private IP blocked: ${hostname}`);
  }

  // Resolve DNS and check all returned addresses
  let addresses;
  try {
    const result = await dns.lookup(hostname, { all: true });
    addresses = result.map(r => r.address);
  } catch {
    throw new Error(`DNS resolution failed for hostname: ${hostname}`);
  }

  for (const addr of addresses) {
    if (isPrivateOrReservedIP(addr)) {
      console.warn(
        `[Media Proxy] SSRF attempt blocked: ${urlString} resolved to private IP ${addr}`
      );
      throw new Error(`Access to internal network address is not permitted`);
    }
  }
};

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
      const rawParts = url.split('storage.googleapis.com/')[1];

      // Safety guard: malformed or missing GCS path
      if (!rawParts) {
        return res.status(400).send('Invalid GCS URL â€” missing bucket/object path');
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
    }
    // 2. If it's a generic external URL (scraped logo, etc.), use axios to proxy & bypass CORS
    else {
      const axios = (await import('axios')).default;
      const response = await axios.get(url, { responseType: 'stream', timeout: 8000 });

      res.setHeader('Content-Type', response.headers['content-type'] || 'image/png');
      res.setHeader('Cache-Control', 'public, max-age=31536000');
      res.setHeader('Access-Control-Allow-Origin', '*');

      response.data.pipe(res);
    }
  } catch (error) {
    console.error('[Media Proxy] Error proxying file:', error.message);
    if (!res.headersSent) {
      res.status(500).send('Failed to proxy media');
    }
  }
});

export default router;
