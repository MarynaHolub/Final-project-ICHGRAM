import Like from '../models/Like.js';
import Post from '../models/Post.js';
import { CustomError } from '../errors/CustomError.js';
import Notification from '../models/Notification.js';
// Получить лайки поста
export const getLikesByPostId = async (req, res, next) => {
    try {
        const postId = req.params.postId;
        if (typeof postId !== 'string') {
            throw new CustomError('Invalid post ID', 400);
        }
        const likes = await Like.find({ postId }).sort({ createdAt: -1 });
        res.status(200).json(likes);
    }
    catch (error) {
        next(error);
    }
};
// Поставить лайк посту
export const addLike = async (req, res, next) => {
    try {
        const postId = req.params.postId;
        if (typeof postId !== 'string') {
            throw new CustomError('Invalid post ID', 400);
        }
        const userId = req.user.id;
        // Проверяем, существует ли пост
        const post = await Post.findById(postId);
        if (!post) {
            throw new CustomError('Post not found', 404);
        }
        // Проверяем, не поставил ли пользователь лайк ранее
        const existingLike = await Like.findOne({ userId, postId });
        if (existingLike) {
            throw new CustomError('You have already liked this post', 409);
        }
        const like = await Like.create({ userId, postId });
        // Создаём уведомление автору поста
        // Не отправляем уведомление самому себе
        if (post.userId.toString() !== userId) {
            await Notification.create({
                recipientId: post.userId,
                senderId: userId,
                type: 'like',
                postId,
            });
        }
        res.status(201).json(like);
    }
    catch (error) {
        next(error);
    }
};
// Убрать лайк с поста
export const removeLike = async (req, res, next) => {
    try {
        const postId = req.params.postId;
        if (typeof postId !== 'string') {
            throw new CustomError('Invalid post ID', 400);
        }
        const userId = req.user.id;
        const like = await Like.findOneAndDelete({ userId, postId });
        if (!like) {
            throw new CustomError('Like not found', 404);
        }
        res.status(200).json(like);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=like.controller.js.map