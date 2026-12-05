import { Router } from 'express';
import { register, login, getCurrentUser, logout, } from '../controllers/auth.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { registerValidation, loginValidation, validateRequest, } from '../middleware/validateAuth.js';
const router = Router();
router.post('/register', registerValidation, validateRequest, register);
router.post('/login', loginValidation, validateRequest, login);
router.get('/me', authMiddleware, getCurrentUser);
router.post('/logout', logout);
export default router;
//# sourceMappingURL=auth.routes.js.map