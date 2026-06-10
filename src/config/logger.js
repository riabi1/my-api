import { createLogger, format, transports } from 'winston';
import env from './env.js';

const { combine, timestamp, colorize, printf, json } = format;

// Custom format for development — human readable
const devFormat = combine(
    colorize(),
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    printf(({ level, message, timestamp, ...meta }) => {
        const metaStr = Object.keys(meta).length
            ? `\n${JSON.stringify(meta, null, 2)}`
            : '';
        return `[${timestamp}] ${level}: ${message}${metaStr}`;
    })
);

// JSON format for production — machine readable, easy to parse
const prodFormat = combine(
    timestamp(),
    json()
);

const logger = createLogger({
    level: env.NODE_ENV === 'production' ? 'warn' : 'debug',
    format: env.NODE_ENV === 'production' ? prodFormat : devFormat,
    transports: [
        new transports.Console(),
        new transports.File({ filename: 'logs/error.log', level: 'error' }),
        new transports.File({ filename: 'logs/combined.log' }),
    ],
});

export default logger;