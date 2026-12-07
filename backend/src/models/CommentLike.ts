import mongoose, { Schema } from 'mongoose';
import type { ICommentLike } from '../types/commentLike.types.js';

const commentLikeSchema = new Schema<ICommentLike>(
  {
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
  },
  { timestamps: true },
);

// Один пользователь может поставить только один лайк на комментарий
commentLikeSchema.index({ userId: 1, commentId: 1 }, { unique: true });

const CommentLike = mongoose.model<ICommentLike>(
  'CommentLike',
  commentLikeSchema,
);

export default CommentLike;