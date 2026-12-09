import { Router } from 'express';
import { createPost, updatePost, deletePost, getPostById, getPostsByUserId, getFeedPosts, getExplorePosts, } from '../controllers/post.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/feed', authMiddleware, getFeedPosts);
router.get('/explore', authMiddleware, getExplorePosts);
router.get('/user/:userId', authMiddleware, getPostsByUserId);
router.get('/:id', authMiddleware, getPostById);
router.post('/', authMiddleware, createPost);
router.patch('/:id', authMiddleware, updatePost);
router.delete('/:id', authMiddleware, deletePost);
export default router;
//# sourceMappingURL=post.routes.js.map