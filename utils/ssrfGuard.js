import dns from 'dns/promises';
import net from 'net';

/**
 * Checks if an IP string belongs to a private, loopback, link-local, or metadata range.
 */
export const isPrivateOrReservedIP = ip => {
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);

    return (
      parts[0] === 127 || // 127.0.0.0/8 Loopback
      parts[0] === 10 || // 10.0.0.0/8 Private
      (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) || // 172.16.0.0/12 Private
      (parts[0] === 192 && parts[1] === 168) || // 192.168.0.0/16 Private
      (parts[0] === 169 && parts[1] === 254) || // 169.254.0.0/16 Link-local & AWS Metadata
      parts[0] === 0 || // 0.0.0.0/8 Current network
      parts[0] >= 224 // Multicast / Reserved
    );
  }

  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    return (
      lower === '::1' || // Loopback
      lower === '::' || // Unspecified
      lower.startsWith('fc') ||
      lower.startsWith('fd') || // Unique Local
      lower.startsWith('fe80') // Link-local
    );
  }

  return false;
};

/**
 * Validates a URL is safe to fetch (protects against SSRF attacks).
 * @param {string} urlString
 * @throws {Error} if the URL is unsafe
 */
export const assertSafeProxyTarget = async urlString => {
  let parsed;
  try {
    parsed = new URL(urlString);
  } catch {
    throw new Error('Invalid URL format');
  }

  const { hostname, protocol } = parsed;

  if (!['http:', 'https:'].includes(protocol)) {
    throw new Error(`Protocol not allowed: ${protocol}`);
  }

  if (net.isIP(hostname) && isPrivateOrReservedIP(hostname)) {
    throw new Error(`Direct access to private IP blocked: ${hostname}`);
  }

  let addresses;
  try {
    const result = await dns.lookup(hostname, { all: true });
    addresses = result.map(r => r.address);
  } catch {
    throw new Error(`DNS resolution failed for hostname: ${hostname}`);
  }

  for (const addr of addresses) {
    if (isPrivateOrReservedIP(addr)) {
      throw new Error(`Access to internal network address is not permitted: ${addr}`);
    }
  }
};
