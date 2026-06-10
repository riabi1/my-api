import { z } from 'zod';

const log = (msg) => console.log(`   🟣 [authValidator] ${msg}`);

export const registerSchema = z.object({
    body: z.object({
        name: z.string({ required_error: 'Name is required' })
            .min(2, 'Name must be at least 2 characters')
            .max(50, 'Name must be under 50 characters'),
        email: z.string({ required_error: 'Email is required' })
            .email('Invalid email format'),
        password: z.string({ required_error: 'Password is required' })
            .min(8, 'Password must be at least 8 characters')
            .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
            .regex(/[0-9]/, 'Password must contain at least one number'),
    }),
}).refine((data) => {
    log(`Register schema validating: ${JSON.stringify(data.body)}`);
    return true;
}, { message: 'Validation failed' });

export const loginSchema = z.object({
    body: z.object({
        email: z.string({ required_error: 'Email is required' })
            .email('Invalid email format'),
        password: z.string({ required_error: 'Password is required' })
            .min(1, 'Password is required'),
    }),
});