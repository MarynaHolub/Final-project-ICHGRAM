import { Router } from 'express';
import { getCommentsByPostId, createComment, } from '../controllers/comment.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
// Получить комментарии публикации
router.get('/:postId/comments', authMiddleware, getCommentsByPostId);
// Добавить комментарий
router.post('/:postId/comments', authMiddleware, createComment);
export default router;
//# sourceMappingURL=comment.routes.js.map