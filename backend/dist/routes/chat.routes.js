import { Router } from 'express';
import { getChats, getOrCreateChat } from '../controllers/chat.controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { getMessages } from '../controllers/message.controller.js';
const router = Router();
router.use(authMiddleware);
// Получить все чаты текущего пользователя
router.get('/', getChats);
// Найти существующий чат или создать новый
router.post('/', getOrCreateChat);
router.get('/:chatId/messages', getMessages);
export default router;
//# sourceMappingURL=chat.routes.js.map