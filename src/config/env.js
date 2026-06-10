import { z } from 'zod';

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test'])
        .default('development'),
    PORT: z.string().default('3000'),
    JWT_SECRET: z.string({ required_error: 'JWT_SECRET is required' })
        .min(32, 'JWT_SECRET must be at least 32 characters'),
    JWT_EXPIRES_IN: z.string().default('1d'),
    CORS_ORIGIN: z.string().default('http://localhost:5173'),
    MONGODB_URI: z.string({ required_error: 'MONGODB_URI is required' })
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error('❌ Invalid environment variables:');
    console.error(parsed.error.issues.map(i => `  - ${i.path}: ${i.message}`).join('\n'));
    process.exit(1); // hard stop — app should never start with bad config
}

const env = parsed.data;

export default env;