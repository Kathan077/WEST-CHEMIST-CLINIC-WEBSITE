/**
 * Lightweight security headers middleware (Helmet-equivalent defaults without extra dependencies).
 */
const securityHeaders = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  res.setHeader('X-DNS-Prefetch-Control', 'off');
  if (process.env.NODE_ENV === 'production') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  next();
};

/**
 * In-memory sliding-window rate limiter for sensitive public endpoints.
 * @param {{ windowMs?: number, max?: number, message?: string }} options
 */
const createRateLimiter = ({ windowMs = 15 * 60 * 1000, max = 60, message = 'Too many requests, please try again shortly.' } = {}) => {
  const hits = new Map();

  // Periodic cleanup of expired buckets to keep memory bounded
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits.entries()) {
      if (now > entry.resetAt) {
        hits.delete(key);
      }
    }
  }, windowMs);
  if (cleanupTimer.unref) cleanupTimer.unref();

  return (req, res, next) => {
    const forwarded = req.headers['x-forwarded-for'];
    const ip = (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : null) || req.ip || 'unknown';
    const key = `${ip}:${req.baseUrl}`;
    const now = Date.now();

    let bucket = hits.get(key);
    if (!bucket || now > bucket.resetAt) {
      bucket = { count: 0, resetAt: now + windowMs };
    }
    bucket.count += 1;
    hits.set(key, bucket);

    if (bucket.count > max) {
      return res.status(429).json({
        success: false,
        message
      });
    }
    return next();
  };
};

module.exports = {
  securityHeaders,
  createRateLimiter
};

