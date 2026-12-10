import type { Request, Response, NextFunction } from 'express';
import type { HydratedDocument } from 'mongoose';

import Comment from '../models/Comment.js';
import Post from '../models/Post.js';
import { CustomError } from '../errors/CustomError.js';
import Notification from '../models/Notification.js';
import { generateDownloadUrl } from '../services/uploadService.js';
import type {
  IComment,
  CreateCommentBody,
  PublicComment,
} from '../types/comment.types.js';

// Преобразуем Mongoose-документ в публичный объект
// Преобразуем Mongoose-документ в публичный объект
const toPublicComment = async (
  comment: HydratedDocument<IComment>,
): Promise<PublicComment> => {
  const author = comment.userId as unknown as {
    _id: { toString(): string };
    name: string;
    username: string;
    avatar?: string;
  };

  return {
    _id: comment._id.toString(),
    postId: (comment.postId as unknown as { toString(): string }).toString(),
    userId: author._id.toString(),
    text: comment.text,
    createdAt: comment.createdAt,
    updatedAt: comment.updatedAt,
    author: {
      _id: author._id.toString(),
      name: author.name,
      username: author.username,
      avatar: author.avatar ? await generateDownloadUrl(author.avatar) : '',
    },
  };
};

// Получить комментарии публикации
export const getCommentsByPostId = async (
  req: Request<{ postId: string }>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      throw new CustomError('Post not found', 404);
    }

    const comments = await Comment.find({ postId })
      .populate('userId', 'name username avatar')
      .sort({ createdAt: 1 });

    const publicComments = await Promise.all(comments.map(toPublicComment));

    res.status(200).json(publicComments);
  } catch (error: unknown) {
    next(error instanceof Error ? error : new Error('Failed to get comments'));
  }
};

// Создать комментарий
export const createComment = async (
  req: Request<{ postId: string }, {}, CreateCommentBody>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { postId } = req.params;
    const { text } = req.body;
    const userId = req.user!.id;

    if (typeof text !== 'string' || !text.trim()) {
      throw new CustomError('Comment text is required', 400);
    }

    const post = await Post.findById(postId);

    if (!post) {
      throw new CustomError('Post not found', 404);
    }

    const comment = await Comment.create({
      postId,
      userId: req.user!.id,
      text: text.trim(),
    });

    // Создаём уведомление автору поста
    // Не отправляем уведомление самому себе
    if (post.userId.toString() !== userId) {
      await Notification.create({
        recipientId: post.userId,
        senderId: userId,
        type: 'comment',
        postId,
        commentId: comment._id,
      });
    }

    await comment.populate('userId', 'name username avatar');

    res.status(201).json(await toPublicComment(comment));
  } catch (error: unknown) {
    next(
      error instanceof Error ? error : new Error('Failed to create comment'),
    );
  }
};
