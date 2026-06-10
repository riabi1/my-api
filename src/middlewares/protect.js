import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';
import { getUserById } from '../services/user.service.js';

const protect = catchAsync(async (req, res, next) => {
    // 1. Check token exists in Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new AppError('You are not logged in', 401));
    }

    // 2. Extract the token
    const token = authHeader.split(' ')[1];

    // 3. Verify signature and expiry
    const decoded = jwt.verify(token, env.JWT_SECRET);

    // 4. Check user still exists
    const user = await getUserById(decoded.id);
    if (!user) {
        return next(new AppError('User no longer exists', 401));
    }

    // 5. Attach user to request for downstream use
    req.user = user;
    next();
});

export default protect;