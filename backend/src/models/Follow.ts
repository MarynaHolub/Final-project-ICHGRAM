import mongoose, { Schema } from 'mongoose';
import type { IFollow } from '../types/follow.types.js';

const followSchema = new Schema<IFollow>(
  {
    followerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    followingId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Один пользователь не может подписаться на одного и того же пользователя дважды
followSchema.index(
  { followerId: 1, followingId: 1 },
  { unique: true },
);

const Follow = mongoose.model<IFollow>('Follow', followSchema);

export default Follow;

// Индекс unique защищает от дублирующихся подписок.