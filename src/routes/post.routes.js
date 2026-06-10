import { Router } from 'express'
import * as postController from '../controllers/post.controller.js'
import validate from '../middlewares/validate.js';
import protect from '../middlewares/protect.js';
import { createPostSchema, updatePostSchema } from '../validators/post.validator.js';

const router = Router()

router.get('/', postController.getAllPosts)
router.get('/:id', postController.getPostById)
router.post('/', protect, validate(createPostSchema), postController.createPost)
router.delete('/:id', protect, postController.deletePost)
router.patch('/:id', protect, validate(updatePostSchema), postController.updatePost)

export default router;

