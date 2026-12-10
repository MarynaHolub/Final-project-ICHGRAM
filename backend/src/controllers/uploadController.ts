
import type { Request, Response, NextFunction } from 'express';

import { CustomError } from '../errors/CustomError.js';
import { generateUploadUrl } from '../services/uploadService.js';

import type {
  ImageFolder,
  ImageContentType,
} from '../services/uploadService.js';

export const createUploadUrl = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { folder, contentType } = req.body;

    const allowedFolders: ImageFolder[] = ['avatars', 'posts'];

    const allowedContentTypes: ImageContentType[] = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (!allowedFolders.includes(folder)) {
      throw new CustomError('Invalid image folder', 400);
    }

    if (!allowedContentTypes.includes(contentType)) {
      throw new CustomError('Invalid image format', 400);
    }

    const result = await generateUploadUrl(
      folder,
      contentType,
      req.user.id,
    );

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
