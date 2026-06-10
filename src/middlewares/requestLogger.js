import logger from '../config/logger.js';

const requestLogger = (req, res, next) => {
    const start = Date.now();

    // Log when the response finishes
    res.on('finish', () => {
        const duration = Date.now() - start;
        const message = `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`;

        // Choose log level based on status code
        if (res.statusCode >= 500) return logger.error(message);
        if (res.statusCode >= 400) return logger.warn(message);
        logger.http(message);
    });

    next();
};

export default requestLogger;