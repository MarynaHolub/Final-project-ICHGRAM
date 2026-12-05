import type { Request, Response } from 'express';
import { CustomError } from '../errors/CustomError.js';
import Post from '../models/Post.js';
import Follow from '../models/Follow.js';
import type { CreatePostBody } from '../types/post.types.js';
import type { HydratedDocument } from 'mongoose';
import type { IPost, PublicPost } from '../types/post.types.js';

const toPublicPost = (post: HydratedDocument<IPost>): PublicPost => {
  const author = post.userId as unknown as {
    _id: { toString(): string };
    name: string;
    username: string;
    avatar: string;
  };

  return {
    _id: post._id.toString(),
    userId: author._id.toString(),
    image: post.image,
    description: post.description,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    author: {
      _id: author._id.toString(),
      name: author.name,
      username: author.username,
      avatar: author.avatar,
    },
  };
};

export const createPost = async (
  req: Request<{}, {}, CreatePostBody>,
  res: Response,
): Promise<void> => {
  const { image, description } = req.body;

  // Проверяем обязательное поле image
  if (typeof image !== 'string' || !image.trim()) {
    throw new CustomError('Image is required', 400);
  }

  // Проверяем description
  if (typeof description !== 'string') {
    throw new CustomError('Description must be a string', 400);
  }

  // Создаём публикацию
  const post = await Post.create({
    userId: req.user!.id,
    image: image.trim(),
    description: description.trim(),
  });

  await post.populate('userId', 'name username avatar');    // сначала получаем его из MongoDB, а затем преобразуем публикацию

  res.status(201).json(toPublicPost(post));
};


export const getPostById = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  const post = await Post.findById(id).populate(
    'userId',
    'name username avatar',
  );

  if (!post) {
    throw new CustomError('Post not found', 404);
  }

  res.status(200).json(toPublicPost(post));
};


export const getPostsByUserId = async (
  req: Request<{ userId: string }>,
  res: Response,
): Promise<void> => {
  const { userId } = req.params;

  const posts = await Post.find({ userId })
    .populate('userId', 'name username avatar')
    .sort({ createdAt: -1 });

  res.status(200).json(posts.map(toPublicPost));
};

export const getFeedPosts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const userId = req.user!.id;

  // Получаем список пользователей, на которых подписан текущий пользователь
  const follows = await Follow.find({ followerId: userId });

  const followingIds = follows.map((follow) => follow.followingId);

  // Получаем публикации этих пользователей
  const posts = await Post.find({
    userId: { $in: followingIds },
  })
    .populate('userId', 'name username avatar')
    .sort({ createdAt: -1 });

  res.status(200).json(posts.map(toPublicPost));
};

export const getExplorePosts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const userId = req.user!.id;

  // Получаем список пользователей, на которых подписан текущий пользователь
  const follows = await Follow.find({ followerId: userId });

  const followingIds = follows.map((follow) => follow.followingId);

  // Исключаем собственные публикации и публикации подписок
  const excludedUserIds = [userId, ...followingIds];

  const posts = await Post.find({
    userId: { $nin: excludedUserIds },
  })
    .populate('userId', 'name username avatar')
    .sort({ createdAt: -1 });

  res.status(200).json(posts.map(toPublicPost));
};

// Post.find({ userId }) — находит все публикации указанного пользователя.
// populate() — добавляет данные автора.
// sort({ createdAt: -1 }) — сортирует публикации от новых к старым.
// Если публикаций нет, вернётся пустой массив []. Это нормальный ответ, не ошибка

// $in — выбрать документы, где значение входит в список.
// $nin — выбрать документы, где значение не входит в список.
