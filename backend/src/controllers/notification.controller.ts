import type { Request, Response } from 'express';
import { generateDownloadUrl } from '../services/uploadService.js';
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

  const publicNotifications = await Promise.all(
    notifications.map(async (notification) => {
      const sender = notification.senderId as unknown as {
        _id: { toString(): string };
        name: string;
        username: string;
        avatar: string;
      };

      const avatarUrl = sender?.avatar
        ? await generateDownloadUrl(sender.avatar)
        : '';

      const post = notification.postId as unknown as {
        _id: { toString(): string };
        image: string;
      } | null;

      const postImageUrl = post?.image
        ? await generateDownloadUrl(post.image)
        : '';

      return {
        ...notification.toObject(),
        senderId: sender
          ? {
              _id: sender._id.toString(),
              name: sender.name,
              username: sender.username,
              avatar: avatarUrl,
            }
          : null,
        postId: post
          ? {
              _id: post._id.toString(),
              image: postImageUrl,
            }
          : null,
      };
    }),
  );

  res.status(200).json(publicNotifications);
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
