import 'dotenv/config';
import app from './src/app.js';
import env from './src/config/env.js';
import logger from './src/config/logger.js';
import connectDB from './src/config/database.js';

connectDB().then(() => {
    app.listen(env.PORT, () => {
        logger.info(`🚀 Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
    });
});