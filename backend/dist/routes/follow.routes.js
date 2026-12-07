import { Router } from 'express';
import { followUser, unfollowUser, getFollowers, getFollowing, getFollowStatus, } from '../controllers/follow.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/:followingId/status', authMiddleware, getFollowStatus);
router.get('/users/:userId/followers', authMiddleware, getFollowers);
router.get('/users/:userId/following', authMiddleware, getFollowing);
router.post('/', authMiddleware, followUser);
router.delete('/:followingId', authMiddleware, unfollowUser);
export default router;
//# sourceMappingURL=follow.routes.js.map