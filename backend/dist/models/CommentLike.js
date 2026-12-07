import mongoose, { Schema } from 'mongoose';
const commentLikeSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    commentId: {
        type: Schema.Types.ObjectId,
        ref: 'Comment',
        required: true,
    },
}, { timestamps: true });
// Один пользователь может поставить только один лайк на комментарий
commentLikeSchema.index({ userId: 1, commentId: 1 }, { unique: true });
const CommentLike = mongoose.model('CommentLike', commentLikeSchema);
export default CommentLike;
//# sourceMappingURL=CommentLike.js.map