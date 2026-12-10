import Comment from '../models/Comment.js';
import Post from '../models/Post.js';
import { CustomError } from '../errors/CustomError.js';
import Notification from '../models/Notification.js';
import { generateDownloadUrl } from '../services/uploadService.js';
// Преобразуем Mongoose-документ в публичный объект
// Преобразуем Mongoose-документ в публичный объект
const toPublicComment = async (comment) => {
    const author = comment.userId;
    return {
        _id: comment._id.toString(),
        postId: comment.postId.toString(),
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
export const getCommentsByPostId = async (req, res, next) => {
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
    }
    catch (error) {
        next(error instanceof Error ? error : new Error('Failed to get comments'));
    }
};
// Создать комментарий
export const createComment = async (req, res, next) => {
    try {
        const { postId } = req.params;
        const { text } = req.body;
        const userId = req.user.id;
        if (typeof text !== 'string' || !text.trim()) {
            throw new CustomError('Comment text is required', 400);
        }
        const post = await Post.findById(postId);
        if (!post) {
            throw new CustomError('Post not found', 404);
        }
        const comment = await Comment.create({
            postId,
            userId: req.user.id,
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
    }
    catch (error) {
        next(error instanceof Error ? error : new Error('Failed to create comment'));
    }
};
//# sourceMappingURL=comment.controller.js.map