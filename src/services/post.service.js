import mongoose from 'mongoose';
import Post from '../models/post.model.js';
import AppError from '../utils/AppError.js';

export const getAllPosts = async () => {
    return Post.find().populate('authorId', 'name email');
};

export const getPostById = async (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) return null;
    const post = await Post.findById(id);
    return post || null;
};

export const createPost = async ({ title, content, authorId }) => {
    return Post.create({ title, content, authorId });
};

export const updatePost = async ({ postId, userId, updateData }) => {
    if (!mongoose.Types.ObjectId.isValid(postId)) {
        throw new AppError('Post not found', 404);
    }
    const post = await Post.findById(postId);
    if (!post) throw new AppError('Post not found', 404);
    if (post.authorId.toString() !== userId.toString()) {
        throw new AppError('You are not allowed to update this post', 403);
    }
    Object.assign(post, updateData);
    await post.save();
    return post;
};

export const deletePost = async ({ postId, userId }) => {
    if (!mongoose.Types.ObjectId.isValid(postId)) {
        throw new AppError('Post not found', 404);
    }
    const post = await Post.findById(postId);
    if (!post) throw new AppError('Post not found', 404);
    if (post.authorId.toString() !== userId.toString()) {
        throw new AppError('You are not allowed to delete this post', 403);
    }
    await post.deleteOne();
};