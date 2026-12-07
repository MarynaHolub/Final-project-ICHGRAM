import { Router } from 'express';
import { getLikesByCommentId, addCommentLike, removeCommentLike, } from '../controllers/commentLike.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/:commentId/likes', authMiddleware, getLikesByCommentId);
router.post('/:commentId/likes', authMiddleware, addCommentLike);
router.delete('/:commentId/likes', authMiddleware, removeCommentLike);
export default router;
//# sourceMappingURL=commentLike.routes.js.map