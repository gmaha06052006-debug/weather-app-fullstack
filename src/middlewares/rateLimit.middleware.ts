import rateLimit from 'express-rate-limit';
import type { Request, Response } from 'express';

export const apiLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 100, // Limit each IP to 100 requests per `window` (here, per hour)
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    keyGenerator: (req: Request): string => {
        // Rate limit by API Key if available, otherwise by IP
        return (req.headers['x-api-key'] as string) || req.ip || 'unknown';
    },
    handler: (req: Request, res: Response) => {
        res.status(429).json({
            error: 'Too Many Requests',
            message: 'You have exceeded the 100 requests in 1 hour limit!'
        });
    }
});
