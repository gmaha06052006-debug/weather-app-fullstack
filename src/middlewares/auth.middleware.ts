import type { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
dotenv.config();

export const apiKeyAuth = (req: Request, res: Response, next: NextFunction) => {
    const apiKey = req.headers['x-api-key'];
    const validApiKey = process.env.APP_API_KEY;

    if (!apiKey || apiKey !== validApiKey) {
        // Explicit return to satisfy void return type implicitly or end response
        res.status(401).json({ error: 'Unauthorized', message: 'Invalid or missing API key' });
        return;
    }

    next();
};
