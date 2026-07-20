import rateLimit from 'express-rate-limit';

/**
 * Auth Rate Limiter — Prevents brute-force attacks on sensitive auth endpoints
 * Max 10 attempts per 15-minute window per IP.
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again after 15 minutes.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * OTP Request Limiter — Prevents OTP spamming/enumeration
 * Max 3 requests per 5-minute window per IP.
 */
export const otpLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 3,
  message: {
    success: false,
    message: 'Too many OTP requests. Please wait 5 minutes before trying again.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * AI Rate Limiter — Protects LLM/TTS generation routes from resource exhaustion
 * Max 30 requests per minute per IP.
 */
export const aiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30,
  message: {
    success: false,
    message: 'Rate limit exceeded for AI generation. Please slow down.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * General API Limiter — Global rate limit protection
 * Max 300 requests per 15 minutes per IP.
 */
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
