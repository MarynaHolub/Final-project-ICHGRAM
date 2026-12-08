import type { Request, Response } from 'express';

import Notification from '../models/Notification.js';
import { CustomError } from '../errors/CustomError.js';

// Получить уведомления текущего пользователя
export const getNotifications = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const userId = req.user!.id;

  const notifications = await Notification.find({
    recipientId: userId,
  })
    .populate('senderId', 'name username avatar')
    .populate('postId', 'image')
    .sort({ createdAt: -1 });

  console.log(
    'POST POPULATE:',
    notifications.map((notification) => ({
      postId: notification.postId,
      isPopulated: notification.populated('postId'),
    })),
  );

  res.status(200).json(notifications);
};

export const markNotificationAsRead = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  const userId = req.user!.id;
  const { id } = req.params;

  const notification = await Notification.findOneAndUpdate(
    {
      _id: id,
      recipientId: userId,
    },
    { isRead: true },
    { returnDocument: 'after' },
  );

  if (!notification) {
    throw new CustomError('Notification not found', 404);
  }

  res.status(200).json(notification);
};

export const markAllNotificationsAsRead = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const userId = req.user!.id;

  await Notification.updateMany(
    {
      recipientId: userId,
      isRead: false,
    },
    { isRead: true },
  );

  res.status(200).json({
    message: 'All notifications marked as read',
  });
};
