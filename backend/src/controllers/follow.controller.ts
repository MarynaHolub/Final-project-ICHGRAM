import type { Request, Response } from 'express';
import mongoose from 'mongoose';
import { generateDownloadUrl } from '../services/uploadService.js';
import Follow from '../models/Follow.js';
import User from '../models/User.js';
import { CustomError } from '../errors/CustomError.js';
import Notification from '../models/Notification.js';

type PopulatedUser = {
  _id: mongoose.Types.ObjectId;
  name: string;
  username: string;
  avatar?: string;
};

// Подписаться на пользователя
export const followUser = async (
  req: Request<{}, {}, { followingId: string }>,
  res: Response,
): Promise<void> => {
  const followerId = req.user!.id;
  const { followingId } = req.body;

  if (!mongoose.Types.ObjectId.isValid(followingId)) {
    throw new CustomError('Invalid user ID', 400);
  }

  if (followerId === followingId) {
    throw new CustomError('You cannot follow yourself', 400);
  }

  const user = await User.findById(followingId);

  if (!user) {
    throw new CustomError('User not found', 404);
  }

  const existingFollow = await Follow.findOne({
    followerId,
    followingId,
  });

  if (existingFollow) {
    throw new CustomError('You already follow this user', 409);
  }

  const follow = await Follow.create({
    followerId,
    followingId,
  });

  await Notification.create({
    recipientId: followingId,
    senderId: followerId,
    type: 'follow',
  });

  res.status(201).json(follow);
};

// Отписаться от пользователя
export const unfollowUser = async (
  req: Request<{ followingId: string }>,
  res: Response,
): Promise<void> => {
  const followerId = req.user!.id;
  const { followingId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(followingId)) {
    throw new CustomError('Invalid user ID', 400);
  }

  const follow = await Follow.findOneAndDelete({
    followerId,
    followingId,
  });

  if (!follow) {
    throw new CustomError('Follow not found', 404);
  }

  res.status(200).json({ followingId });
};

// Получить подписчиков пользователя
export const getFollowers = async (
  req: Request<{ userId: string }>,
  res: Response,
): Promise<void> => {
  const { userId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw new CustomError('Invalid user ID', 400);
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new CustomError('User not found', 404);
  }

  const followers = await Follow.find({
    followingId: userId,
  }).populate('followerId', 'name username avatar');

  const publicFollowers = await Promise.all(
    followers.map(async (follow) => {
      const follower = follow.followerId as unknown as PopulatedUser;

      return {
        ...follow.toObject(),
        followerId: {
          ...follower,
          avatar: follower.avatar
            ? await generateDownloadUrl(follower.avatar)
            : '',
        },
      };
    }),
  );

  res.status(200).json(publicFollowers);
};

// Получить пользователей, на которых подписан пользователь
export const getFollowing = async (
  req: Request<{ userId: string }>,
  res: Response,
): Promise<void> => {
  const { userId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw new CustomError('Invalid user ID', 400);
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new CustomError('User not found', 404);
  }

  const following = await Follow.find({
    followerId: userId,
  }).populate('followingId', 'name username avatar');

  const publicFollowing = await Promise.all(
    following.map(async (follow) => {
      const followedUser = follow.followingId as unknown as PopulatedUser;

      return {
        ...follow.toObject(),
        followingId: {
          ...followedUser,
          avatar: followedUser.avatar
            ? await generateDownloadUrl(followedUser.avatar)
            : '',
        },
      };
    }),
  );

  res.status(200).json(publicFollowing);
};

// Проверить, подписан ли текущий пользователь
export const getFollowStatus = async (
  req: Request<{ followingId: string }>,
  res: Response,
): Promise<void> => {
  const followerId = req.user!.id;
  const { followingId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(followingId)) {
    throw new CustomError('Invalid user ID', 400);
  }

  const follow = await Follow.exists({
    followerId,
    followingId,
  });

  res.status(200).json({
    isFollowing: Boolean(follow),
  });
};

// populate() позволяет вместо одного ID получить данные пользователя
// exists() возвращает объект, если запись есть, и null, если нет.

// followerId — тот, кто подписывается. Берём его из авторизации.
// followingId — тот, на кого подписываются. Получаем из req.body или req.params.
// findOneAndDelete() удаляет только связь текущего пользователя с указанным пользователем.
// 409 — конфликт: такая подписка уже существует.

//delete
// followerId — ID пользователя, который хочет отписаться. Берём его из req.user.id, который устанавливает authMiddleware после проверки JWT.
// followingId — ID пользователя, от которого хотим отписаться. Получаем из URL
