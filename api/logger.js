import winston from 'winston';

/**
 * Serverless-safe logging: no disk writes (Vercel filesystem is read-only).
 * Single Console transport — logs stream to stdout → Vercel Runtime Logs.
 */
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: () => new Date().toISOString() }),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'digital-point-api' },
  transports: [
    new winston.transports.Console({
      // JSON lines for grep-friendly / log drains; readable in Vercel dashboard
      stderrLevels: ['error'],
    }),
  ],
});

export default logger;
