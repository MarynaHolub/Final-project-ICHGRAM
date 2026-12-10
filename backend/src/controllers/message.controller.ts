import type { Request, Response } from 'express';
import mongoose from 'mongoose';

import Message from '../models/Message.js';
import Chat from '../models/Chat.js';
import { CustomError } from '../errors/CustomError.js';
import { generateDownloadUrl } from '../services/uploadService.js';
import User from '../models/User.js';

// Получить историю сообщений конкретного чата
export const getMessages = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const chatId = req.params.chatId;

  if (typeof chatId !== 'string') {
    throw new CustomError('Invalid chat ID', 400);
  }

  const userId = req.user!.id;

  if (!mongoose.Types.ObjectId.isValid(chatId)) {
    throw new CustomError('Invalid chat ID', 400);
  }

  // Проверяем, существует ли чат и является ли пользователь его участником
  const chat = await Chat.findOne({
    _id: chatId,
    participants: userId,
  });

  if (!chat) {
    throw new CustomError('Chat not found', 404);
  }

  const messages = await Message.find({ chatId }).sort({ createdAt: 1 }).lean();

  res.status(200).json(messages);
};

// - req.params.chatId — ID чата из URL.
// - Chat.findOne() проверяет не просто существование чата, а принадлежность текущему пользователю.
// - Message.find() получает сообщения только этого чата.
// - .sort({ createdAt: 1 }) — от старых к новым.
// - .lean() возвращает обычные JavaScript-объекты вместо документов Mongoose.
