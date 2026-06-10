import mongoose from 'mongoose';
import logger from './logger.js';
import env from './env.js';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(env.MONGODB_URI);
        logger.info(`MongoDB connected: ${conn.connection.host}`);
    } catch (error) {
        logger.error(`MongoDB connection failed: ${error.message}`);
        process.exit(1); // crash loudly — don't start without a database
    }
};

export default connectDB;