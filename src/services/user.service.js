import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/user.model.js';
import AppError from '../utils/AppError.js';
import env from '../config/env.js';

const log = (msg) => console.log(`   🟢 [userService] ${msg}`);

export const getAllUsers = async () => {
    log('getAllUsers() called');
    const users = await User.find();
    log(`Found ${users.length} users`);
    return users;
};

export const getUserById = async (id) => {
    log(`getUserById(${id}) called`);
    if (!mongoose.Types.ObjectId.isValid(id)) {
        log('Invalid ObjectId format');
        return null;
    }
    const user = await User.findById(id);
    log(user ? `User found: ${user.email}` : 'User not found');
    return user || null;
};

export const register = async ({ name, email, password }) => {
    log(`register() called for email: ${email}`);

    const existing = await User.findOne({ email });
    if (existing) {
        log('Email already exists - throwing AppError');
        throw new AppError('Email already in use', 409);
    }
    log('Email is available, creating user...');

    const user = await User.create({ name, email, password });
    log(`User created with ID: ${user._id}`);

    const safeUser = user.toObject();
    delete safeUser.password;
    log('Returning safe user object');
    return safeUser;
};

export const login = async ({ email, password }) => {
    log(`login() called for email: ${email}`);

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
        log('User not found - throwing AppError');
        throw new AppError('Invalid email or password', 401);
    }
    log('User found, checking password...');

    const isValid = await user.comparePassword(password);
    if (!isValid) {
        log('Password invalid - throwing AppError');
        throw new AppError('Invalid email or password', 401);
    }
    log('Password valid, generating JWT...');

    const token = jwt.sign(
        { id: user._id, email: user.email },
        env.JWT_SECRET,
        { expiresIn: env.JWT_EXPIRES_IN }
    );
    log('JWT generated');

    const safeUser = user.toObject();
    delete safeUser.password;
    log('Returning user and token');
    return { user: safeUser, token };
};

export const updateUser = async ({ userId, targetId, updateData }) => {
    log(`updateUser() called: userId=${userId}, targetId=${targetId}`);

    if (!mongoose.Types.ObjectId.isValid(targetId)) {
        log('Invalid targetId format - throwing AppError');
        throw new AppError('User not found', 404);
    }

    const user = await User.findById(targetId);
    if (!user) {
        log('User not found - throwing AppError');
        throw new AppError('User not found', 404);
    }
    log(`User found: ${user.email}`);

    if (user._id.toString() !== userId.toString()) {
        log('User ID mismatch - throwing AppError (403)');
        throw new AppError('You are not allowed to update this user', 403);
    }
    log('Authorization check passed');

    Object.assign(user, updateData);
    log('Saving updated user...');
    await user.save();
    log('User saved successfully');

    const safeUser = user.toObject();
    delete safeUser.password;
    return safeUser;
};

export const deleteUser = async ({ userId, targetId }) => {
    log(`deleteUser() called: userId=${userId}, targetId=${targetId}`);

    if (!mongoose.Types.ObjectId.isValid(targetId)) {
        log('Invalid targetId format - throwing AppError');
        throw new AppError('User not found', 404);
    }

    const user = await User.findById(targetId);
    if (!user) {
        log('User not found - throwing AppError');
        throw new AppError('User not found', 404);
    }
    log(`User found: ${user.email}`);

    if (user._id.toString() !== userId.toString()) {
        log('User ID mismatch - throwing AppError (403)');
        throw new AppError('You are not allowed to delete this user', 403);
    }
    log('Authorization check passed, deleting...');

    await user.deleteOne();
    log('User deleted successfully');
};