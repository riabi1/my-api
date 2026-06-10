import * as userService from '../services/user.service.js';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';

const log = (msg) => console.log(`   🟡 [userController] ${msg}`);

export const getAllUsers = catchAsync(async (req, res) => {
    log('getAllUsers() called');
    const users = await userService.getAllUsers();
    log('Sending response with users');
    res.status(200).json({ success: true, data: users });
});

export const getUserById = catchAsync(async (req, res, next) => {
    log(`getUserById() called with params.id: ${req.params.id}`);
    const user = await userService.getUserById(req.params.id);
    if (!user) {
        log('User not found - creating AppError');
        return next(new AppError('User not found', 404));
    }
    log('User found - sending response');
    res.status(200).json({ success: true, data: user });
});

export const updateUser = catchAsync(async (req, res) => {
    const userId = req.user._id;
    const targetId = req.params.id;
    const updateData = req.body;
    log(`updateUser() called: userId=${userId}, targetId=${targetId}`);
    const updatedUser = await userService.updateUser({ userId, targetId, updateData });
    log('Sending updated user response');
    res.status(200).json({ success: true, data: updatedUser });
});

export const deleteUser = catchAsync(async (req, res) => {
    const userId = req.user._id;
    const targetId = req.params.id;
    log(`deleteUser() called: userId=${userId}, targetId=${targetId}`);
    await userService.deleteUser({ userId, targetId });
    log('Sending 204 No Content response');
    res.status(204).send();
});