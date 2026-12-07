import { Router } from 'express';
import { getLikesByPostId, addLike, removeLike, } from '../controllers/like.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/:postId/likes', authMiddleware, getLikesByPostId);
router.post('/:postId/likes', authMiddleware, addLike);
router.delete('/:postId/likes', authMiddleware, removeLike);
export default router;
//# sourceMappingURL=like.routes.js.map