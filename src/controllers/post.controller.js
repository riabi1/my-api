import catchAsync from '../utils/catchAsync.js';
import * as postService from '../services/post.service.js';
import AppError from '../utils/AppError.js';

export const getAllPosts = catchAsync(async (req, res) => {
    const posts = await postService.getAllPosts();
    res.status(200).json({ success: true, data: posts });
});

export const getPostById = catchAsync(async (req, res, next) => {
    const post = await postService.getPostById(req.params.id);
    if (!post) return next(new AppError('Post not found', 404));
    res.status(200).json({ success: true, data: post });
});

export const createPost = catchAsync(async (req, res) => {
    const { title, content } = req.body;
    const authorId = req.user._id;
    const post = await postService.createPost({ title, content, authorId });
    res.status(201).json({ success: true, data: post });
});

export const updatePost = catchAsync(async (req, res) => {
    const postId = req.params.id;
    const userId = req.user._id;
    const updateData = req.body;
    const updatedPost = await postService.updatePost({ postId, userId, updateData });
    res.status(200).json({ success: true, data: updatedPost });
});

export const deletePost = catchAsync(async (req, res) => {
    const postId = req.params.id;
    const userId = req.user._id;
    await postService.deletePost({ postId, userId });
    res.status(204).send();
});