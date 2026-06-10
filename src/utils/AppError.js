class AppError extends Error {
    constructor(message, statusCode) {
        super(message);         // sets this.message
        this.statusCode = statusCode;
        this.isOperational = true; // marks it as a known, handled error

        Error.captureStackTrace(this, this.constructor);

        // Debug log when AppError is created
        console.log(`   🟠 [AppError] Created: ${message} (HTTP ${statusCode})`);
    }
}

export default AppError;