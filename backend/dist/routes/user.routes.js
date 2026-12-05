import { Router } from 'express';
import { getUsers, getUserById, updateUser } from '../controllers/user.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/', authMiddleware, getUsers);
router.get('/:id', authMiddleware, getUserById);
router.patch('/:id', authMiddleware, updateUser);
export default router;
//# sourceMappingURL=user.routes.js.map