import { Router } from 'express';
import { getUsers, } from '../controllers/user.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/', authMiddleware, getUsers);
export default router;
//# sourceMappingURL=user.routes.js.map