import mongoose, { Schema } from 'mongoose';
import type { ILike } from '../types/like.types.js';

const likeSchema = new Schema<ILike>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    postId: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
  },
  { timestamps: true },
);

// Один пользователь может поставить только один лайк на публикацию
likeSchema.index({ userId: 1, postId: 1 }, { unique: true });

const Like = mongoose.model<ILike>('Like', likeSchema);

export default Like;