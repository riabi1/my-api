import * as userService from '../services/user.service.js';
import catchAsync from '../utils/catchAsync.js';

const log = (msg) => console.log(`   🟡 [authController] ${msg}`);

export const register = catchAsync(async (req, res) => {
    const { name, email, password } = req.body;
    log(`register() called for email: ${email}`);
    const user = await userService.register({ name, email, password });
    log('User registered successfully - sending 201 response');
    res.status(201).json({ success: true, data: user });
});

export const login = catchAsync(async (req, res) => {
    const { email, password } = req.body;
    log(`login() called for email: ${email}`);
    const { user, token } = await userService.login({ email, password });
    log('Login successful - sending 200 response with token');
    res.status(200).json({ success: true, data: { user, token } });
});

export const getMe = catchAsync(async (req, res) => {
    log('getMe() called');
    log(`Authenticated user: ${req.user.email}`);
    res.status(200).json({ success: true, data: req.user });
});

export const logout = catchAsync(async (req, res) => {
    log('logout() called');
    res.status(200).json({ success: true, message: 'Logged out successfully' });
});