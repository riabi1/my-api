import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import env from '../config/env.js';

export const corsOptions = cors({
    origin: env.CORS_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
});

export const secureHeaders = helmet();

export const rateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { success: false, message: 'Too many requests, please try again later' },
    standardHeaders: true,
    legacyHeaders: false,
});

export const authRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { success: false, message: 'Too many login attempts, please try again later' },
});

// Manual NoSQL injection sanitizer — Express 5 compatible
// Strips MongoDB operators from req.body only (req.query is read-only in Express 5)
export const sanitize = (req, res, next) => {
    if (req.body && typeof req.body === 'object') {
        const clean = (obj) => {
            for (const key in obj) {
                if (key.startsWith('$') || key.includes('.')) {
                    delete obj[key];
                } else if (typeof obj[key] === 'object' && obj[key] !== null) {
                    clean(obj[key]);
                }
            }
        };
        clean(req.body);
    }
    next();
};

// Manual HPP protection — Express 5 compatible
// If a query param appears multiple times, keep only the last value
export const preventParamPollution = (req, res, next) => {
    if (req.query && typeof req.query === 'object') {
        const cleaned = {};
        for (const key in req.query) {
            const value = req.query[key];
            cleaned[key] = Array.isArray(value) ? value[value.length - 1] : value;
        }
        req.cleanQuery = cleaned; // ← store on a new property, never overwrite req.query
    }
    next();
};