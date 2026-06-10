import { z } from 'zod';

export const createPostSchema = z.object({
    body: z.object({
        title: z.string({ required_error: 'Title is required' })
            .min(3, 'Title must be at least 3 characters')
            .max(100, 'Title must be under 100 characters'),
        content: z.string({ required_error: 'Content is required' })
            .min(10, 'Content must be at least 10 characters'),
    }),
});

export const updatePostSchema = z.object({
    body: z.object({
        title: z.string()
            .min(3, 'Title must be at least 3 characters')
            .max(100, 'Title must be under 100 characters')
            .optional(),
        content: z.string()
            .min(10, 'Content must be at least 10 characters')
            .optional(),
    }).refine(
        (data) => data.title !== undefined || data.content !== undefined,
        { message: 'At least one field (title or content) must be provided' }
    ),
});