import { Router } from 'express';

import { authMiddleware } from '../middleware/authMiddleware.js';
import { createUploadUrl } from '../controllers/uploadController.js';

const router = Router();

router.post('/presigned-url', authMiddleware, createUploadUrl);

export default router;