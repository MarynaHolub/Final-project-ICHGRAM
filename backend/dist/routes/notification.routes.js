import { Router } from 'express';
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead, } from '../controllers/notification.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/', authMiddleware, getNotifications);
router.patch('/read-all', authMiddleware, markAllNotificationsAsRead);
router.patch('/:id/read', authMiddleware, markNotificationAsRead);
export default router;
//# sourceMappingURL=notification.routes.js.map