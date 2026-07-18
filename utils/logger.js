/**
 * Secure logger with automatic sensitive-field redaction.
 * Prevents passwords, tokens, OTPs, and payment credentials from
 * appearing in plain-text log output or log files.
 */

// Fields whose values should be replaced with [REDACTED] in log output
const SENSITIVE_KEYS = new Set([
  'password',
  'passwordHash',
  'hashedPassword',
  'token',
  'accessToken',
  'refreshToken',
  'authToken',
  'jwtToken',
  'verificationCode',
  'resetPasswordToken',
  'deleteAccountOtp',
  'otp',
  'pin',
  'secret',
  'apiKey',
  'api_key',
  'signature',
  'razorpay_signature',
  'razorpaySignature',
  'receipt',
  'cardNumber',
  'cvv',
  'cvc',
  'ssn',
  'googleId',
  'appleId',
  'providerId',
]);

/**
 * Deep-clones an object and replaces sensitive field values with '[REDACTED]'.
 * Safe for circular references via a WeakSet guard.
 */
const redactSensitive = (value, seen = new WeakSet()) => {
  if (value === null || typeof value !== 'object') return value;
  if (seen.has(value)) return '[Circular]';
  seen.add(value);

  if (Array.isArray(value)) {
    return value.map(item => redactSensitive(item, seen));
  }

  const redacted = {};
  for (const [k, v] of Object.entries(value)) {
    redacted[k] =
      SENSITIVE_KEYS.has(k.toLowerCase()) || SENSITIVE_KEYS.has(k)
        ? '[REDACTED]'
        : redactSensitive(v, seen);
  }
  return redacted;
};

const safeSerialize = arg => {
  if (typeof arg === 'string') return arg;
  if (typeof arg === 'object') {
    try {
      return JSON.stringify(redactSensitive(arg));
    } catch {
      return String(arg);
    }
  }
  return String(arg);
};

const logger = {
  info: msg => console.log(`[INFO] ${safeSerialize(msg)}`),
  error: msg => console.error(`[ERROR] ${safeSerialize(msg)}`),
  warn: msg => console.warn(`[WARN] ${safeSerialize(msg)}`),
  debug: msg => console.log(`[DEBUG] ${safeSerialize(msg)}`),
};

export default logger;
