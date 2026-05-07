import rateLimit from 'express-rate-limit';

// Public endpoints - gentle limit
export const publicLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // limit each IP to 200 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});

// Auth endpoints - strict limit
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 6, // limit login attempts
  message: 'Too many attempts, try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// Form submissions (contact/testimonials)
export const formLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // 20 submissions per hour per IP
  standardHeaders: true,
  legacyHeaders: false,
});
