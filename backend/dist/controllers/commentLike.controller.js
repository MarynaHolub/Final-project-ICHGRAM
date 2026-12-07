import CommentLike from '../models/CommentLike.js';
import Comment from '../models/Comment.js';
import { CustomError } from '../errors/CustomError.js';
// Получить лайки комментария
export const getLikesByCommentId = async (req, res, next) => {
    try {
        const commentId = req.params.commentId;
        if (typeof commentId !== 'string') {
            throw new CustomError('Invalid comment ID', 400);
        }
        const likes = await CommentLike.find({ commentId }).sort({
            createdAt: -1,
        });
        res.status(200).json(likes);
    }
    catch (error) {
        next(error);
    }
};
// Поставить лайк комментарию
export const addCommentLike = async (req, res, next) => {
    try {
        const commentId = req.params.commentId;
        if (typeof commentId !== 'string') {
            throw new CustomError('Invalid comment ID', 400);
        }
        const userId = req.user.id;
        // Проверяем, существует ли комментарий
        const comment = await Comment.findById(commentId);
        if (!comment) {
            throw new CustomError('Comment not found', 404);
        }
        // Проверяем, не поставил ли пользователь лайк ранее
        const existingLike = await CommentLike.findOne({ userId, commentId });
        if (existingLike) {
            throw new CustomError('You have already liked this comment', 409);
        }
        const like = await CommentLike.create({ userId, commentId });
        res.status(201).json(like);
    }
    catch (error) {
        next(error);
    }
};
// Убрать лайк с комментария
export const removeCommentLike = async (req, res, next) => {
    try {
        const commentId = req.params.commentId;
        if (typeof commentId !== 'string') {
            throw new CustomError('Invalid comment ID', 400);
        }
        const userId = req.user.id;
        const like = await CommentLike.findOneAndDelete({ userId, commentId });
        if (!like) {
            throw new CustomError('Comment like not found', 404);
        }
        res.status(200).json(like);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=commentLike.controller.js.map