import type { Request, Response } from 'express';
import { CustomError } from '../errors/CustomError.js';
import Post from '../models/Post.js';
import Follow from '../models/Follow.js';
import mongoose from 'mongoose';
import type { HydratedDocument } from 'mongoose';
import type {
  IPost,
  PublicPost,
  CreatePostBody,
  UpdatePostBody,
} from '../types/post.types.js';
import Notification from '../models/Notification.js';
import Comment from '../models/Comment.js';
import CommentLike from '../models/CommentLike.js';
import Like from '../models/Like.js';
import { generateDownloadUrl } from '../services/uploadService.js';

const toPublicPost = async (
  post: HydratedDocument<IPost>,
): Promise<PublicPost> => {
  const author = post.userId as unknown as {
    _id: { toString(): string };
    name: string;
    username: string;
    avatar: string;
  };

  const imageUrl = await generateDownloadUrl(post.image);
  const avatarUrl = author.avatar
    ? await generateDownloadUrl(author.avatar)
    : '';

  return {
    _id: post._id.toString(),
    userId: author._id.toString(),
    image: imageUrl,
    description: post.description,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    author: {
      _id: author._id.toString(),
      name: author.name,
      username: author.username,
      avatar: avatarUrl,
    },
  };
};

export const createPost = async (
  req: Request<{}, {}, CreatePostBody>,
  res: Response,
): Promise<void> => {
  const { imageKey, description } = req.body;

  if (typeof imageKey !== 'string' || !imageKey.trim()) {
    throw new CustomError('Image key is required', 400);
  }

  if (typeof description !== 'string') {
    throw new CustomError('Description must be a string', 400);
  }

  const post = await Post.create({
    userId: req.user!.id,
    image: imageKey.trim(),
    description: description.trim(),
  });

  await post.populate('userId', 'name username avatar');

  res.status(201).json(await toPublicPost(post));
};

export const updatePost = async (
  req: Request<{ id: string }, {}, UpdatePostBody>,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const { imageKey, description } = req.body;

  if (!mongoose.isValidObjectId(id)) {
    throw new CustomError('Invalid post ID', 400);
  }

  if (imageKey === undefined && description === undefined) {
    throw new CustomError('At least one field is required', 400);
  }

  if (imageKey !== undefined) {
    if (typeof imageKey !== 'string' || !imageKey.trim()) {
      throw new CustomError('Image key must be a non-empty string', 400);
    }
  }

  if (description !== undefined && typeof description !== 'string') {
    throw new CustomError('Description must be a string', 400);
  }

  if (description !== undefined && description.length > 2200) {
    throw new CustomError('Description must not exceed 2200 characters', 400);
  }

  const post = await Post.findById(id);

  if (!post) {
    throw new CustomError('Post not found', 404);
  }

  if (post.userId.toString() !== req.user!.id) {
    throw new CustomError('You are not allowed to edit this post', 403);
  }

  if (imageKey !== undefined) {
    post.image = imageKey.trim();
  }

  if (description !== undefined) {
    post.description = description.trim();
  }

  await post.save();

  await post.populate('userId', 'name username avatar');

  res.status(200).json(await toPublicPost(post));
};

export const deletePost = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  // Проверяем корректность ID
  if (!mongoose.isValidObjectId(id)) {
    throw new CustomError('Invalid post ID', 400);
  }

  // Начинаем транзакцию
  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {
      // Ищем публикацию
      const post = await Post.findById(id).session(session);

      if (!post) {
        throw new CustomError('Post not found', 404);
      }

      // Проверяем владельца
      if (post.userId.toString() !== req.user!.id) {
        throw new CustomError('You are not allowed to delete this post', 403);
      }

      // Получаем ID всех комментариев публикации
      const comments = await Comment.find({
        postId: post._id,
      })
        .select('_id')
        .session(session);

      const commentIds = comments.map((comment) => comment._id);

      // Удаляем уведомления о лайках и комментариях
      await Notification.deleteMany({
        $or: [{ postId: post._id }, { commentId: { $in: commentIds } }],
      }).session(session);

      // Удаляем лайки комментариев
      await CommentLike.deleteMany({
        commentId: { $in: commentIds },
      }).session(session);

      // Удаляем лайки публикации
      await Like.deleteMany({
        postId: post._id,
      }).session(session);

      // Удаляем комментарии
      await Comment.deleteMany({
        postId: post._id,
      }).session(session);

      // Удаляем саму публикацию
      await Post.deleteOne({
        _id: post._id,
      }).session(session);
    });
  } finally {
    await session.endSession();
  }

  res.status(200).json({
    message: 'Post deleted successfully',
  });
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

  res.status(200).json(await toPublicPost(post));
};

export const getPostsByUserId = async (
  req: Request<{ userId: string }>,
  res: Response,
): Promise<void> => {
  const { userId } = req.params;

  const posts = await Post.find({ userId })
    .populate('userId', 'name username avatar')
    .sort({ createdAt: -1 });

  const publicPosts = await Promise.all(posts.map(toPublicPost));

  res.status(200).json(publicPosts);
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

  const publicPosts = await Promise.all(posts.map(toPublicPost));

  res.status(200).json(publicPosts);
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

  const publicPosts = await Promise.all(posts.map(toPublicPost));

  res.status(200).json(publicPosts);
};

// Post.find({ userId }) — находит все публикации указанного пользователя.
// populate() — добавляет данные автора.
// sort({ createdAt: -1 }) — сортирует публикации от новых к старым.
// Если публикаций нет, вернётся пустой массив []. Это нормальный ответ, не ошибка

// $in — выбрать документы, где значение входит в список.
// $nin — выбрать документы, где значение не входит в список.
