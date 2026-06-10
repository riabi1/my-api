import express from 'express';
import userRoutes from './routes/user.routes.js';
import authRoutes from './routes/auth.routes.js';
import postRoutes from './routes/post.routes.js';
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/errorHandler.js';
import requestLogger from './middlewares/requestLogger.js';
import {
    corsOptions,
    secureHeaders,
    rateLimiter,
    sanitize,
    preventParamPollution,
} from './middlewares/security.js';

const app = express();

// Security middleware — must come first, before any routes
app.use(corsOptions);
app.use(secureHeaders);
app.use(rateLimiter);
app.use(sanitize);
app.use(preventParamPollution);

// Middleware: parse incoming JSON request bodies
app.use(express.json({ limit: '10kb' })); // ← body size limit
app.use(requestLogger); // ← log every request


// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Feature routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// Must be in this exact order ↓
app.use(notFound);
app.use(errorHandler);

export default app;