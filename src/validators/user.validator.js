import { z } from 'zod';

export const createUserSchema = z.object({
    body: z.object({
        name: z.string({ required_error: 'Name is required' })
            .min(2, 'Name must be at least 2 characters')
            .max(50, 'Name must be under 50 characters'),

        email: z.string({ required_error: 'Email is required' })
            .email('Invalid email format'),
    }),
});

export const updateUserSchema = z.object({
    body: z.object({
        name: z.string()
            .min(2, 'Name must be at least 2 characters')
            .max(50, 'Name must be under 50 characters')
            .optional(),
        email: z.string()
            .email('Invalid email format')
            .optional(),
        password: z.string()
            .min(8, 'Password must be at least 8 characters')
            .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
            .regex(/[0-9]/, 'Password must contain at least one number')
            .optional(),
    }).refine(
        (data) => data.name !== undefined || data.email !== undefined || data.password !== undefined,
        { message: 'At least one field (name, email, or password) must be provided' }
    ),
});