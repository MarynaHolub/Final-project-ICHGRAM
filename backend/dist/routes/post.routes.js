import { Router } from 'express';
import { createPost, getPostById, getPostsByUserId, getFeedPosts, getExplorePosts, } from '../controllers/post.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
// Feed и Explore
router.get('/feed', authMiddleware, getFeedPosts);
router.get('/explore', authMiddleware, getExplorePosts);
// Публикации конкретного пользователя
router.get('/user/:userId', authMiddleware, getPostsByUserId);
// Одна публикация
router.get('/:id', authMiddleware, getPostById);
// Создание публикации
router.post('/', authMiddleware, createPost);
export default router;
//# sourceMappingURL=post.routes.js.map