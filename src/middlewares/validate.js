import { ZodError } from 'zod';
import AppError from '../utils/AppError.js';

const validate = (schema) => (req, res, next) => {
    console.log(`\n   🔵 [validate] Validation middleware triggered`);
    console.log(`   Route: ${req.method} ${req.originalUrl}`);
    console.log(`   Request body:`, JSON.stringify(req.body, null, 2));

    try {
        console.log(`   🟡 [validate] Running Zod validation...`);
        schema.parse({
            body: req.body,
            params: req.params,
            query: req.query,
        });
        console.log(`   🟢 [validate] Validation passed → next()`);
        next(); // validation passed, proceed to controller
    } catch (err) {
        if (err instanceof ZodError) {
            console.log(`   🔴 [validate] Zod validation failed`);
            // Extract clean error messages from Zod's error format
            const messages = err.issues.map(e => {
                const msg = `   ❌ Field: ${e.path.join('.') || 'unknown'} → ${e.message}`;
                console.log(msg);
                return e.message;
            }).join(', ');
            console.log(`   🟠 [validate] Creating AppError with messages: ${messages}`);
            return next(new AppError(messages, 400));
        }
        console.log(`   🔴 [validate] Unknown error → passing to next(err)`);
        next(err);
    }
};

export default validate;