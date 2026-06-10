import logger from '../config/logger.js';

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const isProduction = process.env.NODE_ENV === 'production';

    console.log(`\n   🟣 [errorHandler] Received error:`);
    console.log(`      Message: ${err.message}`);
    console.log(`      Status: ${statusCode}`);
    console.log(`      isOperational: ${err.isOperational}`);
    console.log(`      Error type: ${err.constructor.name}`);

    // Operational errors are expected — warn level
    // Programmer errors are unexpected — error level
    if (err.isOperational) {
        console.log(`      → Logging as WARN (operational error)`);
        logger.warn(`${err.message}`, { statusCode, url: req.originalUrl });
    } else {
        console.log(`      → Logging as ERROR (unexpected error)`);
        logger.error('Unexpected error', {
            message: err.message,
            stack: err.stack,
            url: req.originalUrl,
            method: req.method,
        });
    }

    if (err.isOperational) {
        console.log(`      → Sending response: ${statusCode} with message`);
        return res.status(statusCode).json({
            success: false,
            message: err.message,
        });
    }

    console.log(`      → Sending response: 500 (programmer error)`);
    return res.status(500).json({
        success: false,
        message: isProduction ? 'Something went wrong' : err.message,
    });
};

export default errorHandler;